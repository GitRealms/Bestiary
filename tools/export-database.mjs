import { readFile, writeFile } from "node:fs/promises";
import { deities } from "./deities.mjs";

const readPackage = async (id) =>
  JSON.parse(await readFile(new URL(`../packages/${id}.json`, import.meta.url), "utf8"));

const name = "GitRealms · D&D";
const [items, ...collections] = await Promise.all(
  ["SRD-2024-Items", "SRD-2024", "DND-Iconic", "DND-2014-Starter"].map(readPackage),
);
const collection = { id: "DND", name: "D&D" };
const entries = collections.flatMap((pack) =>
  pack.entries.map((entry) => ({
    ...entry,
    originCollection: entry.collection ?? pack.collection,
    collection,
  })),
);

if (new Set(entries.map(({ id }) => id)).size !== entries.length) {
  throw new Error("Duplicate creature IDs in database");
}

const bestiary = {
  format: "gitrealms-bestiary",
  version: 1,
  name,
  collection,
  attribution: [...new Set(collections.map((pack) => pack.attribution))].join("\n\n"),
  entries,
};
const spellSources = [
  ["5.1", "51", "it"],
  ["5.1", "51", "en"],
  ["5.2.1", "52", "it"],
  ["5.2.1", "52", "en"],
];
const spellEntries = (await Promise.all(spellSources.map(async ([edition, suffix, language]) => {
  const file = new URL(`../collections/Spells/spells-srd${suffix}-${language}.json`, import.meta.url);
  const rows = JSON.parse(await readFile(file, "utf8"));
  return rows.map((spell, index) => ({ ...spell, id: `${edition}-${language}-${index + 1}`, edition, language }));
}))).flat();
const spells = { format: "gitrealms-spells", version: 1, name, entries: spellEntries };

const database = {
  format: "gitrealms-database",
  version: 1,
  bestiary,
  items,
  spells,
  deities,
};
await writeFile(new URL("../packages/DND-Database.json", import.meta.url), JSON.stringify(database) + "\n");
process.stdout.write(JSON.stringify(database) + "\n");
