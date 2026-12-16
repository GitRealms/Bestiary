import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { buildPack, root } from "../tools/build-pack.ts";

test("starter is a portable import with 32 usable entries and distinct source classifications", async () => {
  const pack = JSON.parse(
    await readFile(resolve(root, "packages/DND-2014-Starter.json"), "utf8"),
  );
  assert.equal(pack.entries.length, 32);
  assert.equal(new Set(pack.entries.map((b: { id: string }) => b.id)).size, 32);
  assert.equal(
    pack.entries.filter(
      (b: { source: string }) => b.source === "SRD 5.1 · CC BY 4.0",
    ).length,
    30,
  );
  assert.equal(
    pack.entries.filter((b: { source: string }) =>
      b.source.startsWith("Homebrew"),
    ).length,
    2,
  );
  for (const beast of pack.entries) {
    assert.ok(beast.name && beast.cr && beast.ac >= 0 && beast.hp > 0);
    assert.equal(beast.incomplete, false);
    assert.match(beast.portrait, /^data:image\/webp;base64,/);
    assert.ok(!beast.portraitId);
  }
  assert.match(pack.attribution, /Creative Commons Attribution 4.0/);
});
test("every portrait has its own documented prompt and a reusable edition-independent identity", async () => {
  const manifest = JSON.parse(
    await readFile(resolve(root, "portraits/manifest.json"), "utf8"),
  );
  const ids = manifest.portraits.map((entry: { id: string }) => entry.id);
  assert.equal(ids.length, 32);
  assert.equal(new Set(ids).size, 32);
  for (const entry of manifest.portraits) {
    assert.ok(entry.subject.length > 50);
    assert.equal(entry.file, `portraits/${entry.id}.webp`);
  }
});

test("each collection has independent coverage; planned collections cannot masquerade as usable packs", async () => {
  const pack = JSON.parse(
    await readFile(resolve(root, "packages/DND-2014-Starter.json"), "utf8"),
  );
  assert.equal(pack.collection.id, "DND-2014-Starter");
  assert.equal(pack.collection.edition, "2014");
  await assert.rejects(() => buildPack("SRD-2024"), /not ready/);
  await assert.rejects(() => buildPack("../escape"), /Invalid collection ID/);
  const planned = JSON.parse(
    await readFile(
      resolve(root, "collections/SRD-2024/collection.json"),
      "utf8",
    ),
  );
  assert.equal(planned.coverage.total, 0);
  assert.equal(planned.status, "planned");
});
