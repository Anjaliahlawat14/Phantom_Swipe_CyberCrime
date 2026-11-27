# Sub-Problem 4: Cryptography Component

## 1. Target and Method

`password_protected_evidence.zip` was recovered from the suspect's
seized media. It is protected with standard **ZipCrypto** ("traditional
PKWARE") encryption, created the same way real evidence containers of
this kind are: `zip -P <password> archive.zip <files>`.

Two equivalent attack paths were used/documented:

1. **Simulated run (this repo):** `cryptography/crack_dictionary_attack.py`
   performs a pure-Python dictionary attack — functionally identical to
   `zip2john` + `john --wordlist=`, or `hashcat -m 17200/17220` — by
   attempting each candidate password from `wordlist.txt` in turn until
   decryption succeeds. This was chosen so the exercise runs without
   external binaries, but the log format mirrors John/hashcat output.
2. **Real-tool equivalent** (for an environment with the binaries):
   ```bash
   zip2john password_protected_evidence.zip > evidence.hash
   john --wordlist=wordlist.txt evidence.hash
   john --show evidence.hash
   # or
   hashcat -m 17200 evidence.hash wordlist.txt
   ```

## 2. Result

```
[08/15] trying 'swipe123' ... SUCCESS
[+] Password recovered: 'swipe123'
[+] Attempts needed: 8
[+] Time elapsed: 0.0090 seconds
```

The password `swipe123` was recovered on the 8th candidate out of a
15-word custom list (built from scenario-relevant terms: the operation
name, local references, and common weak-password patterns), confirming
ZipCrypto's vulnerability to even a very small, targeted wordlist
attack — real dictionary attacks on ZipCrypto routinely succeed in
seconds to minutes because the cipher has known plaintext-attack
weaknesses (Biham–Kocher) independent of password strength, and because
suspects frequently reuse weak, guessable passwords (see §4).

Full attack log: `cryptography/cracking_attempt_log.txt`.

## 3. Ethical Implications: Brute-Forcing vs. Lawful Decryption Requests

| Aspect | Brute-force/Dictionary Cracking | Lawful Decryption Request (e.g., Section 69 IT Act order, or compelled disclosure) |
|---|---|---|
| **Legal basis** | Performed under existing search/seizure authority once the device is lawfully in custody; no additional compulsion of the suspect | Requires separate legal process compelling the suspect (or a service provider) to decrypt/disclose |
| **Self-incrimination concerns** | None — investigator does the work, not the suspect | May raise Article 20(3) (protection against self-incrimination) concerns if it compels the suspect to reveal a password, versus biometric unlocking which courts have treated differently |
| **Speed/certainty** | Fast only if the password is weak/guessable or a known-plaintext weakness exists (as here); strong, random passwords/passphrases can make it computationally infeasible | Certain (the suspect or provider discloses the key), but can be slow, contested, or refused, and may fail if the suspect has forgotten/destroyed credentials |
| **Evidentiary integrity** | Must be done on a copy, logged, and the method disclosed in court (defense can challenge the tool/method) | Needs its own documentation (order served, compliance recorded) and chain of custody for the key itself |
| **Proportionality** | Justifiable for a case of this severity (organized financial fraud affecting many victims); less justifiable for minor offences given cost/intrusiveness of forensic compute resources | Preferred where available, as it avoids any dispute over whether cracking altered or merely revealed the data |

**Recommendation applied in this exercise:** attempt a narrow,
case-informed dictionary attack first (fast, non-intrusive, and
successful here); if unsuccessful, escalate to a formal application
for a decryption/disclosure order rather than unbounded brute force,
which can be disproportionate and raise legal-admissibility questions
about the effort expended versus the offence's severity.

## 4. Reflection on Password Strength in Criminal Scenarios

- **Reuse of operationally-themed passwords:** `swipe123` reuses the
  operation's own theme (skimming = "swipe") with a trivial numeric
  suffix — a very common pattern among non-technical offenders who
  prioritize memorability over security, and a useful heuristic for
  investigators building a *targeted* wordlist (mixing the case's own
  vocabulary with common weak-password patterns, rather than relying on
  generic lists alone).
- **Low entropy despite "looking" non-trivial:** 9 characters mixing
  letters and digits can feel reasonably strong to a lay user, but
  without true randomness (no symbols, dictionary word + short digit
  suffix) it falls within seconds of a small, well-chosen wordlist —
  illustrating why password strength meters based purely on
  length/character-class checks are a poor proxy for real resistance to
  attack.
- **Implication for SOPs:** forensic teams should maintain
  **case-contextual wordlists** (operation codenames, suspect names,
  known associates, vehicle numbers, local place names) in addition to
  generic breach-derived dictionaries (e.g., RockYou-style lists),
  since offender-chosen passwords are frequently drawn from their own
  immediate context rather than being random.
