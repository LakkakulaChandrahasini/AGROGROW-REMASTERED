/* ===== AQUAGROW – Sensor Simulation Engine ===== */
const SENSOR_CONFIG = {
  ph:               { min: 5.5, max: 9.5, safeMin: 6.5, safeMax: 8.5, unit: '', decimals: 1 },
  temperature:      { min: 10,  max: 45,  safeMin: 18,  safeMax: 30,  unit: '°C', decimals: 1 },
  turbidity:        { min: 0,   max: 15,  safeMin: 0,   safeMax: 5,   unit: ' NTU', decimals: 1 },
  ec:               { min: 0,   max: 5,   safeMin: 0,   safeMax: 2.5, unit: ' mS/cm', decimals: 2 },
  dissolved_oxygen: { min: 2,   max: 12,  safeMin: 5,   safeMax: 12,  unit: ' mg/L', decimals: 1 },
  soil_moisture:    { min: 10,  max: 100, safeMin: 30,  safeMax: 80,  unit: '%', decimals: 0 }
};

let sensorData = {};
let sensorHistory = { ph:[], temperature:[], turbidity:[], ec:[], dissolved_oxygen:[], soil_moisture:[] };
const MAX_HISTORY = 20;

async function loadSensorData() {
  try {
    const res = await fetch('data/sensor_data.json');
    sensorData = await res.json();
  } catch {
    sensorData = { ph:6.8, temperature:26, turbidity:3, ec:1.2, dissolved_oxygen:7.5, soil_moisture:60, humidity:65, wind_speed:12, rain_chance:30 };
  }
  Object.keys(SENSOR_CONFIG).forEach(k => {
    sensorHistory[k].push(sensorData[k]);
  });
}

function simulateSensors() {
  Object.keys(SENSOR_CONFIG).forEach(key => {
    const cfg = SENSOR_CONFIG[key];
    const drift = (Math.random() - 0.5) * (cfg.max - cfg.min) * 0.04;
    let val = sensorData[key] + drift;
    val = Math.max(cfg.min, Math.min(cfg.max, val));
    sensorData[key] = parseFloat(val.toFixed(cfg.decimals));
    sensorHistory[key].push(sensorData[key]);
    if (sensorHistory[key].length > MAX_HISTORY) sensorHistory[key].shift();
  });
  // Also drift weather
  sensorData.humidity = Math.max(20, Math.min(100, sensorData.humidity + (Math.random()-0.5)*3));
  sensorData.wind_speed = Math.max(0, Math.min(50, sensorData.wind_speed + (Math.random()-0.5)*2));
  sensorData.rain_chance = Math.max(0, Math.min(100, sensorData.rain_chance + (Math.random()-0.5)*4));
  sensorData.timestamp = new Date().toLocaleTimeString();
}

function getSensorStatus(key, value) {
  const cfg = SENSOR_CONFIG[key];
  if (!cfg) return 'safe';
  if (key === 'dissolved_oxygen') return value >= cfg.safeMin ? 'safe' : value >= cfg.safeMin * 0.7 ? 'warning' : 'critical';
  if (key === 'turbidity') return value <= cfg.safeMax ? 'safe' : value <= cfg.safeMax * 1.5 ? 'warning' : 'critical';
  if (value >= cfg.safeMin && value <= cfg.safeMax) return 'safe';
  const margin = (cfg.safeMax - cfg.safeMin) * 0.3;
  if (value >= cfg.safeMin - margin && value <= cfg.safeMax + margin) return 'warning';
  return 'critical';
}

function getSystemHealth() {
  const statuses = Object.keys(SENSOR_CONFIG).map(k => getSensorStatus(k, sensorData[k]));
  if (statuses.includes('critical')) return 'critical';
  if (statuses.includes('warning')) return 'warning';
  return 'safe';
}

function updateDashboardCards() {
  const mapping = {
    ph: 'phValue', temperature: 'tempValue', turbidity: 'turbValue',
    ec: 'ecValue', dissolved_oxygen: 'doValue', soil_moisture: 'soilValue'
  };
  Object.keys(mapping).forEach(key => {
    const el = document.getElementById(mapping[key]);
    if (el) {
      const cfg = SENSOR_CONFIG[key];
      el.textContent = sensorData[key].toFixed(cfg.decimals);
    }
    const statusEl = document.getElementById(mapping[key] + 'Status');
    if (statusEl) {
      const st = getSensorStatus(key, sensorData[key]);
      statusEl.className = 'dash-card-status status-' + st;
      statusEl.innerHTML = '<span class="dot"></span> ' + t(st);
    }
  });
  // System health
  const healthEl = document.getElementById('systemHealthBadge');
  if (healthEl) {
    const h = getSystemHealth();
    healthEl.className = 'system-health health-' + h;
    healthEl.innerHTML = '<span class="dot"></span> ' + t(h);
  }
}

function startSensorSimulation(interval = 5000) {
  loadSensorData().then(() => {
    updateDashboardCards();
    setInterval(() => {
      simulateSensors();
      updateDashboardCards();
      if (typeof updateAlerts === 'function') updateAlerts();
      if (typeof updatePlantHealth === 'function') updatePlantHealth();
      if (typeof updateWeather === 'function') updateWeather();
    }, interval);
  });
}
