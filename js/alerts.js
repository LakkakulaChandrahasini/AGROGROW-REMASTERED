/* ===== AQUAGROW – Alert System ===== */
function updateAlerts() {
  const container = document.getElementById('alertsContainer');
  if (!container) return;
  container.innerHTML = '';

  const checks = [
    { key: 'ph', label: 'pH Level', value: sensorData.ph,
      low: { thresh: 6.5, msg: 'pH is too low. Consider adding agricultural lime to raise pH.' },
      high: { thresh: 8.5, msg: 'pH is too high. Consider adding sulfur or acidic amendments.' }
    },
    { key: 'temperature', label: 'Temperature', value: sensorData.temperature,
      low: { thresh: 18, msg: 'Water temperature is low. Consider greenhouse heating or insulation.' },
      high: { thresh: 30, msg: 'Water temperature is high. Provide shade and increase aeration.' }
    },
    { key: 'turbidity', label: 'Turbidity', value: sensorData.turbidity,
      high: { thresh: 5, msg: 'Turbidity too high. Apply filtration or let sediment settle.' }
    },
    { key: 'ec', label: 'Electrical Conductivity', value: sensorData.ec,
      high: { thresh: 2.5, msg: 'EC is too high. Dilute with fresh water to reduce salinity.' }
    },
    { key: 'dissolved_oxygen', label: 'Dissolved Oxygen', value: sensorData.dissolved_oxygen,
      low: { thresh: 5, msg: 'Dissolved oxygen is low. Increase aeration or reduce organic load.' }
    }
  ];

  checks.forEach(c => {
    let alertType = null, alertMsg = '';
    if (c.low && c.value < c.low.thresh) {
      alertType = c.value < c.low.thresh * 0.85 ? 'danger' : 'warning';
      alertMsg = c.low.msg;
    }
    if (c.high && c.value > c.high.thresh) {
      alertType = c.value > c.high.thresh * 1.3 ? 'danger' : 'warning';
      alertMsg = c.high.msg;
    }
    if (alertType) {
      const div = document.createElement('div');
      div.className = `alert-banner alert-${alertType}`;
      div.innerHTML = `<span style="font-size:1.2em">${alertType === 'danger' ? '🚨' : '⚠️'}</span>
        <div><strong>${c.label}: ${c.value}</strong> — ${alertMsg}</div>`;
      container.appendChild(div);
    }
  });
}
