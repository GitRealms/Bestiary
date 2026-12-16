import { readFile, mkdir, writeFile, readdir } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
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
    if (
      typeof beast.portraitId !== "string" ||
      !/^[a-z0-9-]+$/.test(beast.portraitId)
    )
      throw new Error("Invalid portrait ID");
    const image = await readFile(
      resolve(root, "portraits", `${beast.portraitId}.webp`),
    );
    if (
      image.subarray(0, 4).toString() !== "RIFF" ||
      image.subarray(8, 12).toString() !== "WEBP"
    )
      throw new Error(`Not a WebP: ${beast.portraitId}`);
    beast.portrait = `data:image/webp;base64,${image.toString("base64")}`;
    delete beast.portraitId;
  }
  pack.collection = collection;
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
}
