# GitRealms D&D Database

Download [DND-Database.json](packages/DND-Database.json) and import it from **Database → Load**. It contains 409 creatures, 520 items and 658 spell and cantrip cards (2014 and 2024 variants) in Italian and English. Source and edition remain on each card.

**409 creature profiles and 520 priced item entries** for [GitRealms](https://github.com/GitRealms/Git-Realms). Download a catalog on its own or build a single offline JSON. [Istruzioni in italiano](README.it.md).

## Download

Open a JSON file and choose **Download raw file** on GitHub.

| Catalog | Coverage |
| --- | --- |
| [SRD 2024 creatures](packages/SRD-2024.json) | 330 creatures from SRD 5.2.1, with bilingual names and descriptions, English stat blocks and original portraits. |
| [D&D Iconic](packages/DND-Iconic.json) | 44 profiles, including Beholder, Mind Flayer, Drow and Modrons. The classic entries include official references and are labeled as quick-play homebrew or public-rules summaries. See [the collection index](collections/DND-Iconic/README.md) for individual sources and portrait coverage. |
| [D&D 2014 starter](packages/DND-2014-Starter.json) | 35 illustrated profiles, including 33 SRD 5.1 creatures and two original homebrew profiles. |
| [SRD 2024 item catalog](packages/SRD-2024-Items.json) | 204 equipment entries, 274 other magic items, 32 potions and 10 spell scrolls. Prices use GP, SP or CP. |

## Import into GitRealms

1. In GitRealms 0.4.0 or later, open **Database → Load → Import database JSON** and choose a downloaded package or the combined file.
2. Open **Database → Creatures** to filter by collection and challenge rating, or use **+ → Creature** to place a model on the map.
3. Open **Database → Item catalog** to browse equipment and the nine magic item types. Prices derived from rarity are identified in `pricing`. When a magic weapon or armor calls for a base item, add its price to the listed magic value.

Imports update matching template IDs. Each creature already placed in a campaign keeps its own HP, portrait and notes.

## Build the combined database

With Node.js 24 or later, from the repository root:

```sh
npm run check
node tools/export-database.mjs > DND-Database.json
```

Import the resulting file to load all creature collections and the item catalog together. Creature and item packages embed the artwork available for each entry. Downloaded JSON works offline after import.

The `collections/` directory holds creature sources and coverage. The `packages/` directory holds portable catalogs. Shared images and their prompts live in `portraits/`. Item images are indexed by item ID in `portraits/manifest.json`; visually identical variants can share an image. See the [SRD 2024 collection](collections/SRD-2024/) for source regeneration.

## Sources and licenses

SRD data is CC BY 4.0. Original GitRealms homebrew, tools and generated portraits are MIT. See [LICENSE.md](LICENSE.md) for attribution and scope.
