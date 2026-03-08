/* ===== AQUAGROW – Plant Health Scoring ===== */
function calculatePlantHealth() {
  let score = 100;
  const d = sensorData;

  // pH scoring (ideal 6.5-7.5)
  if (d.ph < 6.5) score -= Math.min(25, (6.5 - d.ph) * 15);
  else if (d.ph > 8.5) score -= Math.min(25, (d.ph - 8.5) * 15);
  else if (d.ph > 7.5) score -= (d.ph - 7.5) * 5;

  // Temperature scoring (ideal 20-28)
  if (d.temperature < 18) score -= Math.min(20, (18 - d.temperature) * 4);
  else if (d.temperature > 30) score -= Math.min(20, (d.temperature - 30) * 4);

  // Dissolved oxygen scoring (ideal >6)
  if (d.dissolved_oxygen < 5) score -= Math.min(20, (5 - d.dissolved_oxygen) * 8);
  else if (d.dissolved_oxygen < 6) score -= (6 - d.dissolved_oxygen) * 5;

  // Turbidity scoring (ideal <3)
  if (d.turbidity > 5) score -= Math.min(15, (d.turbidity - 5) * 5);
  else if (d.turbidity > 3) score -= (d.turbidity - 3) * 3;

  // Soil moisture scoring (ideal 40-70)
  if (d.soil_moisture < 30) score -= Math.min(15, (30 - d.soil_moisture) * 1.5);
  else if (d.soil_moisture > 80) score -= Math.min(15, (d.soil_moisture - 80) * 1.5);

  return Math.max(0, Math.min(100, Math.round(score)));
}

function getHealthCategory(score) {
  if (score >= 90) return { label: t('excellent'), color: '#4caf50' };
  if (score >= 70) return { label: t('good'), color: '#66bb6a' };
  if (score >= 50) return { label: t('moderate'), color: '#ffca28' };
  return { label: t('poor'), color: '#ef5350' };
}

function updatePlantHealth() {
  const score = calculatePlantHealth();
  const cat = getHealthCategory(score);
  const el = document.getElementById('healthScore');
  if (el) el.textContent = score;

  const label = document.getElementById('healthLabel');
  if (label) {
    label.textContent = cat.label;
    label.style.color = cat.color;
  }

  // Update circular progress
  const fg = document.querySelector('.circular-progress .fg');
  if (fg) {
    const circumference = 2 * Math.PI * 70; // r=70
    const offset = circumference - (score / 100) * circumference;
    fg.style.strokeDashoffset = offset;
    fg.style.stroke = cat.color;
  }
}
