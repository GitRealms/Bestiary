# D&D 2024 · SRD 5.2.1

The [portable package](../../packages/SRD-2024.json) contains all 330 stat blocks in the official Monsters A–Z and Animals sections. Names and short descriptions come from the official Italian and English PDFs. Stat-block text is in English. Original portraits are added progressively, starting with the Aboleth and existing compatible artwork.

In GitRealms, choose **Bestiary → Load → Import bestiary JSON** and select `SRD-2024.json`. Use the collection filter to find the 2024 versions. Creature IDs begin with `srd521-` and are distinct from the 2014 starter IDs. Creatures without a portrait show a **No image** placeholder and are available to place on the map.

## Regenerating the collection

Download the official [English PDF](https://media.dndbeyond.com/compendium-images/srd/5.2/SRD_CC_v5.2.1.pdf) and [Italian PDF](https://media.dndbeyond.com/compendium-images/srd/5.2/IT_SRD_CC_v5.2.1.pdf). From the repository root, use Python 3.10+ with PyMuPDF and Node.js 24+.

```sh
python3 tools/import-srd-2024.py SRD_CC_v5.2.1.pdf IT_SRD_CC_v5.2.1.pdf
npm run build
npm test
```

The importer verifies both PDF checksums, extracts the stat blocks in reading order and matches the languages using AC, HP, CR and the six ability scores. The English PDF supplies the mechanics and the Italian PDF supplies the localized name and short description. The portrait manifest links artwork by its stable ID. For new illustrations, add the WebP and its prompt to the manifest, regenerate the collection and update the illustrated count in [collection.json](collection.json).

The English and Italian PDFs both print the Young White Dragon’s Intelligence saving throw as `2` without a sign. The package preserves that value as printed.

[Attribution and sources](../../licenses/SRD-5.2.1.md).
