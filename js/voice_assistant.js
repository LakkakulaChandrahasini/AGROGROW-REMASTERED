/* ===== AQUAGROW – Voice Assistant (Web Speech API) ===== */
var voiceActive = false;

function initVoiceAssistant() {
  var btn = document.getElementById('voiceBtn');
  if (!btn) return;
  btn.addEventListener('click', toggleVoice);
}

function toggleVoice() {
  if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
    alert('Speech recognition not supported in this browser.');
    return;
  }
  var btn = document.getElementById('voiceBtn');
  if (voiceActive) { voiceActive = false; btn.classList.remove('listening'); return; }

  var SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  var recognition = new SpeechRecognition();
  recognition.lang = 'en-US';
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onstart = function() { voiceActive = true; btn.classList.add('listening'); };
  recognition.onend = function() { voiceActive = false; btn.classList.remove('listening'); };
  recognition.onerror = function() { voiceActive = false; btn.classList.remove('listening'); };

  recognition.onresult = function(event) {
    var transcript = event.results[0][0].transcript;
    processVoiceCommand(transcript);
  };

  recognition.start();
}

function processVoiceCommand(text) {
  var response = getResponse(text);
  speakText(response);
  // Also show in chat if available
  var chatInput = document.getElementById('chatInput');
  if (chatInput) {
    chatInput.value = text;
    var sendBtn = document.getElementById('chatSend');
    if (sendBtn) sendBtn.click();
  }
}

function speakText(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  var utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.95;
  utterance.pitch = 1;
  utterance.volume = 1;
  window.speechSynthesis.speak(utterance);
}
