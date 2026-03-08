/* ===== AQUAGROW – Chart Module (Chart.js) ===== */
let chartInstances = {};

const CHART_COLORS = {
  ph:               { border: '#4caf50', bg: 'rgba(76,175,80,.12)' },
  temperature:      { border: '#ef5350', bg: 'rgba(239,83,80,.12)' },
  turbidity:        { border: '#42a5f5', bg: 'rgba(66,165,245,.12)' },
  ec:               { border: '#ab47bc', bg: 'rgba(171,71,188,.12)' },
  dissolved_oxygen: { border: '#26a69a', bg: 'rgba(38,166,154,.12)' },
  soil_moisture:    { border: '#ffca28', bg: 'rgba(255,202,40,.12)' }
};

function createChart(canvasId, label, dataKey, historyData) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  if (chartInstances[canvasId]) chartInstances[canvasId].destroy();

  const colors = CHART_COLORS[dataKey] || { border: '#4caf50', bg: 'rgba(76,175,80,.12)' };
  chartInstances[canvasId] = new Chart(ctx, {
    type: 'line',
    data: {
      labels: historyData.labels || [],
      datasets: [{
        label, data: historyData[dataKey] || [],
        borderColor: colors.border, backgroundColor: colors.bg,
        borderWidth: 2, fill: true, tension: 0.4,
        pointRadius: 4, pointBackgroundColor: colors.border,
        pointHoverRadius: 6
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: true,
      plugins: {
        legend: { display: true, labels: { font: { family: "'Inter',sans-serif", size: 12 }, usePointStyle: true, padding: 16 } },
        tooltip: { backgroundColor: 'rgba(15,26,18,.9)', titleFont: { family: "'Inter',sans-serif" }, bodyFont: { family: "'Inter',sans-serif" }, padding: 12, cornerRadius: 8 }
      },
      scales: {
        x: { grid: { display: false }, ticks: { font: { family: "'Inter',sans-serif", size: 11 } } },
        y: { grid: { color: 'rgba(0,0,0,.05)' }, ticks: { font: { family: "'Inter',sans-serif", size: 11 } } }
      },
      interaction: { mode: 'index', intersect: false },
      animation: { duration: 800, easing: 'easeOutQuart' }
    }
  });
}

async function initAnalyticsCharts() {
  let historyData;
  try {
    const res = await fetch('data/history_data.json');
    historyData = await res.json();
  } catch {
    historyData = {
      labels: ['6h ago','5h ago','4h ago','3h ago','2h ago','1h ago','Now'],
      ph: [6.5,6.6,6.7,6.8,6.9,7.0,6.8],
      temperature: [24,25,26,27,28,27,26],
      turbidity: [2.8,3.0,3.2,3.1,2.9,3.0,3.0],
      ec: [1.0,1.1,1.2,1.3,1.2,1.1,1.2],
      dissolved_oxygen: [7.0,7.2,7.5,7.3,7.4,7.6,7.5],
      soil_moisture: [55,58,60,62,61,59,60]
    };
  }
  createChart('phChart', 'pH Level', 'ph', historyData);
  createChart('tempChart', 'Temperature (°C)', 'temperature', historyData);
  createChart('turbChart', 'Turbidity (NTU)', 'turbidity', historyData);
  createChart('ecChart', 'EC (mS/cm)', 'ec', historyData);
}

function createPredictionChart(canvasId, label, currentData, predictedData, labels) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  if (chartInstances[canvasId]) chartInstances[canvasId].destroy();

  chartInstances[canvasId] = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: label + ' (Actual)',
          data: currentData,
          borderColor: '#4caf50', backgroundColor: 'rgba(76,175,80,.1)',
          borderWidth: 2, fill: true, tension: 0.4,
          pointRadius: 4, pointBackgroundColor: '#4caf50'
        },
        {
          label: label + ' (Predicted)',
          data: predictedData,
          borderColor: '#42a5f5', backgroundColor: 'rgba(66,165,245,.1)',
          borderWidth: 2, borderDash: [6,3], fill: true, tension: 0.4,
          pointRadius: 4, pointBackgroundColor: '#42a5f5'
        }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: true,
      plugins: {
        legend: { labels: { font: { family: "'Inter',sans-serif", size: 12 }, usePointStyle: true, padding: 16 } },
        tooltip: { backgroundColor: 'rgba(15,26,18,.9)', padding: 12, cornerRadius: 8 }
      },
      scales: {
        x: { grid: { display: false } },
        y: { grid: { color: 'rgba(0,0,0,.05)' } }
      },
      animation: { duration: 1000, easing: 'easeOutQuart' }
    }
  });
}
