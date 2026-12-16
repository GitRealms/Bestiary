# Bestiario GitRealms

Archivio di creature e ritratti, separato dal [software GitRealms](https://github.com/GitRealms/Git-Realms) e dalle campagne personali.

## Importazione

Scarica `packages/DND-2014-Starter.json`. In GitRealms scegli **Bestiario → Carica → Importa bestiario JSON**. **Importa il file in `packages/`, non `collection.json`: quest’ultimo contiene solo metadati.** La cartella sorgente Starter è stata rimossa; il pacchetto completo resta disponibile. Il file comprende gli avatar e funziona offline dopo l’importazione: non serve Git né Node.js per usarlo.

**+ → Creatura** permette di scegliere dal bestiario oppure creare una creatura solo sulla mappa. **Bestiario → Gestisci il bestiario** modifica l’archivio personale nel browser. Esporta il tuo JSON per conservarne un backup. Importare aggiorna le voci con lo stesso ID; non aggiorna le creature già piazzate nelle campagne.

## Copertura

La base 2014 contiene **32 creature**: 30 SRD 5.1 e 2 homebrew originali (Pixie e Bullywug), tutte con statistiche, GS e ritratto. Testi delle statistiche in inglese. Non è il bestiario completo. Lupo crudele e Gargoyle sono inclusi oltre alla lista iniziale.

Il catalogo 2024 è il passo successivo: statistiche separate e ritratti esistenti riutilizzati, generando soltanto quelli mancanti. Non presentiamo questa base come SRD 2024.

## Contributi

`collections/` contiene una cartella per collection, ciascuna con metadati, dati sorgente, copertura e fonti. La base 2014 resta disponibile come pacchetto autonomo in `packages/DND-2014-Starter.json`; `collections/SRD-2024/` è esplicitamente ancora da completare. `portraits/` contiene immagini WebP e manifest con identità e prompt. I ritratti non dipendono dall’edizione: un nuovo catalogo può riutilizzare lo stesso `portraitId`. Gli ID delle creature restano stabili e diversi tra edizioni. Non inserire informazioni private delle campagne.

Per verificare il pacchetto Starter conservato e costruire eventuali collection pronte, con Node.js 24 o successivo:

```sh
npm run check
```

Non ci sono dipendenze da installare. Fonti e licenze sono in [LICENSE.md](LICENSE.md).
