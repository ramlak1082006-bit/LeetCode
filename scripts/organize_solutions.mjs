import fs from "node:fs";
import path from "node:path";

const sourceRoot = "LeetCode";
const topicBySlug = {
  "0001-two-sum": "Hash-Maps",
  "0027-remove-element": "Arrays",
  "0345-reverse-vowels-of-a-string": "Two-Pointers",
  "0680-valid-palindrome-ii": "Two-Pointers",
  "0905-sort-array-by-parity": "Two-Pointers",
  "0977-squares-of-a-sorted-array": "Two-Pointers",
  "1768-merge-strings-alternately": "Strings",
  "0088-merge-sorted-array": "Two-Pointers",
  "0075-sort-colors": "Sorting",
  "0344-reverse-string": "Two-Pointers",
  "0167-two-sum-ii-input-array-is-sorted": "Two-Pointers",
  "0283-move-zeroes": "Two-Pointers",
  "0026-remove-duplicates-from-sorted-array": "Two-Pointers",
  "0925-long-pressed-name": "Two-Pointers",
  "0011-container-with-most-water": "Two-Pointers",
  "0392-is-subsequence": "Two-Pointers",
  "0125-valid-palindrome": "Two-Pointers",
  "0009-palindrome-number": "Math"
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
  const topic = topicBySlug[problemDir] ?? "Uncategorized";
  const slug = problemDir.replace(/^\d+-/, "");
  const destinationDir = path.join("Topics", topic);
  const destination = path.join(destinationDir, `${slug}.py`);

  fs.mkdirSync(destinationDir, { recursive: true });
  fs.copyFileSync(source, destination);
  console.log(`Synced ${source} -> ${destination}`);
  copied++;
}

console.log(`Topic sync complete: ${copied} solution(s) copied.`);
