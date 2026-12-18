# GitRealms D&D Database

Download [DND-Database.json](packages/DND-Database.json) and import it from **Database → Load**. It contains 409 creatures, 520 items and 658 spell and cantrip cards (2014 and 2024 variants) in Italian and English. Source and edition remain on each card.

In GitRealms use **Database → Load → Download complete database**. The first download requires a connection. After import the three catalogs work offline. To use a local copy, choose **Import database JSON** and select the same complete file.

[Istruzioni in italiano](README.it.md).

## Build the combined database

With Node.js 24 or later, from the repository root:

```sh
npm run check
node tools/export-database.mjs > packages/DND-Database.json
```

The resulting file contains creatures, items and spells. Creature and item packages embed the artwork available for each entry. Downloaded JSON works offline after import.

The `collections/` directory holds creature sources and coverage. The `packages/` directory holds portable catalogs. Shared images and their prompts live in `portraits/`. Item images are indexed by item ID in `portraits/manifest.json`; visually identical variants can share an image. See the [SRD 2024 collection](collections/SRD-2024/) for source regeneration.

## Sources and licenses

SRD data is CC BY 4.0. Original GitRealms homebrew, tools and generated portraits are MIT. See [LICENSE.md](LICENSE.md) for attribution and scope.
