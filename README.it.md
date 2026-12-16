# Bestiario GitRealms

Archivio di creature e ritratti, separato dal [software GitRealms](https://github.com/GitRealms/Git-Realms) e dalle campagne personali.

## Importazione

Scarica [SRD-2024.json](packages/SRD-2024.json) o [DND-2014-Starter.json](packages/DND-2014-Starter.json). In GitRealms scegli **Bestiario → Carica → Importa bestiario JSON**. **Importa il file in `packages/`, non `collection.json`: quest’ultimo contiene solo metadati.** La cartella sorgente Starter è stata rimossa; il pacchetto completo resta disponibile. Il file comprende gli avatar e funziona offline dopo l’importazione: non serve Git né Node.js per usarlo.

**+ → Creatura** permette di scegliere dal bestiario oppure creare una creatura solo sulla mappa. **Bestiario → Gestisci il bestiario** modifica l’archivio personale nel browser. Esporta il tuo JSON per conservarne un backup. Importare aggiorna le voci con lo stesso ID; non aggiorna le creature già piazzate nelle campagne.

## Copertura

La base 2014 contiene **35 creature**: 33 SRD 5.1 e 2 homebrew originali (Pixie e Bullywug), tutte con statistiche, GS e ritratto. Nomi e descrizioni in italiano e inglese. Testi delle statistiche in inglese. Non è il bestiario completo. Lupo crudele e Gargoyle sono inclusi oltre alla lista iniziale.

Il catalogo **2024** contiene **330 creature SRD 5.2.1**, con nomi e descrizioni ufficiali in italiano e inglese, statistiche in inglese e 31 ritratti originali riutilizzati. Usa il filtro per collezione nel bestiario per scegliere l’edizione.

## Contributi

`collections/` contiene una cartella per collection, ciascuna con metadati, dati sorgente, copertura e fonti. La base 2014 resta disponibile come pacchetto autonomo in `packages/DND-2014-Starter.json`; la [collezione 2024](collections/SRD-2024/) include i dati sorgente e le istruzioni per rigenerarli. `portraits/` contiene immagini WebP e manifest con identità e prompt. I ritratti non dipendono dall’edizione: un nuovo catalogo può riutilizzare lo stesso `portraitId`. Gli ID delle creature restano stabili e diversi tra edizioni. Non inserire informazioni private delle campagne.

Per verificare il pacchetto Starter conservato e costruire eventuali collection pronte, con Node.js 24 o successivo:

```sh
npm run check
```

Non ci sono dipendenze da installare. Fonti e licenze sono in [LICENSE.md](LICENSE.md).
