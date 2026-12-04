# Mappy4MeDOT 0.1.1.ALT

Fork sperimentale di **Mappy4MeDOT 0.1.1** con **MapLibre GL JS** al posto di Leaflet.

## Funzionalità conservate
- Mappa OpenStreetMap Standard senza API key (raster 256 px).
- GPS su richiesta, marker di posizione e cerchio di precisione.
- Zoom +/−, mappa touch e interfaccia responsive.
- PWA installabile su Android, manifest, icone e service worker.

## Pubblicazione
1. Carica **il contenuto** della cartella `Mappy4MeDOT-ALT` nella radice di un repository GitHub Pages dedicato oppure in una sottocartella pubblicata del repository esistente.
2. Attiva GitHub Pages per il ramo e la cartella corretti.
3. Apri il sito in Chrome Android tramite HTTPS e usa **Installa app** dal menu.
4. Se aggiorni una precedente installazione nello stesso URL, elimina i dati del sito per evitare risorse in cache.

**Attenzione:** se la variante ALT viene pubblicata nella stessa identica directory della versione principale, sostituirà i suoi file. Per mantenere entrambe, usa URL diversi (per esempio `/Mappy4MeDOT/alt/` per ALT), e carica in tale sottocartella i file ALT.

## Requisiti e limiti
- Browser con WebGL e geolocalizzazione autorizzata; HTTPS o localhost per GPS/PWA.
- Internet necessario per MapLibre da CDN e per le tessere OSM. Nessuna mappa offline.
- Il server pubblico OSM può rispondere 403; il codice non aggira blocchi o limiti di utilizzo.
- Nessun GPX, registrazione percorsi o routing nella baseline.
- Non è garantita l'installabilità su ogni browser Android.

## Licenze
Materiale originale CC BY-NC 4.0 (non OSI-open-source). Dipendenze e dati terzi mantengono licenze proprie: [LICENSE.md](LICENSE.md), [ATTRIBUTION.md](ATTRIBUTION.md).
