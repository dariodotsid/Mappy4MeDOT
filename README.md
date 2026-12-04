# Mappy4MeDOT

PWA cartografica per Android e desktop. **Release 0.1.1**.

## Funzioni
- Mappa OpenStreetMap interattiva tramite Leaflet, tessere OpenStreetMap Standard.
- Geolocalizzazione GPS su richiesta, con indicazione della precisione.
- Zoom e interfaccia responsive.
- Installazione PWA con manifest, icone e service worker.

## Pubblicazione su GitHub Pages
1. Crea un repository pubblico chiamato `Mappy4MeDOT`.
2. Carica **il contenuto di questa cartella** nella radice del repository, inclusi `index.html`, `manifest.webmanifest`, `sw.js` e `icons/`.
3. In **Settings > Pages**, scegli **Deploy from a branch**, branch `main`, cartella `/ (root)` e salva.
4. Apri `https://TUO-UTENTE.github.io/Mappy4MeDOT/` (sostituisci TUO-UTENTE con il tuo username).
5. In Chrome su Android, apri il menu e scegli **Installa app** o **Aggiungi a schermata Home**, a seconda del browser.

La PWA richiede HTTPS o localhost. In caso di errore Service Worker controlla Console e Application > Service Workers negli strumenti sviluppatore del browser. Non è installabile come PWA da un semplice file `file://`.

## Limiti v0.1.1
- Connessione necessaria per la libreria Leaflet caricata da CDN e per le tessere della mappa.
- Il service worker conserva solo i file locali dell'interfaccia, **non** le mappe offline.
- Il GPS richiede permesso e un dispositivo/browser compatibile.
- Nessuna registrazione percorso, GPX o routing in questa release.
- Nessun account e nessun backend applicativo. Il provider delle tessere riceve richieste di rete necessarie alla visualizzazione.

## Licenza
Il materiale originale del progetto è distribuito con **Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0)**, vedi [LICENSE.md](LICENSE.md). La clausola NC vieta l'uso commerciale: questa **non è una licenza open source approvata OSI**. Componenti di terzi e dati cartografici restano soggetti alle rispettive licenze, vedi [ATTRIBUTION.md](ATTRIBUTION.md).

## Sviluppo locale
Servi la cartella con un web server locale (per esempio `python -m http.server 8000`) e apri `http://localhost:8000`. La visualizzazione della mappa richiede Internet.

## Correzione layout v0.1.1 (OSM)
Se dopo la pubblicazione sono ancora visibili vecchie tessere disallineate, chiudi e riapri la PWA; se necessario cancella i dati del sito per forzare l'aggiornamento del Service Worker.

Il caricamento delle tessere dipende dalla disponibilità del server pubblico OpenStreetMap: un HTTP 403 non è un errore di posizionamento CSS e non è aggirato dal progetto.

Il file `leaflet-layout.css` fornisce gli stili strutturali essenziali di Leaflet come fallback locale. Il foglio Leaflet completo continua a essere richiesto dal CDN.
