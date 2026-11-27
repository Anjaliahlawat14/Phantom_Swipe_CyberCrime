# Sub-Problem 1: Cybercrime Classification & Legal Mapping

## 1. Scenario Summary

"Operation Phantom Swipe" involves a ring that (a) installs physical
skimming hardware on ATMs to capture magnetic-stripe data, (b) clones
that data onto blank cards, (c) uses a companion smartphone app to
exfiltrate captured data and place fraudulent online purchases, and
(d) coordinates logistics (blank cards, encoders, drop addresses)
across what the chat logs suggest are multiple jurisdictions.

## 2. Taxonomy of Observed Cybercrimes

| # | Crime Observed | Category (Taxonomy) | Evidence Reference |
|---|---|---|---|
| 1 | ATM skimming (physical device capturing Track 1/2 data) | Cyber-enabled financial fraud / hardware-assisted data theft | `evidence/skimmer_device/track_dump.log`, `device_config.json` |
| 2 | Credit/debit card cloning (encoding stolen track data onto blanks) | Payment card fraud / forgery of electronic record | `phone_device/sms_log.csv` (encoder, blanks) |
| 3 | Unauthorized access & data theft from ATM hardware | Unauthorized access to a computer/protected system | `skimmer_device/flash_hexdump_excerpt.txt` |
| 4 | Fraudulent online purchases using cloned card data | Online/e-commerce fraud, identity-related fraud | `phone_device/extracted_email_001.eml`, `installed_fraud_apps.json` |
| 5 | OTP/SMS interception for 3-D Secure bypass | Interception of electronic communication | `installed_fraud_apps.json` (QuickCheckout, READ_SMS) |
| 6 | Cross-border coordination & money laundering indicators (crypto payments) | Organized cybercrime / financial crime | `cryptography/secure_folder_contents/wallet_addresses.txt` |

## 3. Mapping to Indian Law

### Information Technology Act, 2000 (as amended 2008)

| Section | Offence | Relevance to Scenario |
|---|---|---|
| **Section 43** | Unauthorized access, downloading, copying of data from a computer/computer system | Skimmer reading card data off the magnetic stripe without authorization; companion app copying data off the device |
| **Section 66** | Computer-related offences (dishonestly/fraudulently doing an act in s.43) | Dishonest use of skimmed data |
| **Section 66C** | Identity theft — fraudulent/dishonest use of another's electronic signature, password, or other unique identification feature | Use of stolen card numbers/CVV-equivalent track data as the victim's identifier |
| **Section 66D** | Cheating by personation using a computer resource | Placing online orders by impersonating the cardholder |
| **Section 72** | Breach of confidentiality and privacy (by a person who has secured access) | Unauthorized handling of financial data obtained via the skimmer |

### Indian Penal Code, 1860 (read with IT Act, per Section 81)

| Section | Offence | Relevance |
|---|---|---|
| **Section 420** | Cheating and dishonestly inducing delivery of property | Fraudulent online purchases / cash withdrawals using cloned cards |
| **Section 468** | Forgery for purpose of cheating | Creation of cloned/forged cards |
| **Section 471** | Using as genuine a forged document/electronic record | Using cloned cards at POS/ATM |
| **Section 120B** | Criminal conspiracy | Coordination between suspects shown in `sms_log.csv` |
| **Section 379** | Theft | Physical theft element of skimmer-based card data capture, as applied by courts to "theft of data" in several ATM-fraud judgments |

### Payment & Settlement Systems Act, 2007 / RBI directions
Relevant for regulatory reporting obligations of the bank whose ATM was
compromised (not a penal provision against the suspects, but affects
law-enforcement coordination with the bank's fraud/risk team).

## 4. Mapping to International Instruments

### Budapest Convention on Cybercrime (ETS No. 185)

| Article | Offence Category | Relevance |
|---|---|---|
| **Article 2** – Illegal access | Unauthorized access to the ATM's card-reading subsystem via the skimmer | Direct match |
| **Article 3** – Illegal interception | Interception of card track data and OTP SMS | Direct match (QuickCheckout app) |
| **Article 7** – Computer-related forgery | Cloning cards from stolen data | Direct match |
| **Article 8** – Computer-related fraud | Fraudulent online purchases causing loss to the cardholder/bank | Direct match |
| **Article 25 / Chapter III** – International cooperation, mutual legal assistance | Needed because drop addresses, a supplier, and possibly the C2 endpoint receiving skimmer data are plausibly in different jurisdictions | Procedural relevance |

> India is **not** a signatory to the Budapest Convention, so cooperation
> in a real case of this kind would rely on bilateral Mutual Legal
> Assistance Treaties (MLATs), letters rogatory, or informal channels
> (e.g., INTERPOL, FIU-IND for the financial trail), rather than the
> Convention's streamlined mechanisms. This gap is discussed further in
> the main report (Section: Challenges in Cross-Border Investigation).

## 5. Justification for the Taxonomy

The classification separates **(a) the hardware-enabled data-capture
offence** (skimming) from **(b) the downstream data-misuse offences**
(cloning, fraudulent purchase, OTP interception) and **(c) the
organizational/conspiracy layer** (logistics, cross-border drops,
crypto payment) because each layer:

1. Produces a **different evidentiary trail** (physical device vs.
   mobile app artefacts vs. communication logs), requiring different
   acquisition techniques (Sub-Problem 2/3).
2. Maps to **different legal provisions** with different evidentiary
   thresholds (e.g., proving "dishonest intention" under IPC 420 vs.
   proving "unauthorized access" under IT Act s.43).
3. Has **different jurisdictional reach** — the skimming happened at a
   fixed, local ATM, while the online fraud and supply chain may cross
   state or national borders.
