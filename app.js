(() => {
  'use strict';
  const status = document.getElementById('status');
  const say = message => { status.textContent = message; };
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js')
      .catch(error => { console.error('Service Worker:', error); say('PWA: registrazione non riuscita (' + (error.message || 'errore sconosciuto') + ').'); }));
  }
  if (typeof maplibregl === 'undefined' || typeof maplibregl.Map !== 'function') {
    say('MapLibre non disponibile: verifica connessione e supporto WebGL del dispositivo.');
    return;
  }
  const map = new maplibregl.Map({
    container: 'map',
    style: {
      version: 8,
      sources: { osm: {
        type: 'raster',
        tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
        tileSize: 256,
        maxzoom: 19,
        attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>'
      } },
      layers: [{ id: 'osm-tiles', type: 'raster', source: 'osm' }]
    },
    center: [9.19, 45.4642], zoom: 12, maxZoom: 19,
    attributionControl: true
  });
  map.on('error', event => {
    console.error('MapLibre:', event.error || event);
    say('Errore mappa: verifica rete, tessere OpenStreetMap e WebGL.');
  });
  window.addEventListener('resize', () => map.resize());
  document.getElementById('zoom-in').addEventListener('click', () => map.zoomIn());
  document.getElementById('zoom-out').addEventListener('click', () => map.zoomOut());
  let mapReady = false;
  map.on('load', () => { mapReady = true; });
  let gpsMarker;
  document.getElementById('locate').addEventListener('click', () => {
    if (!mapReady) { say('Attendi il caricamento della mappa.'); return; }
    if (!navigator.geolocation) { say('Geolocalizzazione non supportata.'); return; }
    say('Ricerca della posizione GPS…');
    navigator.geolocation.getCurrentPosition(position => {
      const { latitude, longitude, accuracy } = position.coords;
      const coordinates = [longitude, latitude];
      if (!gpsMarker) {
        const element = document.createElement('div');
        element.className = 'gps-dot';
        gpsMarker = new maplibregl.Marker({ element }).setLngLat(coordinates).addTo(map);
      } else gpsMarker.setLngLat(coordinates);
      // Accuracy circle is drawn in geographic coordinates and updated on each fix.
      const points = [];
      const latRad = latitude * Math.PI / 180;
      const latStep = accuracy / 111320;
      const lngStep = accuracy / (111320 * Math.max(Math.cos(latRad), 0.01));
      for (let i = 0; i <= 64; i++) {
        const a = i * 2 * Math.PI / 64;
        points.push([longitude + lngStep * Math.cos(a), latitude + latStep * Math.sin(a)]);
      }
      const geojson = { type: 'Feature', geometry: { type: 'Polygon', coordinates: [points] }, properties: {} };
      if (map.getSource('gps-accuracy')) map.getSource('gps-accuracy').setData(geojson);
      else {
        map.addSource('gps-accuracy', { type: 'geojson', data: geojson });
        map.addLayer({ id: 'gps-accuracy-fill', type: 'fill', source: 'gps-accuracy', paint: { 'fill-color': '#197cbb', 'fill-opacity': 0.12 } });
        map.addLayer({ id: 'gps-accuracy-line', type: 'line', source: 'gps-accuracy', paint: { 'line-color': '#197cbb', 'line-width': 1 } });
      }
      map.easeTo({ center: coordinates, zoom: Math.max(map.getZoom(), 15), duration: 500 });
      say('Posizione rilevata · precisione circa ' + Math.round(accuracy) + ' m');
    }, error => {
      const messages = { 1: 'Permesso posizione negato. Abilitalo nelle impostazioni.', 2: 'Posizione non disponibile.', 3: 'Ricerca GPS scaduta. Riprova.' };
      say(messages[error.code] || 'Errore GPS. Riprova.');
    }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 });
  });
})();
