import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { buildPack, root } from "../tools/build-pack.ts";

test("starter is a portable import with 35 usable entries and distinct source classifications", async () => {
  const pack = JSON.parse(
    await readFile(resolve(root, "packages/DND-2014-Starter.json"), "utf8"),
  );
  assert.equal(pack.entries.length, 35);
  assert.equal(new Set(pack.entries.map((b: { id: string }) => b.id)).size, 35);
  assert.equal(
    pack.entries.filter(
      (b: { source: string }) => b.source === "SRD 5.1 · CC BY 4.0",
    ).length,
    33,
  );
  assert.equal(
    pack.entries.filter((b: { source: string }) =>
      b.source.startsWith("Homebrew"),
    ).length,
    2,
  );
  for (const beast of pack.entries) {
    assert.ok(beast.name && beast.cr && beast.ac >= 0 && beast.hp > 0);
    assert.ok(beast.englishName && beast.description && beast.descriptionIt);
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
  assert.equal(new Set(ids).size, ids.length);
  for (const entry of manifest.portraits) {
    assert.ok(entry.subject.length > 50);
    assert.equal(entry.file, `portraits/${entry.id}.webp`);
    const data = await readFile(resolve(root, entry.file));
    assert.equal(data.subarray(8, 12).toString(), "WEBP");
  }
});

test("the 2024 package builds all official bilingual creatures and embeds distinct portraits", async () => {
  const starter = JSON.parse(
    await readFile(resolve(root, "packages/DND-2014-Starter.json"), "utf8"),
  );
  const pack = await buildPack("SRD-2024");
  assert.equal(starter.collection.id, "DND-2014-Starter");
  assert.equal(starter.collection.edition, "2014");
  assert.equal(pack.collection.id, "SRD-2024");
  assert.equal(pack.collection.edition, "2024");
  assert.equal(pack.entries.length, 330);
  assert.equal(pack.collection.coverage.total, 330);
  assert.equal(pack.collection.coverage.target, 330);
  assert.match(pack.attribution, /System Reference Document 5\.2\.1/);

  const entries = new Map<string, Record<string, unknown>>(
    pack.entries.map((entry: { id: string }) => [entry.id, entry]),
  );
  assert.equal(entries.size, 330);
  for (const [id, entry] of entries) {
    assert.match(id, /^srd521-[a-z0-9-]+$/);
    assert.ok(entry.name && entry.englishName && entry.description && entry.descriptionIt);
    assert.ok(Number.isInteger(entry.ac) && Number.isInteger(entry.hp) && Number(entry.hp) > 0);
    assert.match(String(entry.cr), /^(?:\d+|1\/[248])$/);
    assert.equal(entry.source, "SRD 5.2.1 · CC BY 4.0");
    assert.equal(entry.incomplete, false);
    assert.equal(entry.portraitId, undefined);
    if (entry.portrait !== undefined) assert.match(String(entry.portrait), /^data:image\/webp;base64,/);
  }
  const illustrated = pack.entries.filter((entry: { portrait?: string }) => entry.portrait);
  assert.equal(illustrated.length, pack.collection.coverage.illustrated);
  assert.equal(illustrated.length, pack.entries.length);
  assert.equal(
    new Set(illustrated.map((entry: { portrait: string }) => entry.portrait)).size,
    illustrated.length,
    "Each illustrated 2024 creature should have its own portrait",
  );

  const owlbear = entries.get("srd521-owlbear")!;
  const starterOwlbear = starter.entries.find((entry: { id: string }) => entry.id === "srd51-owlbear");
  assert.equal(owlbear.name, "Orsogufo");
  assert.equal(owlbear.portrait, starterOwlbear.portrait);
  assert.match(String(owlbear.notes), /Multiattack.*two Rend attacks/);
  assert.equal(entries.get("srd521-roper")!.name, "Fustigatore");
  assert.equal(entries.get("srd521-roper")!.hp, 93);

  await assert.rejects(() => buildPack("../escape"), /Invalid collection ID/);
  const published = JSON.parse(
    await readFile(resolve(root, "packages/SRD-2024.json"), "utf8"),
  );
  assert.deepEqual(published, pack);
});
