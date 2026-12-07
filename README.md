# LeetCode

My LeetCode problem-solving journey in Python.

## Topics

- [Arrays](Arrays/README.md)
- [Two Pointers](Two-Pointers/README.md)
- [Strings](Strings/README.md)
- [Sorting](Sorting/README.md)
- [Binary Search](Binary-Search/README.md)
- [Sliding Window](Sliding-Window/README.md)
- [Hash Maps](Hash-Maps/README.md)

## Automatic progress tracking

A GitHub Actions workflow checks the public LeetCode profile for `jS6usiDjJt` daily at 08:00 IST and can also be started manually from the Actions tab.

- `data/progress.json` stores the latest public profile statistics and up to 20 recent accepted submissions.
- `data/history.json` stores one solved-count snapshot per day.
- `scripts/update_progress.mjs` fetches public profile data without account credentials.
- `.github/workflows/update-leetcode-progress.yml` schedules the update.

LeetCode does not provide a documented public API, so this tracker depends on an unofficial public GraphQL endpoint that may change. It does not fetch submitted source code. Solutions are added topic-wise only when their code has been verified.
