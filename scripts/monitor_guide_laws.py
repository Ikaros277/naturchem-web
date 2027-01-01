"""Compare e-Sbírka editions with a manually maintained baseline. No site writes."""
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError
import gzip
import json
import re
import sys

BASE = Path(__file__).with_name("guide_laws.json")
SOURCE = "https://opendata.eselpoint.cz/datove-sady-esbirka/001PravniAktZneni.json.gz"


def headers(stream):
    # Each top-level edition starts on its own unindented line. Only keep
    # the metadata prefix, never the many MB of fragment references.
    keep = b""
    while chunk := stream.read(1024 * 1024):
        rows = (keep + chunk).split(b"\n{\n")
        keep = rows.pop()[:4096]
        for row in rows:
            yield row[:4096]
    yield keep


def editions(stream, laws, today):
    found = {key: [] for key in laws}
    for head in headers(stream):
        if b'eli/cz/sb/' not in head[:180] or b'/0000-00-00"' in head[:180]:
            continue  # exclude original publication alongside consolidated text
        s = head.decode("utf8", "ignore")

        def field(key):
            match = re.search('"' + key + r'"\s*:\s*("[^"]*"|\d+|true|false|null)', s)
            if not match:
                raise ValueError(f"Missing field {key}")
            return json.loads(match[1])

        law = field("akt-citace").split()[0]
        if law not in found or field("znění-nikdy-nebyl-účinný"):
            continue
        start = field("znění-datum-účinnosti-od")
        end = field("znění-datum-účinnosti-do")
        if not start or (end and end < today):
            continue
        found[law].append(dict(start=start, end=end, document=field("znění-dokument-id"),
                               changed=field("znění-datum-čas-poslední-změny"),
                               repealed=field("znění-je-zrušen"), active=start <= today))
    return {law: sorted(rows, key=lambda x: x["start"]) for law, rows in found.items()}


def check(expected, actual):
    errors = []
    for law, rows in actual.items():
        current = [r for r in rows if r["active"] and not r["repealed"]]
        if len(current) != 1 or expected[law] != rows:
            errors.append(law)
            print(f"Review required for {law} Sb. Expected {expected[law]}, got {rows}")
        else:
            print(f"{law} Sb. OK from {current[0]['start']}")
    if errors:
        raise SystemExit("Prověřte změny nebo chybějící údaje e-Sbírky: " + ", ".join(errors))


if __name__ == "__main__":
    baseline = json.loads(BASE.read_text(encoding="utf8"))
    try:
        zone = ZoneInfo("Europe/Prague")
    except ZoneInfoNotFoundError:  # Local Windows installations without tzdata
        zone = None
    today = datetime.now(zone).date().isoformat()
    print(today, SOURCE)
    with gzip.open(sys.argv[1]) as stream:
        check(baseline, editions(stream, baseline, today))
