# Database D&D per GitRealms

Scarica [DND-Database.json](packages/DND-Database.json) e importalo in **Database → Carica**. Comprende 409 creature, 520 oggetti e 658 schede di incantesimi e trucchetti (varianti 2014 e 2024), in italiano e inglese. Fonte ed edizione si conservano nelle schede.

**409 schede di creature e 520 voci di oggetti con prezzi** per [GitRealms](https://github.com/GitRealms/Git-Realms). Puoi scaricare i cataloghi separati oppure generare un unico JSON utilizzabile offline. [English instructions](README.md).

## Download

Apri il JSON su GitHub e scegli **Download raw file**.

| Catalogo | Copertura |
| --- | --- |
| [Creature SRD 2024](packages/SRD-2024.json) | 330 creature dell’SRD 5.2.1, con nomi e descrizioni IT/EN, statistiche in inglese e ritratti originali. |
| [D&D Iconic](packages/DND-Iconic.json) | 44 schede, tra cui Beholder, Mind Flayer, Drow e Modron. I classici rimandano alla fonte ufficiale e distinguono le schede rapide homebrew dalle sintesi delle regole pubbliche. L’[indice della collezione](collections/DND-Iconic/README.md) riporta fonti e copertura dei ritratti. |
| [Base D&D 2014](packages/DND-2014-Starter.json) | 35 creature illustrate, di cui 33 dall’SRD 5.1 e due homebrew originali. |
| [Oggetti SRD 2024](packages/SRD-2024-Items.json) | 204 voci di equipaggiamento, 274 altri oggetti magici, 32 pozioni e 10 pergamene. I prezzi sono riportati in GP, SP o CP. |

## Importazione in GitRealms

1. In GitRealms 0.4.0 o successivo, scegli **Database → Carica → Importa database JSON** e seleziona un catalogo o il file unificato.
2. Usa **Database → Creature** per filtrare per collezione e GS, oppure **+ → Creatura** per piazzare un modello sulla mappa.
3. Usa **Database → Catalogo oggetti** per consultare equipaggiamento e oggetti magici per categoria. Il campo `pricing` indica come è determinato il prezzo. Per armi e armature magiche che richiedono un oggetto base, somma il suo prezzo al valore della magia.

L’importazione aggiorna i modelli con lo stesso ID. Ogni creatura già piazzata in campagna conserva PF, ritratto e appunti propri.

## Generare il database unificato

Dalla radice del repository, con Node.js 24 o successivo:

```sh
npm run check
node tools/export-database.mjs > DND-Database.json
```

Importa il file generato per caricare insieme le collezioni di creature e il catalogo oggetti. I pacchetti di creature e oggetti incorporano le immagini disponibili. Dopo l’importazione funzionano offline.

`collections/` contiene sorgenti e copertura delle creature. `packages/` contiene i cataloghi portabili. `portraits/` contiene le immagini e il manifest con i prompt. Le icone sono associate all’ID dell’oggetto; varianti visivamente identiche possono condividere la stessa icona. La [collezione SRD 2024](collections/SRD-2024/) documenta la rigenerazione dei dati.

## Fonti e licenze

I dati SRD sono CC BY 4.0. Testi homebrew originali GitRealms, strumenti e ritratti generati sono MIT. Per le attribuzioni consulta [LICENSE.md](LICENSE.md).
