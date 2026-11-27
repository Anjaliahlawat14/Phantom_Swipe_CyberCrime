# Sub-Problem 3: Electronic Media Search and Analysis

## 1. Search Strategy

| Step | Technique | Tooling (real-world) | Applied Here |
|---|---|---|---|
| 1 | Keyword/string search for card-number patterns, known fraud keywords | `grep`, `strings`, EnCase/Autopsy keyword search | `grep -E` over `track_dump.log`, `sms_log.csv` |
| 2 | Metadata extraction (file timestamps, device IDs, Bluetooth MAC) | `exiftool`, Autopsy metadata module | Parsed `device_config.json` |
| 3 | Communication/email extraction | Cellebrite/Autopsy email & SMS modules | Parsed `sms_log.csv`, `extracted_email_001.eml` |
| 4 | Geolocation extraction | Autopsy GPS exif/XML parser | Parsed `gps_location_log.csv` |
| 5 | Installed-application triage (permissions review) | Autopsy Android module, APK manifest review | Parsed `installed_fraud_apps.json` |

### Sample commands used

```bash
grep -E "TRACK1|TRACK2" evidence/skimmer_device/track_dump.log | head
grep -i -E "card|encoder|drop|crypto" evidence/phone_device/sms_log.csv
python3 - <<'PY'
import json
print(json.load(open("evidence/phone_device/installed_fraud_apps.json"))[0]["permissions"])
PY
```

## 2. Extracted Artefacts Log

| # | Artefact | Source File | Significance |
|---|---|---|---|
| 1 | 10 captured Track1/Track2 card dumps (test card ranges) | `skimmer_device/track_dump.log` | Direct proof of skimming capture |
| 2 | Skimmer Bluetooth MAC `DE:AD:BE:EF:13:37` paired to phone "PHN-01" | `skimmer_device/device_config.json` | Links the two seized devices forensically |
| 3 | SMS thread discussing "encoding," "blanks," "drop" | `phone_device/sms_log.csv` | Establishes conspiracy / division of labour |
| 4 | 4 GPS points: 2 ATM locations + 2 drop addresses | `phone_device/gps_location_log.csv` | Places suspect physically at crime scenes |
| 5 | Sideloaded app `QuickCheckout` with `READ_SMS` permission | `phone_device/installed_fraud_apps.json` | Evidence of OTP-interception capability (3-D Secure bypass) |
| 6 | Email ordering MSR605 encoder + 50 blank cards | `phone_device/extracted_email_001.eml` | Procurement trail for cloning hardware |
| 7 | Hex-dump string hits for card number & MAC inside raw flash | `skimmer_device/flash_hexdump_excerpt.txt` | Confirms data is physically resident on the device (not just logically reported) |

## 3. Chain-of-Evidence Note

All artefacts above were extracted from **working copies** of the
acquired image (see `chain_of_custody/chain_of_custody_form.md`,
step 3), with SHA-256 hashes of the original acquisition recorded in
`hashes/sha256_hashes.txt` *before* this analysis began, so that any
challenge to evidence integrity can be answered by re-hashing and
comparing.
