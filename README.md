# LeetCode

My LeetCode problem-solving journey in Python.

## Quick access

**[Open all original LeetCode uploads](LeetCode/)** — LeetHub saves the submitted solution files here.

## Browse by topic

Topic-wise copies are grouped inside the `Topics/` folder:

- [Arrays](Topics/Arrays/README.md)
- [Two Pointers](Topics/Two-Pointers/README.md)
- [Strings](Topics/Strings/README.md)
- [Sorting](Topics/Sorting/README.md)
- [Binary Search](Topics/Binary-Search/README.md)
- [Sliding Window](Topics/Sliding-Window/README.md)
- [Hash Maps](Topics/Hash-Maps/README.md)
- [All topics](Topics/README.md)

## Automatic progress tracking

A GitHub Actions workflow checks the public LeetCode profile for `jS6usiDjJt` daily at 08:00 IST and can also be started manually from the Actions tab.

- `data/progress.json` stores the latest public profile statistics and up to 20 recent accepted submissions.
- `data/history.json` stores one solved-count snapshot per day.
- `scripts/update_progress.mjs` fetches public profile data without account credentials.
- `.github/workflows/update-leetcode-progress.yml` schedules the update.

LeetCode does not provide a documented public API, so this tracker depends on an unofficial public GraphQL endpoint that may change. It does not fetch submitted source code. The original uploaded files stay in `LeetCode/`; verified topic copies are maintained in `Topics/`.
