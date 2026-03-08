/* ===== AQUAGROW – Map Module (Leaflet.js) ===== */
function initMap() {
  var mapEl = document.getElementById('map');
  if (!mapEl) return;

  var map = L.map('map').setView([11.0168, 76.9558], 10);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
    maxZoom: 18
  }).addTo(map);

  var locations = [
    { lat:11.0168, lng:76.9558, name:'Station A – Coimbatore', ph:6.8, temp:26, status:'safe' },
    { lat:11.1271, lng:78.6569, name:'Station B – Trichy', ph:7.2, temp:28, status:'safe' },
    { lat:10.7905, lng:78.7047, name:'Station C – Thanjavur', ph:5.8, temp:31, status:'warning' },
    { lat:11.6643, lng:78.1460, name:'Station D – Salem', ph:8.9, temp:29, status:'critical' },
    { lat:9.9252, lng:78.1198, name:'Station E – Madurai', ph:7.0, temp:27, status:'safe' }
  ];

  locations.forEach(function(loc) {
    var color = loc.status === 'safe' ? '#4caf50' : loc.status === 'warning' ? '#ff9800' : '#f44336';
    var icon = L.divIcon({
      className: '',
      html: '<div style="width:16px;height:16px;border-radius:50%;background:'+color+';border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.3)"></div>',
      iconSize: [16, 16]
    });
    L.marker([loc.lat, loc.lng], { icon: icon }).addTo(map)
      .bindPopup('<strong>'+loc.name+'</strong><br>pH: '+loc.ph+'<br>Temp: '+loc.temp+'°C<br>Status: <span style="color:'+color+';font-weight:600">'+loc.status.toUpperCase()+'</span>');
  });
}
