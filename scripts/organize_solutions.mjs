import fs from "node:fs";
import path from "node:path";

const sourceRoot = "LeetCode";
const topicBySlug = {
  "two-sum": "Hash-Maps",
  "remove-element": "Arrays",
  "reverse-vowels-of-a-string": "Two-Pointers",
  "valid-palindrome-ii": "Two-Pointers",
  "sort-array-by-parity": "Two-Pointers",
  "squares-of-a-sorted-array": "Two-Pointers",
  "merge-strings-alternately": "Strings",
  "merge-sorted-array": "Two-Pointers",
  "sort-colors": "Sorting",
  "reverse-string": "Two-Pointers",
  "two-sum-ii-input-array-is-sorted": "Two-Pointers",
  "move-zeroes": "Two-Pointers",
  "remove-duplicates-from-sorted-array": "Two-Pointers",
  "long-pressed-name": "Two-Pointers",
  "container-with-most-water": "Two-Pointers",
  "is-subsequence": "Two-Pointers",
  "valid-palindrome": "Two-Pointers",
  "palindrome-number": "Math",
  "backspace-string-compare": "Two-Pointers"
};

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

let copied = 0;
for (const source of walk(sourceRoot).filter(file => path.basename(file).toLowerCase() === "solution.py")) {
  const problemDir = path.basename(path.dirname(source));
  const separator = problemDir.indexOf("-");
  const slug = separator >= 0 ? problemDir.slice(separator + 1) : problemDir;
  const topic = topicBySlug[slug] ?? "Uncategorized";
  const destinationDir = path.join("Topics", topic);
  const destination = path.join(destinationDir, `${slug}.py`);

  fs.mkdirSync(destinationDir, { recursive: true });
  fs.copyFileSync(source, destination);

  if (topic !== "Uncategorized") {
    for (const oldName of [`${slug}.py`, `${problemDir}.py`]) {
      const oldCopy = path.join("Topics", "Uncategorized", oldName);
      if (fs.existsSync(oldCopy)) fs.rmSync(oldCopy);
    }
  }

  console.log(`Synced ${source} -> ${destination}`);
  copied++;
}

console.log(`Topic sync complete: ${copied} solution(s) copied.`);
