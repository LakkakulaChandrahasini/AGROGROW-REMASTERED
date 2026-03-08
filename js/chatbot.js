/* ===== AQUAGROW – Farmer AI Chatbot ===== */
function initChatbot() {
  var input = document.getElementById('chatInput');
  var sendBtn = document.getElementById('chatSend');
  var messages = document.getElementById('chatMessages');
  if (!input || !sendBtn || !messages) return;

  addBotMessage("Hello! I'm your AQUAGROW farming assistant. Ask me about water quality, crop health, or farming tips!");

  sendBtn.addEventListener('click', sendMessage);
  input.addEventListener('keypress', function(e) { if (e.key === 'Enter') sendMessage(); });

  function sendMessage() {
    var text = input.value.trim();
    if (!text) return;
    addUserMessage(text);
    input.value = '';
    setTimeout(function() { addBotMessage(getResponse(text)); }, 600);
  }

  function addUserMessage(text) {
    var div = document.createElement('div');
    div.className = 'chat-msg user';
    div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  function addBotMessage(text) {
    var div = document.createElement('div');
    div.className = 'chat-msg bot';
    div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
    if (typeof speakText === 'function') speakText(text);
  }
}

function getResponse(q) {
  var ql = q.toLowerCase();
  var d = (typeof sensorData !== 'undefined') ? sensorData : {};
  var ph = d.ph || 6.8, temp = d.temperature || 26, turb = d.turbidity || 3;
  var ec = d.ec || 1.2, dox = d.dissolved_oxygen || 7.5, soil = d.soil_moisture || 60;

  if (ql.includes('water safe') || ql.includes('water quality')) {
    if (ph >= 6.5 && ph <= 8.5 && turb < 5 && ec < 2.5 && dox > 5)
      return 'Yes, your water quality is safe! pH: '+ph+', Turbidity: '+turb+' NTU, DO: '+dox+' mg/L. All within safe limits.';
    return 'There are some concerns with water quality. pH: '+ph+', Turbidity: '+turb+' NTU, DO: '+dox+' mg/L. Check the recommendations page for advice.';
  }
  if (ql.includes('ph')) {
    if (ph < 6.5) return 'pH is '+ph+' (too low). Add agricultural lime to raise it to 6.5-7.5 range.';
    if (ph > 8.5) return 'pH is '+ph+' (too high). Add sulfur or acidifying agents to lower it.';
    return 'pH is '+ph+' — within the optimal range of 6.5-8.5. Looking good!';
  }
  if (ql.includes('temperature') || ql.includes('temp')) {
    return 'Current temperature is '+temp+'°C. Ideal range is 18-30°C. '+(temp > 30 ? 'Consider shade structures.' : temp < 18 ? 'Use greenhouse covers.' : 'Conditions are ideal.');
  }
  if (ql.includes('turbidity') || ql.includes('turbid') || ql.includes('cloudy')) {
    return 'Turbidity is '+turb+' NTU. '+(turb > 5 ? 'Water is cloudy — use filtration.' : 'Water clarity is good.');
  }
  if (ql.includes('crop yield') || ql.includes('increase yield') || ql.includes('improve yield')) {
    return 'To increase yield: 1) Maintain pH 6.5-7.5, 2) Ensure soil moisture 40-70%, 3) Keep DO above 6 mg/L, 4) Use balanced NPK fertilizer, 5) Monitor for diseases.';
  }
  if (ql.includes('soil') || ql.includes('moisture')) {
    return 'Soil moisture is '+soil+'%. '+(soil < 30 ? 'Too dry — start irrigation.' : soil > 80 ? 'Too wet — reduce watering.' : 'Optimal level for most crops.');
  }
  if (ql.includes('fertilizer') || ql.includes('nutrient')) {
    return 'Based on current conditions (pH: '+ph+', EC: '+ec+'), '+(ec > 2 ? 'reduce fertilizer — EC is high.' : 'consider balanced NPK application. Monitor EC levels after application.');
  }
  if (ql.includes('disease') || ql.includes('pest') || ql.includes('infection')) {
    return 'For disease prevention: 1) Maintain good air circulation, 2) Avoid overwatering, 3) Use neem oil spray, 4) Remove infected leaves promptly. Use our AI Crop Detection tool for leaf analysis.';
  }
  if (ql.includes('irrigation') || ql.includes('water') || ql.includes('watering')) {
    return 'Current soil moisture: '+soil+'%. '+(soil < 40 ? 'Recommend starting drip irrigation.' : soil > 70 ? 'Hold off on watering.' : 'Moisture is good. Water when it drops below 40%.');
  }
  if (ql.includes('hello') || ql.includes('hi') || ql.includes('hey')) {
    return 'Hello! How can I help you with your farm today? Ask about water quality, crops, soil, or farming tips!';
  }
  if (ql.includes('thank')) {
    return "You're welcome! Happy farming! 🌱";
  }
  return 'I can help with water quality, pH levels, temperature, soil moisture, crop diseases, irrigation advice, and fertilizer recommendations. Try asking: "Is my water safe?" or "How to increase crop yield?"';
}
