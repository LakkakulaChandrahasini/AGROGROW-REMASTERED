/* ===== AQUAGROW – Weather Module ===== */
function updateWeather() {
  const tempEl = document.getElementById('weatherTemp');
  const humEl  = document.getElementById('weatherHum');
  const rainEl = document.getElementById('weatherRain');
  const windEl = document.getElementById('weatherWind');

  if (tempEl) tempEl.textContent = Math.round(sensorData.temperature || 26) + '°C';
  if (humEl)  humEl.textContent  = Math.round(sensorData.humidity || 65) + '%';
  if (rainEl) rainEl.textContent = Math.round(sensorData.rain_chance || 30) + '%';
  if (windEl) windEl.textContent = Math.round(sensorData.wind_speed || 12) + ' km/h';
}
