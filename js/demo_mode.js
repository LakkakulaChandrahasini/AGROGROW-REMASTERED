/* ===== AQUAGROW – Demo Mode for Science Expo ===== */
var demoSlides = [
  { title:'The Problem', text:'40% of crop yield loss worldwide is due to poor water quality and inefficient irrigation practices. Small farmers lack access to advanced monitoring tools.' },
  { title:'Our Solution', text:'AQUAGROW uses AI and IoT sensors to monitor water quality in real-time and provide smart recommendations for sustainable farming.' },
  { title:'Technology Stack', text:'IoT sensors track pH, temperature, turbidity, EC, and dissolved oxygen. AI models predict trends, detect crop diseases, and optimize irrigation schedules.' },
  { title:'Results', text:'In simulated testing: 35% water savings, 25% improved crop yield, 40% reduced fertilizer waste, and early disease detection in 90% of cases.' },
  { title:'Impact', text:'AQUAGROW promotes sustainable agriculture, reduces resource waste, and empowers farmers with data-driven decisions for a greener future.' }
];
var currentSlide = 0;
var demoInterval = null;

function initDemoMode() {
  var btn = document.getElementById('demoBtn');
  if (btn) btn.addEventListener('click', startDemo);
}

function startDemo() {
  currentSlide = 0;
  var overlay = document.getElementById('demoOverlay');
  if (!overlay) return;
  overlay.classList.add('active');
  showSlide(0);
  demoInterval = setInterval(function() {
    currentSlide++;
    if (currentSlide >= demoSlides.length) { endDemo(); return; }
    showSlide(currentSlide);
  }, 6000);
}

function showSlide(idx) {
  var slide = demoSlides[idx];
  var container = document.getElementById('demoSlideContent');
  if (!container) return;
  container.innerHTML = '<h2>'+slide.title+'</h2><p>'+slide.text+'</p>' +
    '<div style="margin-top:24px;display:flex;gap:8px;justify-content:center">' +
    demoSlides.map(function(_, i) {
      return '<div style="width:10px;height:10px;border-radius:50%;background:'+(i===idx?'#4caf50':'rgba(255,255,255,.3)')+'"></div>';
    }).join('') + '</div>' +
    '<div class="demo-controls" style="margin-top:24px">' +
    '<button class="demo-btn skip" onclick="endDemo()">Skip</button>' +
    (idx < demoSlides.length - 1 ? '<button class="demo-btn start" onclick="nextSlide()">Next →</button>' : '<button class="demo-btn start" onclick="endDemo()">Finish</button>') +
    '</div>';
}

function nextSlide() {
  clearInterval(demoInterval);
  currentSlide++;
  if (currentSlide >= demoSlides.length) { endDemo(); return; }
  showSlide(currentSlide);
  demoInterval = setInterval(function() {
    currentSlide++;
    if (currentSlide >= demoSlides.length) { endDemo(); return; }
    showSlide(currentSlide);
  }, 6000);
}

function endDemo() {
  clearInterval(demoInterval);
  var overlay = document.getElementById('demoOverlay');
  if (overlay) overlay.classList.remove('active');
}
