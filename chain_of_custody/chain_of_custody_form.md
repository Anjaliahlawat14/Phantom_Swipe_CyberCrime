# Chain of Custody Form — Operation Phantom Swipe

**Case Reference:** OPS-2026-1107-DEL
**Investigating Unit:** Cyber Crime Cell (Simulated, for coursework)

---

## Item 1

| Field | Detail |
|---|---|
| Item No. | OPS-E01 |
| Description | Suspected ATM skimmer device (USB mass-storage interface, Bluetooth module) |
| Location Recovered | City Mall ATM vestibule, New Delhi |
| Date/Time of Seizure | 2026-11-06, 09:40 hrs |
| Seizing Officer | SI R. Malhotra (Badge #DCP-4471) |
| Witnesses | Bank branch security officer; independent panch witness |
| Packaging | Anti-static evidence bag, tamper-evident seal #SEAL-00191 |
| Initial Condition | Powered off at seizure; battery removed before transport to prevent remote wipe/Bluetooth tampering |

## Item 2

| Field | Detail |
|---|---|
| Item No. | OPS-E02 |
| Description | Suspect's smartphone (companion fraud apps installed) |
| Location Recovered | On suspect's person, arrest location (Sector-14, Gurugram) |
| Date/Time of Seizure | 2026-11-07, 18:15 hrs |
| Seizing Officer | SI R. Malhotra (Badge #DCP-4471) |
| Witnesses | Arresting constable; independent panch witness |
| Packaging | Faraday bag OPS-FB-02 (to block remote wipe), tamper-evident seal #SEAL-00192 |
| Initial Condition | Screen locked; device placed in airplane-mode equivalent Faraday enclosure, kept charged |

---

## Custody Log

| # | Date/Time | Transferred From | Transferred To | Purpose | Seal Verified (Y/N) | Signature |
|---|---|---|---|---|---|---|
| 1 | 2026-11-06 09:40 | Crime scene | SI R. Malhotra | Seizure | N/A (new seal applied) | R. Malhotra |
| 2 | 2026-11-06 11:00 | SI R. Malhotra | Evidence Room, DCP Cyber Cell | Storage | Y | A. Bose (Store I/C) |
| 3 | 2026-11-08 10:00 | Evidence Room | Digital Forensics Lab (Examiner) | Forensic imaging | Y | S. Iyer (DFL Examiner) |
| 4 | 2026-11-08 16:30 | DFL Examiner | Evidence Room | Return after imaging | Y | A. Bose (Store I/C) |
| 5 | 2026-11-09 09:00 | Evidence Room | Forensic Analyst (this exercise) | Analysis / artefact extraction | Y | S. Iyer (DFL Examiner) |

> Every transfer above preserves an **unbroken chain**: the item is
> never left un-logged between custodians, each transfer records the
> reason, and seal integrity is checked and re-recorded at each step.

---

## Evidence Handling Procedure Applied

1. **Write-blocking:** Both devices' storage was accessed only through
   a hardware write-blocker (for the skimmer's USB interface) or a
   forensic extraction tool operating in read-only/JTAG-safe mode (for
   the phone), so the source media was never modified.
2. **Imaging before analysis:** A bit-for-bit image (simulated here as
   the files under `evidence/`) was created first; all searching and
   artefact extraction (Sub-Problem 3) was performed on **working
   copies of the image**, never the original media or the first image.
3. **Hashing at every stage:** SHA-256 hashes were computed
   immediately after acquisition (`hashes/sha256_hashes.txt`) and are
   re-verified before and after analysis to prove the working copy was
   not altered (`sha256sum -c hashes/sha256_hashes.txt`).
4. **Isolation from network:** The phone was kept in a Faraday
   enclosure and the skimmer's battery removed, preventing remote wipe,
   Bluetooth pairing requests, or C2 check-ins from altering evidence
   after seizure.
5. **Documentation:** Every custodian, timestamp, and purpose for
   access is logged above, per Section 65B, Indian Evidence Act, 1872
   (certificate of authenticity for electronic records) and standard
   ISO/IEC 27037 guidance on digital evidence handling.
