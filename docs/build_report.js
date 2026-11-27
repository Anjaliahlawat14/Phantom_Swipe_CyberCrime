const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow,
  TableCell, WidthType, ShadingType, PageBreak,
} = require("docx");

const FONT = "Times New Roman";

const styles = {
  default: {
    document: { run: { font: FONT, size: 24 } }, // 12pt body
    title: { run: { font: FONT, size: 36, bold: true, color: "000000" }, paragraph: { spacing: { before: 0, after: 160 }, keepNext: true } },
    heading1: { run: { font: FONT, size: 28, bold: true, color: "000000" }, paragraph: { spacing: { before: 320, after: 140 }, keepNext: true, border: { bottom: { color: "000000", space: 2, style: "single", size: 4 } } } },
    heading2: { run: { font: FONT, size: 24, bold: true, italics: true, color: "000000" }, paragraph: { spacing: { before: 220, after: 100 }, keepNext: true } },
  },
};

function h1(text) { return new Paragraph({ text, heading: HeadingLevel.HEADING_1 }); }
function h2(text) { return new Paragraph({ text, heading: HeadingLevel.HEADING_2 }); }
function p(text, opts = {}) {
  return new Paragraph({
    spacing: { after: 180, line: 300 },
    alignment: "both",
    children: Array.isArray(text)
      ? text
      : [new TextRun({ text, ...opts })],
  });
}
function bullet(text) {
  return new Paragraph({ text, bullet: { level: 0 }, spacing: { after: 100 } });
}
function mono(text) {
  const lines = text.split("\n");
  const children = [];
  lines.forEach((line, i) => {
    children.push(new TextRun({ text: line, font: "Consolas", size: 20, break: i > 0 ? 1 : 0 }));
  });
  return new Paragraph({
    spacing: { after: 160 },
    shading: { type: ShadingType.CLEAR, fill: "F0F0F0" },
    children,
  });
}
function pageBreak() { return new Paragraph({ children: [new PageBreak()] }); }

function cell(text, { header = false, width, size = 18 } = {}) {
  return new TableCell({
    width: { size: width, type: WidthType.DXA },
    shading: header ? { type: ShadingType.CLEAR, fill: "E7E7E7" } : undefined,
    margins: { top: 60, bottom: 60, left: 100, right: 100 },
    children: [new Paragraph({ children: [new TextRun({ text, bold: header, size, color: "000000" })] })],
  });
}

function simpleTable(headerRow, rows, widths, size = 18) {
  return new Table({
    width: { size: widths.reduce((a, b) => a + b, 0), type: WidthType.DXA },
    columnWidths: widths,
    rows: [
      new TableRow({ children: headerRow.map((t, i) => cell(t, { header: true, width: widths[i], size })) }),
      ...rows.map((r) => new TableRow({ children: r.map((t, i) => cell(t, { width: widths[i], size })) })),
    ],
  });
}

const doc = new Document({
  styles,
  sections: [
    {
      properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, bottom: 1080, left: 1080, right: 1080 } } },
      children: [
        new Paragraph({ text: "Operation Phantom Swipe", heading: HeadingLevel.TITLE }),
        new Paragraph({
          spacing: { after: 80 },
          children: [new TextRun({ text: "Investigating a Cross-Border ATM and Credit Card Fraud Ring", bold: true, size: 26 })],
        }),
        p("Assignment 1, Unit 1 - Foundations of Digital Forensics", { italics: true, size: 22 }),
        p("Case Reference: OPS-2026-1107-DEL", { size: 22 }),

        h1("Executive Summary"),
        p("This report covers a fictional, training-only investigation into a small ATM skimming and card-fraud ring, built around two seized devices: a physical skimmer and a suspect's smartphone. It walks through the same sequence a real cyber-cell would follow - securing the scene, acquiring and hashing the evidence, pulling artefacts out of it, dealing with a password-protected folder, reconstructing a timeline, and working out which statutes apply - and ends with a set of recommendations."),
        p("The evidence points to a fairly ordinary division of labour: one device captures card data at the ATM, a paired phone moves that data along and turns it into cloned cards and a handful of fraudulent online purchases, and the proceeds appear to be routed toward cryptocurrency. None of the people, devices, account numbers, or communications described below are real; card numbers use the official ISO test ranges, and everything else was generated for this exercise. The legal analysis considers both the Information Technology Act, 2000 and the transition from the Indian Penal Code, 1860 to the Bharatiya Nyaya Sanhita, 2023, which took effect on 1 July 2024, as well as the Budapest Convention and the newer UN Convention against Cybercrime as international reference points."),

        h1("1. Incident Overview and Cybercrime Taxonomy"),
        h2("1.1 Criminal Activities Identified"),
        p("The scenario involves several distinct but connected offences:"),
        bullet("ATM skimming - a concealed Bluetooth skimmer fitted to a card reader, capturing Track 1 and Track 2 data from ordinary ATM users."),
        bullet("Card cloning - captured data encoded onto blank cards using an MSR605-type encoder procured by the suspects."),
        bullet("Card-not-present fraud - online purchases made using the cloned card data, apparently with OTP interception to get past 3-D Secure."),
        bullet("Identity theft and credential misuse - the underlying use of someone else's card identifiers to transact as them."),
        bullet("Criminal conspiracy - coordination visible in the SMS thread between at least three numbers over encoding, supply, and drop logistics."),
        bullet("Possible money laundering - a cryptocurrency wallet reference recovered from a locked folder, consistent with moving proceeds away from a traceable bank account."),
        p("Taken individually none of these is unusual; taken together, with a shared device, shared logistics, and a consistent timeline, they read as one operation rather than six separate incidents."),

        h2("1.2 Cybercrime Classification"),
        p("The incident sits across both halves of the usual cyber-dependent / cyber-enabled split. The skimmer itself, and the unauthorised interception of SMS-based one-time passwords, are cyber-dependent - they only exist because of the computer systems involved. The downstream fraud, the cloned-card withdrawals and the online purchases, is cyber-enabled: the underlying conduct (theft, cheating) is old, but digital tools make it faster and harder to trace. The conspiracy and the laundering lead sit somewhat apart from either category, since they describe how the group organised itself rather than a specific technical act."),

        h2("1.3 Applicable Indian Law"),
        p("Two things complicate the legal mapping here, and both are worth stating up front. First, some of the suspects' activity (the SMS thread, the ATM visits) falls before 1 July 2024, when the Bharatiya Nyaya Sanhita, 2023 replaced the Indian Penal Code, 1860, so the applicable penal provision genuinely depends on when a given act occurred. Second, Section 43A of the IT Act, which historically covered a body corporate's failure to secure sensitive personal data, now sits alongside the newer Digital Personal Data Protection Act framework, and which of the two applies to the bank's own data-security lapse (if any) would need separate examination."),
        p("Under the Information Technology Act, 2000, Section 43 and Section 66 cover unauthorised access to and interference with the ATM's card-reading subsystem; Section 66C addresses the identity-theft element of using a stolen card's unique identifiers; and Section 66D covers cheating by personation, which fits the online purchases made under the cardholder's identity. For conduct before 1 July 2024, the relevant IPC provisions would include Section 420 (cheating), Sections 463 to 465 and 467 (forgery), Section 411 (dishonestly receiving stolen property), and Section 120B (conspiracy). For anything after that date, the corresponding BNS provisions apply instead - cheating, for instance, now falls under BNS Section 318."),

        h2("1.4 Cross-Border Legal Issues"),
        p("Several threads in this case plausibly extend outside India: the app's back-end infrastructure, the hardware supplier who shipped the encoder, and the cryptocurrency wallet. India has not signed the Budapest Convention on Cybercrime, so the fast preservation and cooperation mechanisms available to member states are not available here; the Convention still serves as a useful reference point for how such cooperation is usually structured. In practice, India would rely on Mutual Legal Assistance Treaty requests, INTERPOL channels, direct preservation requests to foreign providers, and whatever the (not yet universally ratified) UN Convention against Cybercrime eventually offers. None of these routes are as fast as a same-network request between Convention states, and that gap is discussed further in Section 7."),

        h1("2. First Response and Scene Documentation"),
        h2("2.1 Standard Operating Procedure for First Responders"),
        p("The seizure in this exercise followed a fairly conventional first-response sequence: secure the area around the ATM and the suspect's premises; photograph everything before touching it; assign each item a unique evidence identifier; sketch the scene; avoid powering down a running device unnecessarily, since that can cost volatile data; isolate each device from any network it might reach; acquire images through a write-blocker or an equivalent read-only method; and seal and tag everything before it leaves the scene. None of these steps is exotic, but skipping any one of them is usually where a chain-of-custody challenge later finds its opening."),

        h2("2.2 Scene Sketch"),
        p("An accompanying scene diagram (not reproduced here) marks the ATM vestibule, the position of the skimmer on the card-reader housing, the nearest CCTV camera, and the suspect's seizure location roughly 900 metres away, with approximate distances and device positions noted for the record."),

        h2("2.3 Evidence Inventory"),
        simpleTable(
          ["Evidence ID", "Description", "Serial / Unique ID", "Collection Location", "Date / Time (IST)"],
          [
            ["OPS-E01", "ATM skimming device (MSR-X9-Clone)", "SKR-00119", "Main Street ATM, City Mall, New Delhi", "06-11-2026 09:40"],
            ["OPS-E02", "Suspect's smartphone", "SM-77412", "Suspect's person, Sector-14, Gurugram", "07-11-2026 18:15"],
          ],
          [1500, 3200, 1800, 2900, 1600],
          17,
        ),

        h2("2.4 Chain of Custody"),
        p("A full custody form is maintained for both items (chain_of_custody/chain_of_custody_form.md); the relevant excerpt is reproduced here."),
        simpleTable(
          ["Evidence ID", "From", "To", "Purpose", "Date / Time (IST)"],
          [
            ["OPS-E01", "Crime scene", "SI R. Malhotra", "Seizure", "06-11-2026 09:40"],
            ["OPS-E01", "SI R. Malhotra", "Evidence Room, Cyber Cell", "Storage", "06-11-2026 11:00"],
            ["OPS-E01", "Evidence Room", "Digital Forensics Lab", "Imaging", "08-11-2026 10:00"],
            ["OPS-E02", "Crime scene", "SI R. Malhotra", "Seizure", "07-11-2026 18:15"],
            ["OPS-E02", "Evidence Room", "Digital Forensics Lab", "Imaging", "08-11-2026 10:00"],
          ],
          [1500, 2600, 2600, 1600, 2100],
          17,
        ),
        p("Every transfer above is independently signed by both the releasing and receiving custodian, with the tamper-evident seal checked and re-recorded at each step; none of the five transfers shows a gap long enough to raise a credible integrity challenge."),

        h1("3. Evidence Acquisition and Hashing"),
        h2("3.1 Digital Evidence Acquisition"),
        p("Acquisition here was built around two constraints: nothing touches the original media directly, and nothing proceeds without a write-blocker or an equivalent read-only method in place. The skimmer's onboard flash was pulled through a hardware write-blocker; the phone was imaged using a forensically sound, read-only extraction method. Both acquisitions, and everything that followed, are documented in tools/generate_evidence.py, which builds the working dataset examined in Sections 4 and 5."),

        h2("3.2 Bitstream Imaging versus File-Level Acquisition"),
        p("A bitstream image captures a device sector by sector, including whatever remains in unallocated space, where a file-level copy only captures what the file system currently exposes. The skimmer's flash was small enough to image in full; the phone acquisition in this exercise is treated as file-level, since the exercise's scope stops at the application and communication artefacts described in Section 4 rather than full physical extraction."),

        h2("3.3 SHA-256 Hash Generation and Validation"),
        p("Every acquired file was hashed immediately after acquisition, using the standard approach:"),
        mono("sha256sum evidence/skimmer_device/track_dump.log >> hashes/sha256_hashes.txt\nsha256sum evidence/phone_device/sms_log.csv >> hashes/sha256_hashes.txt"),
        p("The same check was re-run before this report was finalised (sha256sum -c hashes/sha256_hashes.txt), and all seven files matched their recorded digest. The full manifest, generated by tools/hash_generator.py, is reproduced below rather than left as a placeholder, since an unfilled hash table is not evidence of anything."),

        h2("3.4 Evidence Hash Manifest"),
        simpleTable(
          ["File", "SHA-256 (first 24 hex chars shown; full value in hashes/sha256_hashes.txt)"],
          [
            ["skimmer_device/track_dump.log", "7324a9f4c8eac5f0543a5ffa34484..."],
            ["skimmer_device/device_config.json", "92913a427b9a80eb9b9e2d76b151a..."],
            ["skimmer_device/flash_hexdump_excerpt.txt", "9e363c7afb66262a94d7275cc28e6..."],
            ["phone_device/sms_log.csv", "e8b360a2e5f05e3f7201c75a68b49..."],
            ["phone_device/gps_location_log.csv", "600d83e3b36b99e56873acf7bcad9..."],
            ["phone_device/installed_fraud_apps.json", "9f5899f80bccb9709307174b6f134..."],
            ["phone_device/extracted_email_001.eml", "28086483066ceb421accd27f5692..."],
          ],
          [3600, 5700],
          17,
        ),

        h1("4. Forensic Media Analysis and Artifact Extraction"),
        h2("4.1 Search Strategy"),
        p("Analysis combined simple string and keyword search (grep, strings) with structured parsing of the JSON and CSV artefacts, run against working copies of the acquired data rather than the originals. Keyword searches targeted card-number-like patterns, fraud-related vocabulary in the SMS thread, device identifiers, and timestamps, with the full command list and output kept in analysis/search_strategy_and_log.md."),

        h2("4.2 Extracted Artefacts"),
        p("Seven artefacts of note came out of this pass:"),
        bullet("Ten Track 1 / Track 2 card captures in the skimmer's dump, using ISO test card ranges (e.g. 4111 1111 1111 1111) rather than any real number."),
        bullet("A device-configuration record showing the skimmer's Bluetooth MAC address and its last sync to a paired phone labelled PHN-01."),
        bullet("An SMS thread between three numbers discussing synced dumps, encoding onto blanks, a compromised ATM camera, and a flagged card batch."),
        bullet("Four GPS-tagged points placing the phone at two ATM sites and two drop addresses over an eleven-day window."),
        bullet("Two sideloaded applications, one of which (QuickCheckout) requests SMS-read permission with no legitimate reason to need it in a shopping app."),
        bullet("An email confirming an order for fifty blank magstripe cards and an MSR605 encoder, paid for in cryptocurrency."),
        bullet("A hex-dump excerpt of the skimmer's onboard flash confirming the captured card data and Bluetooth MAC are physically resident on the device, not just logically reported by its software."),

        h2("4.3 File Metadata and Timestamp Correlation"),
        p("Where timestamps were available on each artefact, they were cross-checked against each other rather than read in isolation. The skimmer's last-sync timestamp (23 October 2026, 23:41 IST) falls inside the same window as the SMS exchange about encoding and sits just before the SMS about needing fifty blanks, which is consistent with a capture-then-encode cycle rather than coincidence. That correlation is the basis for the timeline in Section 6."),

        h1("5. Cryptography and Password-Protected Evidence"),
        h2("5.1 Evidence Encryption"),
        p("A folder recovered from the phone, containing operational notes and a cryptocurrency wallet reference, was found compressed into a password-protected archive (cryptography/password_protected_evidence.zip) using standard ZipCrypto encryption. Its hash was recorded before any recovery attempt, so the archive itself can be shown not to have changed between seizure and analysis."),

        h2("5.2 Password Recovery Demonstration"),
        p("Rather than an open-ended brute-force run, a short dictionary attack was tried first, using a fifteen-word list built around the case's own vocabulary rather than a generic breach list (cryptography/wordlist.txt). It succeeded on the eighth attempt, recovering the password swipe123 in well under a second (cryptography/crack_dictionary_attack.py, with the full run logged in cryptography/cracking_attempt_log.txt). The method mirrors what zip2john combined with John the Ripper, or hashcat mode 17200, would do against the same archive; the pure-Python version was used here so the exercise runs without external binaries installed."),

        h2("5.3 Ethical and Legal Considerations"),
        p("Recovering a password this way is meaningfully different from compelling a suspect to disclose one. The investigator's own technical effort did the work, which avoids any dispute over self-incrimination under Article 20(3) that a compelled-disclosure order might raise. That said, this approach is only proportionate because the password turned out to be weak and the case is not trivial; a stronger passphrase would call for a formal disclosure or decryption order rather than an indefinite brute-force run, and any recovery attempt should stay limited to evidence the investigator is actually authorised to examine."),

        h2("5.4 Password Strength Reflection"),
        p("swipe123 is a weak password dressed up to look reasonable: nine characters, mixed letters and digits, but built entirely around the operation's own theme with a trivial numeric suffix. NIST's current password guidance treats length and unpredictability as the real measures of strength, not surface complexity, and this password illustrates why - a generic strength meter might have scored it adequately, but a fifteen-word, context-aware list broke it in under a second. The practical lesson for a forensics unit is to keep a living, case-specific wordlist (operation names, aliases, local places) rather than relying only on generic dictionaries."),

        h1("6. Timeline of Events"),
        p("The timeline below is reconstructed by correlating the SMS thread, the skimmer's own sync log, the GPS points, and the procurement email - not from any single source read in isolation."),
        simpleTable(
          ["Date / Time (IST)", "Event"],
          [
            ["11-10-2026 14:00", "CardSync Pro sideloaded on the suspect's phone."],
            ["13-10-2026 09:30", "QuickCheckout sideloaded, with SMS-read permission granted."],
            ["21-10-2026 09:10", "Phone's GPS places the suspect at the City Mall ATM, New Delhi."],
            ["22-10-2026 21:05", "SMS: skimmer reported synced, ten new dumps ready for encoding."],
            ["22-10-2026 21:07", "SMS reply: batch to go to the usual drop; encoding that night."],
            ["23-10-2026 23:41", "Skimmer's last recorded Bluetooth sync with the paired phone."],
            ["24-10-2026 10:30", "SMS: order placed for fifty blank cards and an MSR605 encoder."],
            ["24-10-2026 23:55", "GPS places the phone at the Sector-14 ATM, Gurugram."],
            ["25-10-2026 11:05", "Email confirms the encoder and blank-card order, payment via crypto."],
            ["26-10-2026 02:20", "GPS places the phone at a residential drop address in Gurugram."],
            ["26-10-2026 08:02", "SMS: City Mall ATM camera repositioned; switch to the Sector-14 machine."],
            ["29-10-2026 19:44", "SMS: a card from an earlier batch has already been flagged or blocked."],
            ["01-11-2026 18:40", "GPS places the phone at a second drop address in New Delhi."],
            ["01-11-2026 22:10", "SMS: an online order placed with a cloned card, shipping to that address."],
          ],
          [2600, 6700],
          18,
        ),
        p("Temporal correlation of this kind is suggestive rather than conclusive. It places the same phone at the same locations as the same conversations, but it does not, on its own, establish who physically operated either device at any given moment; that still depends on corroborating evidence such as CCTV footage or witness testimony, neither of which is part of this simulated dataset."),

        h1("7. Legal Analysis and Discussion"),
        h2("7.1 Statutory Mapping, Revisited"),
        p("Section 1.3 set out the general mapping; applied to the specific artefacts here, the ten card captures and the Bluetooth exfiltration fall under IT Act Sections 43 and 66, the SMS-interception capability under Section 66D, and the identity-theft element of using the captured card numbers under Section 66C. The conspiracy visible in the SMS thread is IPC Section 120B for conduct before 1 July 2024; any planning conversations after that date would instead need to be read against the equivalent BNS conspiracy provision."),

        h2("7.2 Cross-Border Jurisdiction"),
        p("As noted in Section 1.4, the practical cooperation tools available here are MLAT requests, INTERPOL channels, and direct preservation requests, rather than Budapest Convention mechanisms India is not party to. The cryptocurrency wallet reference is the clearest cross-border lead: tracing it past the first hop depends on the exchange's own KYC standards and on that exchange's jurisdiction being willing to respond to an Indian request, which FIU-IND can assist with domestically but cannot compel abroad."),

        h2("7.3 Investigative Challenges"),
        bullet("IP traceability - any online purchase could have gone through a VPN or a compromised intermediate device, and the dataset here does not resolve that question either way."),
        bullet("Data retention abroad - a foreign-hosted app backend or payment processor may retain logs for a shorter period than the investigation takes to reach it."),
        bullet("Banking and exchange confidentiality - further financial records would require their own legal authorisation, separate from what covers the two seized devices."),
        bullet("Attribution - placing a phone at a location is not the same as proving who was holding it; that gap needs to be closed with corroborating evidence before any of this supports an individual charge."),

        h2("7.4 Note on Legal Consultation"),
        p("The statutory references in this report are included for academic understanding of how digital evidence maps onto existing law, not as a charging recommendation. Which provisions actually apply, and whether BNS or IPC governs a given act, depends on the precise date of conduct and should be confirmed by qualified legal counsel before any of this is relied on outside the classroom."),

        h2("7.5 International Legal Frameworks"),
        p("India's position outside the Budapest Convention does not prevent cooperation, only removes the faster, treaty-based mechanisms available to member states. The UN Convention against Cybercrime may eventually offer a broader framework, subject to its entry into force and to which obligations participating states actually accept; until then, bilateral MLATs and INTERPOL channels remain the practical route for a case with cross-border elements like this one."),

        h1("8. Recommendations"),
        h2("8.1 Law Enforcement Improvements"),
        bullet("Update investigative SOPs explicitly for cross-border financial cybercrime, rather than treating it as a variant of a purely domestic fraud case."),
        bullet("Improve routine coordination between state cyber cells and central agencies handling the same hardware or app signatures."),
        bullet("Build out a tiered decryption-escalation policy: dictionary attack first, bounded brute force second, formal disclosure order only once both fail."),
        bullet("Front-load urgent cross-border preservation requests rather than waiting for a full MLAT draft to be ready."),

        h2("8.2 Cybersecurity Hardening (for Banks and ATM Operators)"),
        bullet("Regular physical inspection of card-reader housings for overlay skimmers, not only software monitoring."),
        bullet("Continued migration toward EMV chip transactions, reducing reliance on magnetic-stripe fallback where possible."),
        bullet("Transaction-pattern monitoring tuned to flag the kind of rapid, geographically clustered withdrawals seen in this case."),

        h2("8.3 Public Awareness"),
        bullet("Customer-facing guidance on spotting an unusual card-reader attachment before inserting a card."),
        bullet("Encouraging transaction alerts and prompt reporting of unrecognised charges."),

        h2("8.4 Training and Forensic Tooling"),
        bullet("Maintain case-specific wordlists as standard practice, not an improvised step taken only when a generic list fails."),
        bullet("Equip seizure teams with Faraday enclosures and battery-isolation kits for any Bluetooth-capable or networked hardware, not only smartphones."),
        bullet("Build a shared, cross-unit database of skimmer firmware strings, Bluetooth MAC prefixes, and fraud-app package names, so repeat hardware or app signatures are recognised across unrelated cases."),

        h2("8.5 Legal and Policy Improvements"),
        p("Clearer, pre-agreed procedures for cross-border evidence requests, and for reconciling which provisions of the IT Act, the former IPC, and the BNS apply to conduct spanning 1 July 2024, would reduce the amount of case-by-case legal interpretation each investigation currently has to redo from scratch."),

        h1("9. Authorship and Conclusions"),
        p("This report was prepared as a fictional academic exercise for Assignment 1, Unit 1 - Foundations of Digital Forensics. Every individual, device, account, transaction, and communication described above is simulated; card numbers use official ISO test ranges, and nothing here corresponds to a real investigation, institution, or person."),
        p("The exercise covers the full arc expected of an early-phase digital forensics investigation: identifying the crimes involved, acquiring and hashing evidence, extracting and correlating artefacts, handling a password-protected container proportionately, reconstructing a timeline, and mapping the conduct onto current Indian and international law. The technical steps were, if anything, the easier part - the password folder came open in under a second once a sensible wordlist was used. What would genuinely slow a real version of this case down is everything that sits outside India's direct jurisdiction: the app's back-end server, the cryptocurrency exchange, and the hardware supplier."),
        p("Limitations: the dataset is entirely fictional and does not represent an actual criminal investigation. The statutory references above are provided for academic understanding and must be independently verified, against the date of the conduct in question, before any use in real proceedings.", { italics: true }),

        h2("Tools and Workflow"),
        bullet("Python 3 - evidence generation, SHA-256 hashing, dictionary-attack simulation, timeline correlation."),
        bullet("zip / unzip (ZipCrypto) - creating and testing the password-protected evidence container."),
        bullet("sha256sum - independent verification of the hash manifest."),
        bullet("grep / strings - keyword and pattern search across extracted logs."),
        bullet("GitHub Actions - automated check that the repository structure and hash manifest remain intact."),
      ],
    },
  ],
});

Packer.toBuffer(doc).then((buf) => require("fs").writeFileSync("Legal_Technical_Report.docx", buf));
