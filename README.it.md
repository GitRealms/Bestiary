# Database D&D per GitRealms

Archivio di creature, ritratti e oggetti, separato dal [software GitRealms](https://github.com/GitRealms/Git-Realms) e dalle campagne personali.

## Importazione

Scarica [SRD-2024.json](packages/SRD-2024.json), [DND-2014-Starter.json](packages/DND-2014-Starter.json) o [DND-Iconic.json](packages/DND-Iconic.json). In GitRealms scegli **Database → Carica → Importa database JSON** e seleziona il file in `packages/`. I pacchetti funzionano offline dopo l’importazione e includono gli eventuali ritratti.

**+ → Creatura** permette di scegliere dal bestiario oppure creare una creatura solo sulla mappa. **Database → Creature** modifica l’archivio personale nel browser. Esporta il tuo JSON per conservarne un backup. Importare aggiorna le voci con lo stesso ID; non aggiorna le creature già piazzate nelle campagne.

## Catalogo oggetti 2024

[SRD-2024-Items.json](packages/SRD-2024-Items.json) contiene equipaggiamento, oggetti magici, pozioni e pergamene dell’SRD 5.2.1, con nomi inglesi e prezzi in GP, SP o CP. Il campo `pricing` distingue il prezzo tabellare dai valori calcolati per rarità, consumabili e pergamene. Dove il tipo di arma o armatura è variabile, il valore riportato va sommato al prezzo dell’oggetto base.

Per ottenere un singolo JSON con tutte le collezioni e il catalogo oggetti, esegui `npm run build` e poi `node tools/export-database.mjs > DND-Database.json`. In GitRealms usa **Database → Carica → Importa database JSON**. La vista **Catalogo oggetti** separa equipaggiamento e oggetti magici. L’equipaggiamento è filtrabile per armi, armature e scudi, strumenti, materiale da avventura, munizioni, focus, cavalcature, veicoli e finimenti. Gli oggetti magici seguono le nove categorie delle Basic Rules 2024, comprese pozioni e pergamene. Nella vista creature puoi filtrare anche per GS.

## Copertura

La base 2014 contiene **35 creature**: 33 SRD 5.1 e 2 homebrew originali (Pixie e Bullywug), tutte con statistiche, GS e ritratto. Nomi e descrizioni in italiano e inglese. Testi delle statistiche in inglese. Non è il bestiario completo. Lupo crudele e Gargoyle sono inclusi oltre alla lista iniziale.

Il catalogo **2024** contiene **330 creature SRD 5.2.1**, con nomi e descrizioni ufficiali in italiano e inglese, statistiche in inglese e ritratti originali. Usa il filtro per collezione nel bestiario per scegliere l’edizione.

**D&D Iconic** raccoglie i classici di D&D con profili rapidi e fonti ufficiali, insieme alle creature homebrew originali GitRealms.

## Contributi

`collections/` contiene una cartella per collection, ciascuna con metadati, dati sorgente, copertura e fonti. La base 2014 resta disponibile come pacchetto autonomo in `packages/DND-2014-Starter.json`; la [collezione 2024](collections/SRD-2024/) include i dati sorgente e le istruzioni per rigenerarli. `portraits/` contiene immagini WebP e manifest con identità e prompt. I ritratti non dipendono dall’edizione: un nuovo catalogo può riutilizzare lo stesso `portraitId`. Gli ID delle creature restano stabili e diversi tra edizioni. Non inserire informazioni private delle campagne.

Per verificare il pacchetto Starter conservato e costruire eventuali collection pronte, con Node.js 24 o successivo:

```sh
npm run check
```

Non ci sono dipendenze da installare. Fonti e licenze sono in [LICENSE.md](LICENSE.md).
