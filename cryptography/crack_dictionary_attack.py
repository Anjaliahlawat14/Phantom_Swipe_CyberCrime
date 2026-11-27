#!/usr/bin/env python3
"""
crack_dictionary_attack.py
---------------------------
Sub-Problem 4: Cryptography Component.

This is a SELF-CONTAINED, pure-Python stand-in for a John the
Ripper / hashcat dictionary attack, written so the exercise can be run
and graded in any environment without requiring those binaries to be
installed. The attack logic is the same idea those tools use:

    1. Take a candidate wordlist.
    2. Try each candidate as the password for the encrypted container.
    3. Stop at the first candidate that successfully decrypts it.

Target: cryptography/password_protected_evidence.zip
        (standard ZipCrypto "traditional" encryption, exactly the kind
         `zip -P` produces, and exactly the kind hashcat mode 17200 /
         17220 and John's `zip2john` + `john` target in real casework.)

Equivalent real-world commands, for the report/screenshots:
    zip2john password_protected_evidence.zip > evidence.hash
    john --wordlist=wordlist.txt evidence.hash

    hashcat -m 17200 evidence.hash wordlist.txt
"""
import time
import zipfile

ZIP_PATH = "password_protected_evidence.zip"
WORDLIST_PATH = "wordlist.txt"
LOG_PATH = "cracking_attempt_log.txt"


def try_password(zf, password):
    try:
        zf.extractall(path="/tmp/cracked_output", pwd=password.encode())
        return True
    except (RuntimeError, zipfile.BadZipFile):
        return False


def main():
    with open(WORDLIST_PATH) as f:
        candidates = [line.strip() for line in f if line.strip()]

    log_lines = [
        "=== Dictionary Attack Log: password_protected_evidence.zip ===",
        f"Wordlist: {WORDLIST_PATH} ({len(candidates)} candidates)",
        "",
    ]

    start = time.time()
    found = None
    with zipfile.ZipFile(ZIP_PATH) as zf:
        for i, candidate in enumerate(candidates, 1):
            ok = try_password(zf, candidate)
            status = "SUCCESS" if ok else "fail"
            log_lines.append(f"[{i:02d}/{len(candidates)}] trying '{candidate}' ... {status}")
            if ok:
                found = candidate
                break
    elapsed = time.time() - start

    if found:
        log_lines.append("")
        log_lines.append(f"[+] Password recovered: '{found}'")
        log_lines.append(f"[+] Attempts needed: {candidates.index(found) + 1}")
        log_lines.append(f"[+] Time elapsed: {elapsed:.4f} seconds")
        log_lines.append("[+] Contents extracted to /tmp/cracked_output/")
    else:
        log_lines.append("[-] Password NOT found in wordlist. Escalate to brute-force"
                          " or lawful decryption request (see report, Sub-Problem 4).")

    report = "\n".join(log_lines)
    print(report)
    with open(LOG_PATH, "w") as f:
        f.write(report + "\n")


if __name__ == "__main__":
    main()
