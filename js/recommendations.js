/* ===== AQUAGROW – Smart Recommendation Engine ===== */
function generateRecommendations() {
  const recs = [];
  const d = sensorData;

  if (d.ph < 6.5) recs.push({ type:'danger', icon:'⚗️', title:'Low pH Alert', text:'pH is '+d.ph+' (below 6.5). Add agricultural lime or wood ash to raise pH. Optimal: 6.5–7.5.' });
  else if (d.ph > 8.5) recs.push({ type:'warning', icon:'⚗️', title:'High pH Alert', text:'pH is '+d.ph+' (above 8.5). Add sulfur or peat moss to lower pH.' });
  else recs.push({ type:'good', icon:'✅', title:'pH Level Optimal', text:'pH is '+d.ph+' — within ideal range.' });

  if (d.temperature > 30) recs.push({ type:'warning', icon:'🌡️', title:'High Temperature', text:'Temperature is '+d.temperature+'°C. Provide shade and increase ventilation.' });
  else if (d.temperature < 18) recs.push({ type:'warning', icon:'🌡️', title:'Low Temperature', text:'Temperature is '+d.temperature+'°C. Use greenhouse covers.' });
  else recs.push({ type:'good', icon:'🌡️', title:'Temperature Optimal', text:'Temperature is '+d.temperature+'°C — ideal range.' });

  if (d.turbidity > 5) recs.push({ type:'danger', icon:'💧', title:'High Turbidity', text:'Turbidity is '+d.turbidity+' NTU. Apply filtration or settling tanks.' });
  else recs.push({ type:'good', icon:'💧', title:'Water Clarity Good', text:'Turbidity is '+d.turbidity+' NTU — excellent clarity.' });

  if (d.ec > 2.5) recs.push({ type:'danger', icon:'⚡', title:'High EC', text:'EC is '+d.ec+' mS/cm. Dilute with freshwater to reduce salts.' });
  else recs.push({ type:'good', icon:'⚡', title:'EC Level Normal', text:'EC is '+d.ec+' mS/cm — acceptable range.' });

  if (d.dissolved_oxygen < 5) recs.push({ type:'danger', icon:'🫧', title:'Low Dissolved Oxygen', text:'DO is '+d.dissolved_oxygen+' mg/L. Install aerators.' });
  else recs.push({ type:'good', icon:'🫧', title:'Dissolved Oxygen Good', text:'DO is '+d.dissolved_oxygen+' mg/L — adequate.' });

  if (d.soil_moisture < 30) recs.push({ type:'warning', icon:'🌱', title:'Low Soil Moisture', text:'Soil moisture is '+d.soil_moisture+'%. Start drip irrigation.' });
  else if (d.soil_moisture > 80) recs.push({ type:'warning', icon:'🌱', title:'Excess Moisture', text:'Soil moisture is '+d.soil_moisture+'%. Reduce irrigation.' });
  else recs.push({ type:'good', icon:'🌱', title:'Soil Moisture Optimal', text:'Soil moisture is '+d.soil_moisture+'% — ideal range.' });

  return recs;
}

function renderRecommendations() {
  const container = document.getElementById('recContainer');
  if (!container) return;
  const recs = generateRecommendations();
  container.innerHTML = recs.map(function(r) {
    return '<div class="rec-card rec-'+r.type+'">' +
      '<div class="rec-icon">'+r.icon+'</div>' +
      '<div class="rec-text"><h4>'+r.title+'</h4><p>'+r.text+'</p></div></div>';
  }).join('');
}
