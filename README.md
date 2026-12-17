# GitRealms D&D Database

Creatures, original portraits, item prices and portable offline packs for [GitRealms](https://github.com/GitRealms/Git-Realms). [Italian instructions](README.it.md).

## Collections

Each collection has its own folder, version, coverage and sources. Portraits have edition-independent identities and can be reused by multiple collections.

| Folder                                            | Contents                                                                           | Status  |
| ------------------------------------------------- | ---------------------------------------------------------------------------------- | ------- |
| [DND-2014-Starter.json](packages/DND-2014-Starter.json) | Standalone import pack: 33 SRD 5.1 + 2 homebrew creatures, with bilingual Italian and English names and descriptions, English stat blocks, CR and portraits | Ready |
| [SRD-2024.json](packages/SRD-2024.json) | All 330 SRD 5.2.1 creatures, bilingual names and descriptions, English stat blocks and original portraits | Ready |
| [DND-Iconic.json](packages/DND-Iconic.json) | Classic D&D creatures with source links and quick-play profiles, plus original GitRealms homebrew | Ready |

The 2014 starter is **not the full SRD or the 2024 catalog**. Pixie and Bullywug have explicitly marked original homebrew statistics and estimated CR. Stat-block text is in English; names are provided in Italian and English.

![Selection of starter creature portraits](portraits/preview.jpg)

## Use in GitRealms

1. Download a collection from the table with GitHub’s **Download raw file** button.
2. In GitRealms, choose **Database → Load → Import database JSON**.
3. Use **+ → Creature** to choose a loaded creature or create a custom creature only on the map.

**Import the file from `packages/`, not `collection.json`.** Collection metadata is not an importable bestiary. The Starter source folder has been removed; its complete portable pack remains available.

The pack embeds its portraits. After importing, play works offline; Git, Node.js and a GitHub account are not required. **Database → Creatures** edits your browser’s personal copy. Export it for backup. Importing updates matching library IDs; it never replaces already placed campaign creatures.

## 2024 item catalog

[SRD-2024-Items.json](packages/SRD-2024-Items.json) contains the SRD 5.2.1 equipment, magic items, potions and spell scrolls, with prices in GP, SP or CP. The `pricing` field identifies listed and calculated values. Add the base weapon or armor cost where its type varies.

For a single file containing all creature collections and the item catalog, run `npm run build` followed by `node tools/export-database.mjs > DND-Database.json`. In GitRealms choose **Database → Load → Import database JSON**. The item catalog groups mundane equipment separately from the nine magic item types in the 2024 Basic Rules. The creature list can be filtered by challenge rating.

## Repository structure

```text
collections/
  DND-Iconic/
    collection.json
    creatures.json
    README.md
  SRD-2024/
    collection.json
    creatures.json
    README.md
portraits/
  manifest.json
  *.webp
packages/
  DND-2014-Starter.json
  DND-Iconic.json
  SRD-2024.json
tools/
  build-pack.ts
  import-srd-2024.py
licenses/
```

A ready collection requires `collection.json` and `creatures.json`. Planned collections are skipped by the builder and have explicit zero coverage. Creature IDs stay stable and distinct between editions. A creature can reference shared art via `portraitId`. The builder embeds the matching image in the exported JSON when art is available. Do not copy private campaign information into this repository.

## Validate and build

With Node.js 24 or newer:

```sh
npm run check
```

No dependencies or API keys are needed. The command validates the retained Starter pack and art, then creates one importable JSON for each ready source collection. The standalone Starter pack is preserved without regeneration. GitHub Actions performs the same checks and provides downloadable pack artifacts. See the [2024 collection](collections/SRD-2024/) for instructions on rebuilding the source data.

## Licenses

SRD-derived data is CC BY 4.0 with required attribution; original GitRealms homebrew, tools and generated portraits are MIT. See [LICENSE.md](LICENSE.md) for the exact separation and source links. These are original generated illustrations, not official D&D artwork.
