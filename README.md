# GitRealms Bestiary

Creature reference data, original portraits and portable offline packs for [GitRealms](https://github.com/GitRealms/Git-Realms). [Italian instructions](README.it.md).

## Collections

Each collection has its own folder, version, coverage and sources. Portraits have edition-independent identities and can be reused by multiple collections.

| Folder                                            | Contents                                                                           | Status  |
| ------------------------------------------------- | ---------------------------------------------------------------------------------- | ------- |
| [DND-2014-Starter.json](packages/DND-2014-Starter.json) | Standalone import pack: 30 SRD 5.1 + 2 homebrew creatures, with stats, CR and portraits | Ready |
| [SRD-2024](collections/SRD-2024/)                 | Planned SRD 5.2.1 collection; coverage currently zero                              | Planned |

The 2014 starter is **not the full SRD or the 2024 catalog**. Pixie and Bullywug have explicitly marked original homebrew statistics and estimated CR. Stat-block text is in English; names are provided in Italian and English.

![Starter creature portraits](portraits/preview.jpg)

## Use in GitRealms

1. Download [DND-2014-Starter.json](packages/DND-2014-Starter.json) with GitHub’s **Download raw file** button.
2. In GitRealms, choose **Bestiary → Load → Import bestiary JSON**.
3. Use **+ → Creature** to choose a loaded creature or create a custom creature only on the map.

**Import the file from `packages/`, not `collection.json`.** Collection metadata is not an importable bestiary. The Starter source folder has been removed; its complete portable pack remains available.

The pack embeds its portraits. After importing, play works offline; Git, Node.js and a GitHub account are not required. **Bestiary → Manage bestiary** edits your browser’s personal copy. Export it for backup. Importing updates matching library IDs; it never replaces already placed campaign creatures.

## Repository structure

```text
collections/
  SRD-2024/
    collection.json
    README.md
portraits/
  manifest.json
  *.webp
packages/
  DND-2014-Starter.json
tools/
  build-pack.ts
licenses/
```

A ready collection requires `collection.json` and `creatures.json`. Planned collections are skipped by the builder and have explicit zero coverage. Creature IDs stay stable and distinct between editions. A creature references shared art via `portraitId`; the builder embeds the matching image in the exported JSON. Do not copy private campaign information into this repository.

## Validate and build

With Node.js 24 or newer:

```sh
npm run check
```

No dependencies or API keys are needed. The command validates the retained Starter pack and art, then creates one importable JSON for each ready source collection. The standalone Starter pack is preserved without regeneration. GitHub Actions performs the same checks and provides downloadable pack artifacts.

## Licenses

SRD-derived data is CC BY 4.0 with required attribution; original GitRealms homebrew, tools and generated portraits are MIT. See [LICENSE.md](LICENSE.md) for the exact separation and source links. These are original generated illustrations, not official D&D artwork.
