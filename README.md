# Mappy4MeDOT 0.1.2.ALT

Fork MapLibre della baseline funzionante **0.1.1.ALT**. PWA statica per Android e desktop, senza backend.

## Funzioni
- Mappe raster OpenStreetMap Standard, OpenTopoMap e CyclOSM selezionabili. Nessuna API key nel codice.
- Geolocalizzazione GPS con marker e cerchio di precisione.
- Zoom, pan touch, interfaccia responsive.
- Bussola attivabile con pulsante: quando il browser fornisce un heading assoluto, l'ago indica il nord rispetto all'orientamento del dispositivo.
- Installazione PWA tramite manifest, icone e service worker.

## Bussola: limitazioni importanti
- Richiede HTTPS, sensori di orientamento e autorizzazioni del browser; su alcuni dispositivi la direzione assoluta non è disponibile.
- Tocca il pulsante bussola per avviare e, se richiesto, concedi l'accesso ai sensori. Toccalo di nuovo per interrompere.
- L'ago indica il nord relativo all'orientamento dello smartphone, **non** ruota automaticamente la mappa.
- Il sensore può essere impreciso vicino a magneti, custodie magnetiche o strutture metalliche.
- Se il browser espone solo un orientamento relativo, non viene inventata una direzione nord.

## Mappe
I servizi pubblici di tessere possono applicare limiti, cambiare policy o non rispondere. Le tre sorgenti richiedono Internet; nessuna autorizza automaticamente download massivi o mappe offline. La disponibilità non è garantita. Vedi [ATTRIBUTION.md](ATTRIBUTION.md).

## GitHub Pages e Android
1. Estrai lo ZIP e carica **il contenuto** della cartella `Mappy4MeDOT-ALT` nel repository/sottocartella da pubblicare.
2. Attiva GitHub Pages sul ramo corretto. Apri l'URL HTTPS con Chrome Android.
3. Menu browser > Installa app (se disponibile).
4. Dopo l'aggiornamento, chiudi e riapri l'app; se restano vecchi file, cancella i dati del sito.

## Limiti
MapLibre è caricato da CDN e richiede WebGL. Nessun GPX, registrazione percorsi, routing o mappe offline. GPS e bussola richiedono permessi separati.

## Licenza
Materiale originale CC BY-NC 4.0, non licenza open source approvata OSI. [LICENSE.md](LICENSE.md) invariato; licenze terze parti in [ATTRIBUTION.md](ATTRIBUTION.md).
