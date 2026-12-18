# Database D&D per GitRealms

Scarica [DND-Database.json](packages/DND-Database.json) e importalo in **Database → Carica**. Comprende 409 creature, 520 oggetti e 658 schede di incantesimi e trucchetti (varianti 2014 e 2024), in italiano e inglese. Fonte ed edizione si conservano nelle schede.

In GitRealms usa **Database → Carica → Scarica database completo**. Il primo download richiede una connessione. Dopo l’importazione i tre cataloghi funzionano offline. Per usare una copia locale, scegli **Importa database JSON** e seleziona lo stesso file completo.

[English instructions](README.md).

## Generare il database unificato

Dalla radice del repository, con Node.js 24 o successivo:

```sh
npm run check
node tools/export-database.mjs > packages/DND-Database.json
```

Il file generato contiene creature, oggetti e incantesimi. I pacchetti di creature e oggetti incorporano le immagini disponibili. Dopo l’importazione funzionano offline.

`collections/` contiene sorgenti e copertura delle creature. `packages/` contiene i cataloghi portabili. `portraits/` contiene le immagini e il manifest con i prompt. Le icone sono associate all’ID dell’oggetto; varianti visivamente identiche possono condividere la stessa icona. La [collezione SRD 2024](collections/SRD-2024/) documenta la rigenerazione dei dati.

## Fonti e licenze

I dati SRD sono CC BY 4.0. Testi homebrew originali GitRealms, strumenti e ritratti generati sono MIT. Per le attribuzioni consulta [LICENSE.md](LICENSE.md).
