#!/usr/bin/env python3
"""
generate_evidence.py
---------------------
Generates SIMULATED / DUMMY digital evidence for the "Operation Phantom
Swipe" training exercise (Unit 1 - Foundations of Digital Forensics).

IMPORTANT: Every card number, name, phone number, IP address, email and
GPS coordinate produced here is synthetic and generated only for this
coursework. Card numbers use the official ISO/IEC 7812 TEST ranges
(e.g. 4111 1111 1111 1111) so that nothing resembling a real, working
card number is ever created.

Run:
    python3 generate_evidence.py
"""
import os
import json
import random
from datetime import datetime, timedelta

random.seed(42)  # reproducible "forensic image" for grading

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKIMMER_DIR = os.path.join(BASE, "evidence", "skimmer_device")
PHONE_DIR = os.path.join(BASE, "evidence", "phone_device")

TEST_CARD_NUMBERS = [
    "4111111111111111",  # Visa test number
    "5500000000000004",  # Mastercard test number
    "340000000000009",   # Amex test number
    "6011000000000004",  # Discover test number
    "3530111333300000",  # JCB test number
]

NAMES = ["R. SHARMA", "A. KHAN", "P. VERMA", "S. NAIR", "J. SINGH"]


def ts(days_ago, hour, minute):
    return (datetime(2026, 11, 10) - timedelta(days=days_ago)).replace(
        hour=hour, minute=minute, second=0
    ).strftime("%Y-%m-%d %H:%M:%S")


# ---------------------------------------------------------------------
# DEVICE 1: ATM SKIMMER (USB mass-storage dump)
# ---------------------------------------------------------------------
def build_skimmer_device():
    # 1. Raw "magnetic stripe" track dump captured by the skimmer head
    track_dump_lines = []
    for i, card in enumerate(TEST_CARD_NUMBERS * 2):
        name = random.choice(NAMES)
        exp = "29%02d" % random.randint(1, 12)
        track1 = f"%B{card}^{name}^{exp}101000000000000?"
        track2 = f";{card}={exp}101000000000000?"
        track_dump_lines.append(
            f"[CAPTURE {i+1:03d}] {ts(20, 9, 15+i)} "
            f"TRACK1={track1} TRACK2={track2}"
        )
    with open(os.path.join(SKIMMER_DIR, "track_dump.log"), "w") as f:
        f.write("\n".join(track_dump_lines) + "\n")

    # 2. Skimmer firmware / device config (identifies hardware + exfil method)
    config = {
        "device_model": "MSR-X9-Clone (generic Bluetooth overlay skimmer)",
        "firmware_version": "1.4.2-mod",
        "capture_mode": "track1+track2",
        "storage": "onboard 8MB flash, Bluetooth BLE exfiltration",
        "bluetooth_mac": "DE:AD:BE:EF:13:37",
        "last_sync_timestamp": ts(18, 23, 41),
        "paired_device_label": "PHN-01 (seized phone, see phone_device/)",
        "capture_count": len(track_dump_lines),
    }
    with open(os.path.join(SKIMMER_DIR, "device_config.json"), "w") as f:
        json.dump(config, f, indent=2)

    # 3. Hex dump excerpt of onboard flash (for "string search" exercise)
    hexdump = (
        "00000000  4d 53 52 2d 58 39 2d 43  4c 4f 4e 45 00 00 00 00  "
        "|MSR-X9-CLONE....|\n"
        "00000010  25 42 34 31 31 31 31 31  31 31 31 31 31 31 31 31  "
        "|%B41111111111111|\n"
        "00000020  31 5e 52 2e 53 48 41 52  4d 41 5e 32 39 31 32 31  "
        "|1^R.SHARMA^29121|\n"
        "00000030  30 31 30 30 30 30 30 30  30 30 30 30 30 30 30 3f  "
        "|01000000000000?|\n"
        "00000040  44 45 3a 41 44 3a 42 45  3a 45 46 3a 31 33 3a 33  "
        "|DE:AD:BE:EF:13:3|\n"
        "00000050  37 00 00 00 00 00 00 00  00 00 00 00 00 00 00 00  "
        "|7...............|\n"
    )
    with open(os.path.join(SKIMMER_DIR, "flash_hexdump_excerpt.txt"), "w") as f:
        f.write(hexdump)

    print("[+] Skimmer device artefacts generated.")


# ---------------------------------------------------------------------
# DEVICE 2: SUSPECT'S SMARTPHONE (fraudulent companion app + comms)
# ---------------------------------------------------------------------
def build_phone_device():
    # 1. SMS / chat log between suspects (communication log artefact)
    messages = [
        (ts(19, 21, 5), "+91-9XXXXXXX12", "+91-9XXXXXXX45",
         "Skimmer synced, 10 new dumps ready for encoding."),
        (ts(19, 21, 7), "+91-9XXXXXXX45", "+91-9XXXXXXX12",
         "Good. Send batch to the usual drop, I'll encode onto blanks tonight."),
        (ts(17, 10, 30), "+91-9XXXXXXX45", "+91-9XXXXXXX99",
         "Need 50 blank cards + MSR605 by Friday, same rate as last time."),
        (ts(15, 8, 2), "+91-9XXXXXXX12", "+91-9XXXXXXX45",
         "ATM at City Mall camera was repositioned, use the Sector-14 one instead."),
        (ts(12, 19, 44), "+91-9XXXXXXX45", "+91-9XXXXXXX12",
         "Card from batch 3 flagged/blocked already, slow down on reused BINs."),
        (ts(9, 22, 10), "+91-9XXXXXXX12", "+91-9XXXXXXX45",
         "Online order placed with cloned card 4111...1111, shipping to drop address B."),
    ]
    with open(os.path.join(PHONE_DIR, "sms_log.csv"), "w") as f:
        f.write("timestamp,from,to,message\n")
        for t, a, b, m in messages:
            f.write(f'"{t}","{a}","{b}","{m}"\n')

    # 2. Fraudulent/companion app metadata (sideloaded APK record)
    apps = [
        {
            "app_name": "CardSync Pro",
            "package": "com.fakefin.cardsyncpro",
            "install_source": "sideloaded (unknown sources enabled)",
            "install_date": ts(30, 14, 0),
            "permissions": ["BLUETOOTH", "INTERNET", "WRITE_EXTERNAL_STORAGE",
                             "ACCESS_FINE_LOCATION"],
            "notes": "Receives track-data dumps from paired skimmer over BLE; "
                     "uploads to remote C2 endpoint.",
        },
        {
            "app_name": "QuickCheckout",
            "package": "com.shadowpay.quickcheckout",
            "install_source": "sideloaded",
            "install_date": ts(28, 9, 30),
            "permissions": ["INTERNET", "READ_SMS"],
            "notes": "Used to place fraudulent online purchases with cloned "
                     "card data and intercept OTP SMS for 3-D Secure bypass.",
        },
    ]
    with open(os.path.join(PHONE_DIR, "installed_fraud_apps.json"), "w") as f:
        json.dump(apps, f, indent=2)

    # 3. GPS location log (geolocation artefact tying suspect to ATMs)
    gps_points = [
        (ts(20, 9, 10), 28.6139, 77.2090, "New Delhi - City Mall ATM"),
        (ts(17, 23, 55), 28.6448, 77.0892, "Sector-14 ATM, Gurugram"),
        (ts(15, 2, 20), 28.4595, 77.0266, "Gurugram residential drop address A"),
        (ts(9, 18, 40), 28.7041, 77.1025, "New Delhi drop address B"),
    ]
    with open(os.path.join(PHONE_DIR, "gps_location_log.csv"), "w") as f:
        f.write("timestamp,latitude,longitude,notes\n")
        for t, lat, lon, note in gps_points:
            f.write(f'"{t}",{lat},{lon},"{note}"\n')

    # 4. Email extraction (ordering a card-reader/encoder online)
    email_body = (
        "From: suspect.b45@fakemailbox.test\n"
        "To: supplier.hw@fakemailbox.test\n"
        f"Date: {ts(16, 11, 5)}\n"
        "Subject: Re: MSR605 encoder + blanks order\n\n"
        "Confirming order for 50x blank magstripe cards and 1x MSR605 "
        "encoder. Ship to drop address B. Payment via crypto as discussed.\n"
    )
    with open(os.path.join(PHONE_DIR, "extracted_email_001.eml"), "w") as f:
        f.write(email_body)

    print("[+] Phone device artefacts generated.")


if __name__ == "__main__":
    build_skimmer_device()
    build_phone_device()
    print("[+] Evidence generation complete.")
