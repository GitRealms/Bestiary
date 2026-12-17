import { readFile } from "node:fs/promises";

const readPackage = async (id) =>
  JSON.parse(await readFile(new URL(`../packages/${id}.json`, import.meta.url), "utf8"));

const name = "GitRealms · D&D";
const [items, ...collections] = await Promise.all(
  ["SRD-2024-Items", "SRD-2024", "DND-Iconic", "DND-2014-Starter"].map(readPackage),
);
const entries = collections.flatMap((pack) =>
  pack.entries.map((entry) => ({
    ...entry,
    collection: entry.collection ?? pack.collection,
  })),
);

if (new Set(entries.map(({ id }) => id)).size !== entries.length) {
  throw new Error("Duplicate creature IDs in database");
}

const bestiary = {
  format: "gitrealms-bestiary",
  version: 1,
  name,
  attribution: [...new Set(collections.map((pack) => pack.attribution))].join("\n\n"),
  entries,
};
process.stdout.write(JSON.stringify({
  format: "gitrealms-database",
  version: 1,
  bestiary,
  items,
}) + "\n");
