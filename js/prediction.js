/* ===== AQUAGROW – Prediction Module ===== */
function predictValue(history, hours) {
  if (!history || history.length < 2) return history ? history[history.length-1] : 0;
  var n = history.length;
  var last = history[n-1], prev = history[n-2];
  var trend = (last - prev) * 0.6;
  return parseFloat((last + trend * (hours/6)).toFixed(2));
}

function generatePredictions() {
  var predictions = {};
  var keys = ['ph','temperature','turbidity','ec','dissolved_oxygen'];
  keys.forEach(function(key) {
    var hist = sensorHistory[key] || [];
    var current = sensorData[key] || 0;
    predictions[key] = {
      current: current,
      predicted: predictValue(hist, 24),
      h6: predictValue(hist, 6),
      h12: predictValue(hist, 12)
    };
  });
  return predictions;
}

function renderPredictions() {
  var preds = generatePredictions();
  var labels = {
    ph: {name:'pH Level', icon:'⚗️'},
    temperature: {name:'Temperature', icon:'🌡️'},
    turbidity: {name:'Turbidity', icon:'💧'},
    ec: {name:'EC', icon:'⚡'},
    dissolved_oxygen: {name:'Dissolved O₂', icon:'🫧'}
  };
  var cardsEl = document.getElementById('predCards');
  if (cardsEl) {
    cardsEl.innerHTML = Object.keys(preds).map(function(key) {
      var p = preds[key], l = labels[key];
      return '<div class="pred-card"><div style="font-size:28px;margin-bottom:8px">'+l.icon+'</div>' +
        '<div class="current">Current: '+p.current+'</div>' +
        '<div class="predicted">'+p.predicted+'</div>' +
        '<div class="label">Predicted (24h)</div></div>';
    }).join('');
  }

  // Build prediction charts
  var chartLabels = ['Now','6h','12h','18h','24h'];
  Object.keys(preds).forEach(function(key) {
    var p = preds[key];
    var actual = [p.current, null, null, null, null];
    var predicted = [p.current, p.h6, p.h12, (p.h12+p.predicted)/2, p.predicted];
    if (typeof createPredictionChart === 'function') {
      createPredictionChart('pred_'+key+'_chart', labels[key].name, actual, predicted, chartLabels);
    }
  });
}
