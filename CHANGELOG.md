# Changelog

Le modifiche sono elencate per versione.

## [0.1.1] - 2026-12-04
### Corretto
- Inserito foglio CSS locale di fallback per il layout Leaflet, così le tessere restano posizionate correttamente anche se il CSS CDN non viene caricato.
- Ripristinato OpenStreetMap Standard senza API key; eliminate le regole CSS invasive sui pane Leaflet e fissata la geometria delle tessere a 256 px.
- Aggiunto avviso di errore tessere e invalidazione dimensioni mappa al resize. Versione applicativa invariata.
- Correzione layout delle tessere Leaflet e refresh della cache PWA, senza cambiare numero di versione.
- Sostituito il server di tessere OSM che restituiva HTTP 403 con CARTO Voyager (dati OpenStreetMap).
- Registrazione Service Worker con messaggio diagnostico in caso di errore.
- Installazione Service Worker tollerante a singoli errori di cache, senza cambiare le funzionalita della v0.1.0.

## [0.1.0] - 2026-12-04
### Aggiunto
- Prima release PWA di Mappy4MeDOT.
- Mappa OpenStreetMap interattiva, zoom e geolocalizzazione.
- Manifest e icone Android 192/512 px.
- Service Worker per file applicativi locali.
- README, licenza e attribuzioni.
