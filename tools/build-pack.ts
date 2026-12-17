import { readFile, mkdir, writeFile, readdir } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
async function embeddedPortrait(id: string, directory = "portraits") {
  if (!/^[a-z0-9-]+$/.test(id)) throw new Error("Invalid portrait ID");
  const image = await readFile(resolve(root, directory, `${id}.webp`));
  if (
    image.subarray(0, 4).toString() !== "RIFF" ||
    image.subarray(8, 12).toString() !== "WEBP"
  )
    throw new Error(`Not a WebP: ${id}`);
  return `data:image/webp;base64,${image.toString("base64")}`;
}

export async function buildPack(collectionId: string) {
  if (!/^[A-Za-z0-9_-]+$/.test(collectionId))
    throw new Error("Invalid collection ID");
  const collection = JSON.parse(
    await readFile(
      resolve(root, "collections", collectionId, "collection.json"),
      "utf8",
    ),
  );
  if (collection.id !== collectionId || collection.status !== "ready")
    throw new Error("Collection is not ready");
  const pack = JSON.parse(
    await readFile(
      resolve(root, "collections", collectionId, "creatures.json"),
      "utf8",
    ),
  );
  if (
    pack.format !== "gitrealms-bestiary" ||
    pack.version !== 1 ||
    !Array.isArray(pack.entries)
  )
    throw new Error("Unsupported pack format");
  const ids = new Set<string>();
  for (const beast of pack.entries) {
    if (!beast.id || ids.has(beast.id))
      throw new Error("Duplicate or missing creature ID");
    ids.add(beast.id);
    if (beast.portraitId === undefined) continue;
    if (typeof beast.portraitId !== "string") throw new Error("Invalid portrait ID");
    beast.portrait = await embeddedPortrait(beast.portraitId);
    delete beast.portraitId;
  }
  pack.collection = collection;
  return pack;
}
export async function buildItemPack() {
  const pack = JSON.parse(
    await readFile(resolve(root, "collections/SRD-2024/items.json"), "utf8"),
  );
  if (pack.format !== "gitrealms-items" || pack.version !== 1 || !Array.isArray(pack.entries))
    throw new Error("Unsupported item pack format");
  const manifest = JSON.parse(
    await readFile(resolve(root, "portraits/manifest.json"), "utf8"),
  );
  const items = new Map<string, { id: string; portrait?: string }>(
    pack.entries.map((entry: { id: string }) => [entry.id, entry]),
  );
  if (items.size !== pack.entries.length) throw new Error("Duplicate item ID");
  for (const art of manifest.itemPortraits ?? []) {
    const data = await embeddedPortrait(art.id, "portraits/items");
    for (const itemId of art.itemIds ?? [art.id]) {
      const item = items.get(itemId);
      if (!item || item.portrait) throw new Error(`Invalid or duplicate artwork for item: ${itemId}`);
      item.portrait = data;
    }
  }
  return pack;
}

if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const folders = await readdir(resolve(root, "collections"), {
    withFileTypes: true,
  });
  await mkdir(resolve(root, "packages"), { recursive: true });
  for (const folder of folders.filter((folder) => folder.isDirectory())) {
    const metadata = JSON.parse(
      await readFile(
        resolve(root, "collections", folder.name, "collection.json"),
        "utf8",
      ),
    );
    if (metadata.status !== "ready") continue;
    const pack = await buildPack(folder.name);
    await writeFile(
      resolve(root, "packages", `${folder.name}.json`),
      JSON.stringify(pack, null, 2) + "\n",
    );
    const illustrated = pack.entries.filter((entry: { portrait?: string }) => entry.portrait);
    console.log(
      `Built offline collection ${folder.name}: ${pack.entries.length} creatures, ${illustrated.length} embedded portraits`,
    );
  }
  const items = await buildItemPack();
  await writeFile(
    resolve(root, "packages", "SRD-2024-Items.json"),
    JSON.stringify(items, null, 2) + "\n",
  );
  const illustratedItems = items.entries.filter((item: { portrait?: string }) => item.portrait);
  console.log(`Built SRD 2024 item catalog: ${items.entries.length} items, ${illustratedItems.length} illustrated entries`);

}
