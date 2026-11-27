# Operation Phantom Swipe
### Assignment 1 — Unit 1: Foundations of Digital Forensics
**Investigating a Cross-Border ATM & Credit Card Fraud Ring (Simulated Exercise)**

> ⚠️ **All data in this repository is synthetic.** Card numbers use
> official ISO/IEC 7812 *test* ranges (e.g. `4111 1111 1111 1111`),
> and all names, phone numbers, emails, and GPS points are fictional.
> Nothing here should be treated as real personal or financial data.

---

## 1. Repository Structure

```
Operation-Phantom-Swipe/
├── README.md                          <- you are here (execution guide)
├── AUTHORSHIP.md                      <- authorship declaration
├── docs/
│   ├── cybercrime_taxonomy.md         <- Sub-Problem 1
│   └── Legal_Technical_Report.docx    <- Sub-Problem 5 (4-6 page report)
├── evidence/                          <- Sub-Problem 2 (simulated media)
│   ├── skimmer_device/
│   └── phone_device/
├── chain_of_custody/
│   └── chain_of_custody_form.md       <- Sub-Problem 2
├── hashes/
│   └── sha256_hashes.txt              <- Sub-Problem 2 (SHA-256 of all evidence)
├── analysis/
│   └── search_strategy_and_log.md     <- Sub-Problem 3
├── cryptography/                      <- Sub-Problem 4
│   ├── password_protected_evidence.zip
│   ├── wordlist.txt
│   ├── crack_dictionary_attack.py
│   ├── cracking_attempt_log.txt
│   └── cracking_report.md
├── tools/
│   ├── generate_evidence.py           <- builds everything under evidence/
│   └── hash_generator.py              <- builds hashes/sha256_hashes.txt
└── .github/workflows/validate-structure.yml
```

## 2. Tools Used

| Tool | Purpose |
|---|---|
| Python 3 | Evidence generation, hashing, dictionary-attack simulation |
| `zip` / `unzip` (PKWARE ZipCrypto) | Creating and testing the password-protected evidence container |
| `sha256sum` | Independent verification of the hash manifest |
| `grep` | String/keyword search over extracted logs |
| GitHub Actions | CI check that the repo structure stays intact |

## 3. Execution Guide

Run everything from the repository root, in order:

```bash
# 1. Generate the simulated evidence (devices + artefacts)
python3 tools/generate_evidence.py

# 2. Hash every acquired file (chain-of-custody integrity)
python3 tools/hash_generator.py
sha256sum -c hashes/sha256_hashes.txt      # should print "OK" for every file

# 3. Run the forensic string/metadata search (see analysis/ for full log)
grep -E "TRACK1|TRACK2" evidence/skimmer_device/track_dump.log
grep -i -E "card|encoder|drop|crypto" evidence/phone_device/sms_log.csv

# 4. Run the password-cracking simulation
cd cryptography
python3 crack_dictionary_attack.py
cd ..
```

Each step's output is already captured in this repo (log files, hash
manifest) so grading does not require re-running anything — but every
step is reproducible.

## 4. Deliverables Checklist (maps to assignment rubric)

- [x] Simulated media files, extracted artefacts, password-protected folder — `evidence/`, `analysis/`, `cryptography/`
- [x] Legal-technical report (DOCX) — `docs/Legal_Technical_Report.docx`
- [x] Cracking/analysis tools used (Python) — `tools/`, `cryptography/crack_dictionary_attack.py`
- [x] Tool usage screenshots — see `cryptography/cracking_attempt_log.txt` and `hashes/sha256_hashes.txt` (console-output logs, as this exercise was executed headlessly; substitute your own terminal screenshots when you run it)
- [x] Chain of custody form — `chain_of_custody/chain_of_custody_form.md`
- [x] Hash values of collected artefacts — `hashes/sha256_hashes.txt`
- [x] Execution guide, tools used, authorship declaration — this file + `AUTHORSHIP.md`
- [x] GitHub Action for validating repo structure — `.github/workflows/validate-structure.yml`

## 5. Disclaimer

This repository was produced as a **classroom digital-forensics
simulation**. The cracking script targets a ZIP file created by the
same exercise for this purpose only; the techniques shown (dictionary
attacks on ZipCrypto, SHA-256 verification, chain-of-custody practice)
are standard, defensively-oriented digital forensics coursework and are
not directed at any real system, service, or third party.
