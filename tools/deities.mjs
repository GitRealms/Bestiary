const rows = `
the-daghdha|The Daghdha|Celtic|CG|Nature, Trickery|Bubbling cauldron or shield
arawn|Arawn|Celtic|NE|Life, Death|Black star on gray background
belenus|Belenus|Celtic|NG|Light|Solar disk and standing stones
brigantia|Brigantia|Celtic|NG|Life|Footbridge
diancecht|Diancecht|Celtic|LG|Life|Crossed oak and mistletoe branches
dunatis|Dunatis|Celtic|N|Nature|Red sun-capped mountain peak
goibhniu|Goibhniu|Celtic|NG|Knowledge, Life|Giant mallet over sword
lugh|Lugh|Celtic|CN|Knowledge, Life|Pair of long hands
manannan-mac-lir|Manannan mac Lir|Celtic|LN|Nature, Tempest|Wave of white water on green
math-mathonwy|Math Mathonwy|Celtic|NE|Knowledge|Staff
morrigan|Morrigan|Celtic|CE|War|Two crossed spears
nuada|Nuada|Celtic|N|War|Silver hand on black background
oghma|Oghma|Celtic|NG|Knowledge|Unfurled scroll
silvanus|Silvanus|Celtic|N|Nature|Summer oak tree
zeus|Zeus|Greek|N|Tempest|Fist full of lightning bolts
aphrodite|Aphrodite|Greek|CG|Light|Sea shell
apollo|Apollo|Greek|CG|Knowledge, Life, Light|Lyre
ares|Ares|Greek|CE|War|Spear
artemis|Artemis|Greek|NG|Life, Nature|Bow and arrow on lunar disk
athena|Athena|Greek|LG|Knowledge, War|Owl
demeter|Demeter|Greek|NG|Life|Mare's head
dionysus|Dionysus|Greek|CN|Life|Thyrsus
hades|Hades|Greek|LE|Death|Black ram
hecate|Hecate|Greek|CE|Knowledge, Trickery|Setting moon
hephaestus|Hephaestus|Greek|NG|Knowledge|Hammer and anvil
hera|Hera|Greek|CN|Trickery|Fan of peacock feathers
hercules|Hercules|Greek|CG|Tempest, War|Lion's head
hermes|Hermes|Greek|CG|Trickery|Caduceus
hestia|Hestia|Greek|NG|Life|Heart
nike|Nike|Greek|LN|War|Winged woman
pan|Pan|Greek|CN|Nature|Syrinx
poseidon|Poseidon|Greek|CN|Tempest|Trident
tyche|Tyche|Greek|N|Trickery|Red pentagram
re-horakhty|Re-Horakhty|Egyptian|LG|Life, Light|Solar disk encircled by serpent
anubis|Anubis|Egyptian|LN|Death|Black jackal
apep|Apep|Egyptian|NE|Trickery|Flaming snake
bast|Bast|Egyptian|CG|War|Cat
bes|Bes|Egyptian|CN|Trickery|Image of the misshapen deity
hathor|Hathor|Egyptian|NG|Life, Light|Horned cow's head with lunar disk
imhotep|Imhotep|Egyptian|NG|Knowledge|Step pyramid
isis|Isis|Egyptian|NG|Knowledge, Life|Ankh and star
nephthys|Nephthys|Egyptian|CG|Death|Horns around a lunar disk
osiris|Osiris|Egyptian|LG|Life, Nature|Crook and flail
ptah|Ptah|Egyptian|LN|Knowledge|Bull
set|Set|Egyptian|CE|Death, Tempest, Trickery|Coiled cobra
sobek|Sobek|Egyptian|LE|Nature, Tempest|Crocodile head with horns and plumes
thoth|Thoth|Egyptian|N|Knowledge|Ibis
odin|Odin|Norse|NG|Knowledge, War|Watching blue eye
aegir|Aegir|Norse|NE|Tempest|Rough ocean waves
balder|Balder|Norse|NG|Life, Light|Gem-encrusted silver chalice
forseti|Forseti|Norse|N|Light|Head of a bearded man
frey|Frey|Norse|NG|Life, Light|Ice-blue greatsword
freya|Freya|Norse|NG|Life|Falcon
frigga|Frigga|Norse|N|Life, Light|Cat
heimdall|Heimdall|Norse|LG|Light, War|Curling musical horn
hel|Hel|Norse|NE|Death|Woman's face, rotting on one side
hermod|Hermod|Norse|CN|Trickery|Winged scroll
loki|Loki|Norse|CE|Trickery|Flame
njord|Njord|Norse|NG|Nature, Tempest|Gold coin
odur|Odur|Norse|CG|Light|Solar disk
sif|Sif|Norse|CG|War|Upraised sword
skadi|Skadi|Norse|N|Nature|Mountain peak
surtur|Surtur|Norse|LE|War|Flaming sword
thor|Thor|Norse|CG|Tempest, War|Hammer
thrym|Thrym|Norse|CE|War|White double-bladed axe
tyr|Tyr|Norse|LN|Knowledge, War|Sword
uller|Uller|Norse|CN|Nature|Longbow
`.trim().split('\n').map((line) => {
  const [id, name, pantheon, alignment, domains, symbol] = line.split('|');
  const image = {
    Celtic: 'deity-celtic.png',
    Greek: 'deity-greek.png',
    Egyptian: 'deity-egyptian.png',
    Norse: 'deity-norse.png',
  }[pantheon];
  return {
    id: `srd51-${id}`,
    name,
    pantheon,
    alignment,
    domains: domains.split(', '),
    symbol,
    image,
    cult: `Il culto di ${name} ruota attorno a ${domains.toLowerCase()} e usa il simbolo ${symbol.toLowerCase()}.`,
    source: 'SRD 5.1',
    edition: '5.1',
  };
});

export const deities = {
  format: 'gitrealms-deities',
  version: 1,
  name: 'GitRealms · Divinità SRD',
  attribution:
    'This work includes material from the System Reference Document 5.1 (“SRD 5.1”) by Wizards of the Coast LLC, available at https://www.dndbeyond.com/srd.',
  collection: { id: 'DEITIES', name: 'Divinità' },
  entries: rows,
};
