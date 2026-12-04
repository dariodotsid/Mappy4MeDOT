# Changelog

## [0.1.1.ALT] - 2026-12-04
### Correzione
- Rimossa la chiamata inesistente `maplibregl.supported()` che impediva l'inizializzazione della mappa.

### Fork sperimentale dalla baseline 0.1.1
- Sostituito Leaflet con MapLibre GL JS 4.7.1.
- Mantenuti OpenStreetMap Standard (raster 256 px), GPS, precisione, zoom, PWA e interfaccia.
- Cache PWA separata, manifest con identificativo della variante ALT.
- Nessuna API key richiesta dal codice.

La release ALT non sostituisce la baseline principale 0.1.1.
