"""Rebuild the GitRealms collection from the two official SRD 5.2.1 PDFs."""

import argparse
from collections import Counter
from dataclasses import dataclass
from hashlib import sha256
import json
from pathlib import Path
import re
import unicodedata

import pymupdf

ROOT = Path(__file__).resolve().parents[1]
SRD_URL = "https://www.dndbeyond.com/srd"
PDF_HASHES = {
    "en": "8974902d109d6e63672d7c490bde9ccf052410503d9cfa768237154fbc5e3d87",
    "it": "a7b88b0cd4f6424624cf5046c96755652985a27a2d405e30948e44b1f5e1f718",
}
MONSTER_SECTIONS = {"en": (258, "Monsters A–Z"), "it": (294, "Mostri A–Z")}
EXPECTED_COUNT = 330
ABILITY_NAMES = {
    "en": ("Str", "Dex", "Con", "Int", "Wis", "Cha"),
    "it": ("For", "Des", "Cos", "Int", "Sag", "Car"),
}
LABELS = {"en": ("AC", "HP", "CR"), "it": ("CA", "PF", "GS")}
ATTRIBUTION = (
    "This work includes material from the System Reference Document 5.2.1 (“SRD 5.2.1”) "
    f"by Wizards of the Coast LLC, available at {SRD_URL}. "
    "The SRD 5.2.1 is licensed under the Creative Commons Attribution 4.0 International License, "
    "available at https://creativecommons.org/licenses/by/4.0/legalcode."
)
PORTRAIT_ALIASES = {
    "Bugbear Warrior": "bugbear",
    "Gnoll Warrior": "gnoll",
    "Goblin Warrior": "goblin",
    "Hobgoblin Warrior": "hobgoblin",
    "Kobold Warrior": "kobold",
}


@dataclass
class Line:
    text: str
    font: str
    size: float


@dataclass
class Creature:
    name: str
    description: str
    ac: int
    hp: int
    cr: str
    scores: tuple[int, ...]
    rows: list[tuple[str, str]]

    @property
    def signature(self):
        return (self.ac, self.hp, self.cr, self.scores)


def join_spans(spans):
    """Keep adjacent font runs together, but separate cells in the stat table."""
    result = ""
    end = 0
    for span in spans:
        if result and span["bbox"][0] - end > 2 and not result[-1].isspace():
            result += " "
        result += span["text"]
        end = span["bbox"][2]
    return re.sub(r"[\t \u00a0\u202f]+", " ", result).strip()


def reading_order(page):
    columns = [[], []]
    for block in page.get_text("dict")["blocks"]:
        for row in block.get("lines", []):
            spans = [span for span in row["spans"] if span["text"].strip()]
            if spans and row["bbox"][1] < 735:  # Skip the running footer.
                x = spans[0]["bbox"][0]
                y = spans[0]["origin"][1]
                columns[x >= 300].append((y, x, spans))

    for column in columns:
        lines = []
        for y, _, spans in sorted(column, key=lambda row: row[:2]):
            if lines and abs(lines[-1][0] - y) < 1:
                lines[-1][1].extend(spans)
            else:
                lines.append((y, list(spans)))

        for _, spans in lines:
            spans.sort(key=lambda span: span["bbox"][0])
            first = spans[0]
            yield Line(join_spans(spans), first["font"], first["size"])


def read_blocks(pdf, start):
    name = None
    body = []
    for index in range(start - 1, len(pdf)):
        for line in reading_order(pdf[index]):
            if line.font == "GillSans-SemiBold" and line.size >= 14:
                if name is not None:
                    yield name, body
                # A higher-level heading ends the previous block.
                name = line.text if line.size < 16 else None
                body = []
            elif name is not None:
                body.append(line)
    if name is not None:
        yield name, body


def parse_creature(name, body, language):
    ac_label, hp_label, cr_label = LABELS[language]
    labels = ABILITY_NAMES[language]
    fields = {}
    abilities = {}
    rows = []
    description = []
    for line in body:
        value = line.text.replace("−", "-").replace("–", "-")
        for label in (ac_label, hp_label, cr_label):
            if label in fields:
                continue
            if match := re.match(rf"^{label}\s*(\d+(?:/\d+)?)\b", value):
                fields[label] = match[1]

        if not fields and line.font == "Optima-Italic":
            description.append(line.text)
            continue
        if line.size == 6 and line.text.startswith("MOD"):
            continue
        if line.font.startswith("GillSans-SemiBold-SC700"):
            for ability, score, mod, save in re.findall(
                r"([A-Za-z]+)\s*(\d+)\s+([-+]\d+)\s+([-+]?\d+)", value
            ):
                abilities[ability] = (int(score), mod, save)
            if set(abilities) == set(labels):
                rows.append(("new", " · ".join(
                    f"{ability.upper()} {abilities[ability][0]} "
                    f"({abilities[ability][1]}; save {abilities[ability][2]})"
                    for ability in labels
                )))
            continue
        if line.font == "GillSans" and 11.5 < line.size < 12.5:
            kind = "header"
        elif line.font.startswith("Optima-Bold"):
            kind = "new"
        else:
            kind = "continue"
        rows.append((kind, line.text))

    if set(fields) != {ac_label, hp_label, cr_label} or set(abilities) != set(labels) or not description:
        raise ValueError(f"{language}: incomplete stats for {name}")

    return Creature(
        name, " ".join(description), int(fields[ac_label]), int(fields[hp_label]), fields[cr_label],
        tuple(abilities[label][0] for label in labels), rows,
    )


def read_creatures(path, language):
    if sha256(path.read_bytes()).hexdigest() != PDF_HASHES[language]:
        raise ValueError(f"Unexpected {language} PDF checksum. Use the official SRD 5.2.1 download.")
    start, heading = MONSTER_SECTIONS[language]
    with pymupdf.open(path) as pdf:
        if heading not in pdf[start - 1].get_text():
            raise ValueError(f"Could not locate the {language} monster section")
        creatures = [
            parse_creature(name, body, language)
            for name, body in read_blocks(pdf, start)
        ]
        names = {creature.name for creature in creatures}
        if len(creatures) != EXPECTED_COUNT or len(names) != EXPECTED_COUNT:
            raise ValueError(f"{language}: expected {EXPECTED_COUNT} unique stat blocks")
        if language == "en":
            bookmarks = {name for level, name, page in pdf.get_toc() if level in (3, 4) and page >= start}
            bookmarks.add("Swarm of Crawling Claws")  # The bookmark inverts the printed name.
            if missing := names - bookmarks:
                raise ValueError(f"Stat blocks missing from the English PDF outline: {sorted(missing)}")
    return creatures


def category_for(description):
    types = (
        "aberration|beast|celestial|construct|dragon|elemental|fey|fiend|"
        "giant|humanoid|monstrosity|ooze|plant|undead"
    )
    if match := re.search(rf"\b({types})s?\b", description.split(",", 1)[0].lower()):
        return match[1]
    raise ValueError(f"Missing creature type in {description!r}")


def slug(name):
    name = unicodedata.normalize("NFKD", name).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")


def render_notes(rows, compounds):
    paragraphs = []
    for kind, text in rows:
        if kind == "header":
            paragraphs.extend(("", text))
        elif kind == "new" or not paragraphs:
            paragraphs.append(text)
        elif paragraphs[-1].endswith("\u00ad"):
            paragraphs[-1] = paragraphs[-1][:-1] + text
        elif split := re.search(r"([\w]+)-$", paragraphs[-1]):
            next_word = re.match(r"\w+", text)
            compound = f"{split[1]}-{next_word[0]}".lower() if next_word else ""
            if next_word and (split[1][-1].isdigit() or compound in compounds):
                paragraphs[-1] += text
            else:
                paragraphs[-1] = paragraphs[-1][:-1] + text
        else:
            paragraphs[-1] += " " + text
    return "\n".join(paragraphs).replace("\u00ad", "")


def write_json(path, value):
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def build_collection(english_pdf, italian_pdf, destination):
    english = read_creatures(english_pdf, "en")
    italian = read_creatures(italian_pdf, "it")
    signatures = Counter(creature.signature for creature in english)
    if signatures != Counter(creature.signature for creature in italian) or max(signatures.values()) != 1:
        raise ValueError("The English and Italian stat blocks require manual matching")
    italian_by_signature = {creature.signature: creature for creature in italian}

    manifest = json.loads((ROOT / "portraits/manifest.json").read_text(encoding="utf-8"))
    portrait_ids = {portrait["id"] for portrait in manifest["portraits"]}
    compounds = {
        word for creature in english for _, line in creature.rows
        for word in re.findall(r"\b[\w]+-[\w]+\b", line.lower())
    }

    entries = []
    for creature in english:
        translation = italian_by_signature[creature.signature]
        identifier = slug(creature.name)
        entry = {
            "id": f"srd521-{identifier}",
            "name": translation.name,
            "englishName": creature.name,
            "category": category_for(creature.description),
            "cr": creature.cr,
            "ac": creature.ac,
            "hp": creature.hp,
            "description": creature.description,
            "descriptionIt": translation.description,
            "notes": render_notes(creature.rows, compounds),
            "source": "SRD 5.2.1 · CC BY 4.0",
            "incomplete": False,
        }
        portrait = PORTRAIT_ALIASES.get(creature.name, identifier)
        if portrait in portrait_ids:
            entry["portraitId"] = portrait
        entries.append(entry)

    if len({entry["id"] for entry in entries}) != EXPECTED_COUNT:
        raise ValueError("Creature ID collision")
    write_json(destination, {
        "format": "gitrealms-bestiary",
        "version": 1,
        "name": "GitRealms · D&D 2024 · SRD 5.2.1",
        "attribution": ATTRIBUTION,
        "entries": entries,
    })
    print(f"{len(entries)} bilingual stat blocks, {sum('portraitId' in entry for entry in entries)} portraits")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("english_pdf", type=Path)
    parser.add_argument("italian_pdf", type=Path)
    parser.add_argument(
        "--output", type=Path, default=ROOT / "collections/SRD-2024/creatures.json",
    )
    args = parser.parse_args()
    build_collection(args.english_pdf, args.italian_pdf, args.output)


if __name__ == "__main__":
    main()
