const rows = `
auril|Auril|NE|Nature, Tempest|Six-pointed snowflake
azuth|Azuth|LN|Knowledge|Left hand pointing upward, outlined in fire
bane|Bane|LE|War|Upright black right hand
beshaba|Beshaba|CE|Trickery|Black antlers
bhaal|Bhaal|NE|Death|Skull surrounded by a ring of blood droplets
chauntea|Chauntea|NG|Life|Sheaf of grain or blooming rose over grain
cyric|Cyric|CE|Trickery|White jawless skull on black or purple sunburst
deneir|Deneir|NG|Knowledge|Lit candle above an open eye
eldath|Eldath|NG|Life, Nature|Waterfall plunging into still pool
gond|Gond|N|Knowledge|Toothed cog with four spokes
helm|Helm|LN|Life, Light|Staring eye on upright left gauntlet
ilmater|Ilmater|LG|Life|Hands bound at the wrist with red cord
kelemvor|Kelemvor|LN|Death|Upright skeletal arm holding balanced scales
lathander|Lathander|NG|Life, Light|Road traveling into a sunrise
leira|Leira|CN|Trickery|Point-down triangle containing a swirl of mist
lliira|Lliira|CG|Life|Triangle of three six-pointed stars
loviatar|Loviatar|LE|Death|Nine-tailed barbed scourge
malar|Malar|CE|Nature|Clawed paw
mask|Mask|CN|Trickery|Black mask
mielikki|Mielikki|NG|Nature|Unicorn's head
milil|Milil|NG|Light|Five-stringed harp made of leaves
myrkul|Myrkul|NE|Death|White human skull
mystra|Mystra|NG|Knowledge|Circle of seven stars
oghma|Oghma|N|Knowledge|Blank scroll
savras|Savras|LN|Knowledge|Crystal ball containing many eyes
selune|Selûne|CG|Knowledge, Life|Pair of eyes surrounded by seven stars
shar|Shar|NE|Death, Trickery|Black disk encircled with a border
silvanus|Silvanus|N|Nature|Oak leaf
sune|Sune|CG|Life, Light|Face of a beautiful red-haired woman
talona|Talona|CE|Death|Three teardrops on a triangle
talos|Talos|CE|Tempest|Three lightning bolts
tempus|Tempus|N|War|Upright flaming sword
torm|Torm|LG|War|White right gauntlet
tymora|Tymora|CG|Trickery|Face-up coin
tyr|Tyr|LG|War|Balanced scales resting on a warhammer
umberlee|Umberlee|CE|Tempest|Wave curling left and right
waukeen|Waukeen|N|Knowledge, Trickery|Upright coin
`.trim().split('\n').map((line) => {
  const [id, name, alignment, domains, symbol] = line.split('|');
  return {
    id: `fr-${id}`,
    name,
    setting: 'Forgotten Realms',
    pantheon: 'Faerûnian human pantheon',
    alignment,
    domains: domains.split(', '),
    symbol,
    image: 'deity-forgotten-realms.svg',
    cult: `Il culto di ${name} è associato a ${domains.toLowerCase()} e usa il simbolo ${symbol.toLowerCase()}.`,
    source: 'D&D Basic Rules · Forgotten Realms',
    edition: '5e',
  };
});

export const deities = {
  format: 'gitrealms-deities',
  version: 1,
  name: 'GitRealms · Forgotten Realms',
  attribution: 'Original GitRealms metadata based on the Forgotten Realms deity table in the D&D Basic Rules.',
  collection: { id: 'FORGOTTEN-REALMS', name: 'Forgotten Realms' },
  entries: rows,
};
