import { mkdir, readFile, writeFile } from "node:fs/promises";

const username = "jS6usiDjJt";
const endpoint = "https://leetcode.com/graphql";

const query = `
  query publicProgress($username: String!) {
    matchedUser(username: $username) {
      username
      profile { ranking }
      submitStats {
        acSubmissionNum { difficulty count submissions }
      }
    }
    allQuestionsCount { difficulty count }
    recentAcSubmissionList(username: $username, limit: 20) {
      id
      title
      titleSlug
      timestamp
    }
  }
`;

const response = await fetch(endpoint, {
  method: "POST",
  headers: {
    "content-type": "application/json",
    "user-agent": "Mozilla/5.0 (compatible; LeetCodeProgressTracker/1.0)",
    "referer": `https://leetcode.com/u/${username}/`
  },
  body: JSON.stringify({ query, variables: { username } })
});

if (!response.ok) {
  throw new Error(`LeetCode returned HTTP ${response.status}`);
}

const payload = await response.json();
if (payload.errors?.length) {
  throw new Error(payload.errors.map((error) => error.message).join("; "));
}

const user = payload.data?.matchedUser;
if (!user) {
  throw new Error(`Could not find public LeetCode profile: ${username}`);
}

const countFor = (items, difficulty) =>
  items?.find((item) => item.difficulty === difficulty)?.count ?? 0;

const accepted = user.submitStats?.acSubmissionNum ?? [];
const totals = payload.data.allQuestionsCount ?? [];
const recentAccepted = (payload.data.recentAcSubmissionList ?? []).map((item) => ({
  id: item.id,
  title: item.title,
  titleSlug: item.titleSlug,
  acceptedAt: new Date(Number(item.timestamp) * 1000).toISOString()
}));

const snapshot = {
  username: user.username,
  profileUrl: `https://leetcode.com/u/${username}/`,
  fetchedAt: new Date().toISOString(),
  ranking: user.profile?.ranking ?? null,
  solved: {
    all: countFor(accepted, "All"),
    easy: countFor(accepted, "Easy"),
    medium: countFor(accepted, "Medium"),
    hard: countFor(accepted, "Hard")
  },
  available: {
    all: countFor(totals, "All"),
    easy: countFor(totals, "Easy"),
    medium: countFor(totals, "Medium"),
    hard: countFor(totals, "Hard")
  },
  recentAccepted
};

await mkdir("data", { recursive: true });
await writeFile("data/progress.json", JSON.stringify(snapshot, null, 2) + "\n");

let history = [];
try {
  history = JSON.parse(await readFile("data/history.json", "utf8"));
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

const today = snapshot.fetchedAt.slice(0, 10);
const existingIndex = history.findIndex((entry) => entry.date === today);
const historyEntry = {
  date: today,
  fetchedAt: snapshot.fetchedAt,
  solved: snapshot.solved,
  ranking: snapshot.ranking
};

if (existingIndex >= 0) history[existingIndex] = historyEntry;
else history.push(historyEntry);

history.sort((a, b) => a.date.localeCompare(b.date));
await writeFile("data/history.json", JSON.stringify(history, null, 2) + "\n");

console.log(`Updated ${username}: ${snapshot.solved.all} solved (Easy ${snapshot.solved.easy}, Medium ${snapshot.solved.medium}, Hard ${snapshot.solved.hard}).`);
