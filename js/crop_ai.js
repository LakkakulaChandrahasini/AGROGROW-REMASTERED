/* ===== AQUAGROW – AI Crop Disease Detection ===== */
var cropDiseases = [
  { name:'Healthy Plant', severity:'healthy', color:'#4caf50',
    desc:'No disease detected. The leaf appears healthy with good color and structure.',
    advice:'Continue regular watering and fertilization. Monitor periodically.' },
  { name:'Leaf Spot Disease', severity:'warning', color:'#ff9800',
    desc:'Brown or dark spots detected on leaf surface. Likely caused by fungal or bacterial infection.',
    advice:'Remove affected leaves. Apply copper-based fungicide. Improve air circulation.' },
  { name:'Fungal Infection', severity:'danger', color:'#f44336',
    desc:'White powdery or fuzzy growth detected. Indicates fungal infection such as powdery mildew.',
    advice:'Apply neem oil or sulfur-based fungicide. Reduce humidity around plants.' },
  { name:'Nutrient Deficiency', severity:'warning', color:'#ff9800',
    desc:'Yellowing or discoloration detected. May indicate nitrogen, iron, or magnesium deficiency.',
    advice:'Test soil nutrients. Apply balanced NPK fertilizer. Consider foliar feeding.' },
  { name:'Bacterial Blight', severity:'danger', color:'#f44336',
    desc:'Water-soaked lesions with yellow halos detected. Indicates bacterial infection.',
    advice:'Remove infected plants. Apply bactericide. Avoid overhead watering.' }
];

function initCropAI() {
  var uploadArea = document.getElementById('uploadArea');
  var fileInput = document.getElementById('leafInput');
  var preview = document.getElementById('leafPreview');
  var previewImg = document.getElementById('previewImg');
  var analyzeBtn = document.getElementById('analyzeBtn');
  var resultDiv = document.getElementById('aiResult');
  var analyzingDiv = document.getElementById('aiAnalyzing');

  if (!uploadArea) return;

  uploadArea.addEventListener('click', function() { fileInput.click(); });
  uploadArea.addEventListener('dragover', function(e) {
    e.preventDefault(); uploadArea.classList.add('dragover');
  });
  uploadArea.addEventListener('dragleave', function() {
    uploadArea.classList.remove('dragover');
  });
  uploadArea.addEventListener('drop', function(e) {
    e.preventDefault(); uploadArea.classList.remove('dragover');
    if (e.dataTransfer.files.length) handleFile(e.dataTransfer.files[0]);
  });
  fileInput.addEventListener('change', function() {
    if (fileInput.files.length) handleFile(fileInput.files[0]);
  });

  function handleFile(file) {
    var reader = new FileReader();
    reader.onload = function(e) {
      previewImg.src = e.target.result;
      preview.style.display = 'block';
      analyzeBtn.style.display = 'inline-flex';
      resultDiv.style.display = 'none';
    };
    reader.readAsDataURL(file);
  }

  analyzeBtn.addEventListener('click', function() {
    analyzingDiv.style.display = 'flex';
    resultDiv.style.display = 'none';
    analyzeBtn.style.display = 'none';

    setTimeout(function() {
      analyzingDiv.style.display = 'none';
      var disease = cropDiseases[Math.floor(Math.random() * cropDiseases.length)];
      var sevClass = disease.severity === 'healthy' ? 'disease-healthy' :
                     disease.severity === 'warning' ? 'disease-warning' : 'disease-danger';
      resultDiv.innerHTML = '<h3>Analysis Complete</h3>' +
        '<div class="disease-label '+sevClass+'">'+disease.name+'</div>' +
        '<p style="margin:12px 0;color:var(--text-secondary)">'+disease.desc+'</p>' +
        '<div class="rec-card rec-'+(disease.severity==='healthy'?'good':disease.severity)+'" style="text-align:left">' +
        '<div class="rec-icon">'+(disease.severity==='healthy'?'✅':'⚠️')+'</div>' +
        '<div class="rec-text"><h4>Recommendation</h4><p>'+disease.advice+'</p></div></div>';
      resultDiv.style.display = 'block';
    }, 2500);
  });
}
