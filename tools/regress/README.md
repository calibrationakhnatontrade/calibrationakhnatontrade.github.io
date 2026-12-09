# Old-certificate search – regression run (must pass before every release)

Real cases (customer files are not in the repository; they are staged from the share into `/tmp/srv/data/General/Certificates/...`, with `manifest.txt` listing them):

| Customer | Code | Last year's certificate | What it guards |
|---|---|---|---|
| Jamjoom (65) | S-SS-08, S-SS-11 | 66-237-2025, 66-239-2025 in `65-235,-2025 cal. cert.doc` | open range "235,-"; number typed 66 inside files named 65; not the 2024 one |
| Jamjoom (65) | S-SS-09, 13, 32, 33 | 66-327/329/331/341-2025 (`S-SS-09-DP` …) in `65-325,344-2025` | code with a tail |
| Al Ahram Beverages (70) | 18349069 | 70-001-2025, folder named in Arabic | company folder found by its customer ID |

Run: `./build.sh && node regress.js` (serves `/tmp/srv` on port 8791). Every new mistake reported by Bishoy is added here as a case.
