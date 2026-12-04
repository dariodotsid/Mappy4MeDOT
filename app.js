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
  const providers = {
    standard: { url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png', maxzoom: 19, credit: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>' },
    topo: { url: 'https://a.tile.opentopomap.org/{z}/{x}/{y}.png', maxzoom: 17, credit: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>, SRTM | © <a href="https://opentopomap.org">OpenTopoMap</a>' },
    cycle: { url: 'https://a.tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png', maxzoom: 20, credit: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a> | <a href="https://www.cyclosm.org">CyclOSM</a>' }
  };
  const styleFor = key => {
    const provider = providers[key] || providers.standard;
    return { version: 8, sources: { osm: { type: 'raster', tiles: [provider.url], tileSize: 256, maxzoom: provider.maxzoom, attribution: provider.credit } }, layers: [{ id: 'osm-tiles', type: 'raster', source: 'osm' }] };
  };
  const map = new maplibregl.Map({
    container: 'map',
    style: styleFor('standard'),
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
  let latestAccuracy = null;
  function drawAccuracy() {
    if (!latestAccuracy || !map.getStyle() || !map.getStyle().sources || !map.getStyle().sources.osm) return;
    const geojson = latestAccuracy;
    if (map.getSource('gps-accuracy')) map.getSource('gps-accuracy').setData(geojson);
    else {
      map.addSource('gps-accuracy', { type: 'geojson', data: geojson });
      map.addLayer({ id: 'gps-accuracy-fill', type: 'fill', source: 'gps-accuracy', paint: { 'fill-color': '#197cbb', 'fill-opacity': 0.12 } });
      map.addLayer({ id: 'gps-accuracy-line', type: 'line', source: 'gps-accuracy', paint: { 'line-color': '#197cbb', 'line-width': 1 } });
    }
  }
  map.on('load', () => { mapReady = true; });
  map.on('style.load', () => { mapReady = true; drawAccuracy(); });
  const styleSelect = document.getElementById('map-style');
  styleSelect.addEventListener('change', () => {
    mapReady = false;
    map.setStyle(styleFor(styleSelect.value));
    say('Mappa ' + styleSelect.options[styleSelect.selectedIndex].text + ' selezionata.');
  });
  const compassButton = document.getElementById('compass');
  const compassNeedle = document.getElementById('compass-needle');
  const compassState = document.getElementById('compass-state');
  let compassEnabled = false;
  let hasHeading = false;
  const normalize = value => ((value % 360) + 360) % 360;
  function orientationUpdate(event) {
    let heading = null;
    if (Number.isFinite(event.webkitCompassHeading)) heading = event.webkitCompassHeading;
    else if (event.absolute === true && Number.isFinite(event.alpha)) {
      const screenAngle = (screen.orientation && Number.isFinite(screen.orientation.angle)) ? screen.orientation.angle : (Number.isFinite(window.orientation) ? window.orientation : 0);
      heading = 360 - event.alpha + screenAngle;
    }
    if (heading === null) return;
    hasHeading = true;
    compassNeedle.style.transform = 'rotate(' + (-normalize(heading)) + 'deg)';
    compassState.textContent = 'Nord · ' + Math.round(normalize(heading)) + '°';
  }
  compassButton.addEventListener('click', async () => {
    if (compassEnabled) {
      window.removeEventListener('deviceorientationabsolute', orientationUpdate);
      window.removeEventListener('deviceorientation', orientationUpdate);
      compassEnabled = false; hasHeading = false;
      compassNeedle.style.transform = 'rotate(0deg)';
      compassState.textContent = 'Bussola spenta';
      return;
    }
    if (!('DeviceOrientationEvent' in window)) { compassState.textContent = 'Sensore non disponibile'; return; }
    try {
      if (typeof window.DeviceOrientationEvent.requestPermission === 'function') {
        const result = await window.DeviceOrientationEvent.requestPermission();
        if (result !== 'granted') { compassState.textContent = 'Permesso negato'; return; }
      }
      compassEnabled = true;
      compassState.textContent = 'In attesa del sensore…';
      window.addEventListener('deviceorientationabsolute', orientationUpdate);
      window.addEventListener('deviceorientation', orientationUpdate);
      window.setTimeout(() => { if (compassEnabled && !hasHeading) compassState.textContent = 'Nord non disponibile su questo dispositivo'; }, 4000);
    } catch (error) { console.error('Bussola:', error); compassState.textContent = 'Bussola non disponibile'; }
  });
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
      latestAccuracy = geojson;
      drawAccuracy();
      map.easeTo({ center: coordinates, zoom: Math.max(map.getZoom(), 15), duration: 500 });
      say('Posizione rilevata · precisione circa ' + Math.round(accuracy) + ' m');
    }, error => {
      const messages = { 1: 'Permesso posizione negato. Abilitalo nelle impostazioni.', 2: 'Posizione non disponibile.', 3: 'Ricerca GPS scaduta. Riprova.' };
      say(messages[error.code] || 'Errore GPS. Riprova.');
    }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 });
  });
})();
