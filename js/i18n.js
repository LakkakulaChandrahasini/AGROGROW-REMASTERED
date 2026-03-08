/* ===== AQUAGROW – Multilingual Support (i18n) ===== */
const TRANSLATIONS = {
  en: {
    // Nav
    navHome: "Home", navDashboard: "Dashboard", navAnalytics: "Analytics",
    navRecommendations: "Recommendations", navPrediction: "Prediction",
    navCropAI: "AI Crop Detection", navResearch: "Research", navChatbot: "Chatbot",
    // Hero
    heroBadge: "AI-Powered Agriculture",
    heroTitle1: "AQUAGROW",
    heroTitle2: "Smart Agriculture Monitoring",
    heroSubtitle: "Harnessing AI & IoT to empower farmers with real-time water quality monitoring, crop health analysis, and intelligent farming recommendations.",
    heroBtn1: "Open Dashboard", heroBtn2: "Learn More",
    // About
    aboutTitle: "About The Project",
    aboutSubtitle: "How AQUAGROW helps farmers",
    aboutText: "AQUAGROW integrates IoT sensors and artificial intelligence to monitor water quality parameters in real-time. The system provides actionable insights to help farmers optimize irrigation, detect crop diseases early, and make data-driven farming decisions — all through an intuitive, mobile-friendly dashboard.",
    // Features
    featTitle: "Key Features",
    featSubtitle: "Advanced tools for modern farming",
    feat1Title: "Real-time Water Monitoring",
    feat1Desc: "Continuous tracking of pH, temperature, turbidity, EC, and dissolved oxygen levels.",
    feat2Title: "AI Crop Disease Detection",
    feat2Desc: "Upload leaf images for instant plant health analysis using AI algorithms.",
    feat3Title: "Water Quality Prediction",
    feat3Desc: "24-hour predictive analytics using historical trend data and ML models.",
    feat4Title: "Smart Irrigation Advice",
    feat4Desc: "Intelligent recommendations based on real-time soil moisture and weather data.",
    feat5Title: "Farmer Voice Assistant",
    feat5Desc: "Hands-free voice interface using Web Speech API for quick farm queries.",
    feat6Title: "Plant Health Scoring",
    feat6Desc: "Composite health score from 0-100 based on all environmental parameters.",
    // Impact
    impactTitle: "Impact & Results",
    impactSubtitle: "Making agriculture sustainable",
    impact1: "Water Saved", impact2: "Yield Improvement", impact3: "Fertilizer Waste Reduced", impact4: "Energy Efficiency",
    // Dashboard
    dashTitle: "Live Sensor Dashboard",
    dashSubtitle: "Real-time environmental monitoring",
    dashPH: "pH Level", dashTemp: "Temperature", dashTurb: "Turbidity",
    dashEC: "Electrical Conductivity", dashDO: "Dissolved Oxygen", dashSoil: "Soil Moisture",
    systemHealth: "System Health", plantHealth: "Plant Health Score",
    safe: "Safe", warning: "Warning", critical: "Critical",
    // Analytics
    analyticsTitle: "Data Analytics", analyticsSubtitle: "Historical sensor trend analysis",
    // Recommendations
    recTitle: "Smart Recommendations", recSubtitle: "AI-powered farming suggestions based on current data",
    // Prediction
    predTitle: "Water Quality Prediction", predSubtitle: "AI-powered 24-hour forecast",
    current: "Current", predicted24h: "Predicted (24h)", aiPredLabel: "AI Prediction",
    // Crop AI
    cropAITitle: "AI Crop Disease Detection", cropAISubtitle: "Upload a leaf image for instant analysis",
    uploadText: "Drag & drop an image or click to browse", uploadHint: "Supports JPG, PNG formats",
    analyzeBtn: "Analyze with AI", analyzing: "Analyzing leaf pattern...",
    // Chatbot
    chatTitle: "Farmer AI Assistant", chatSubtitle: "Ask me anything about your farm",
    chatPlaceholder: "Ask about water quality, crops...",
    // Research
    resTitle: "Research Documentation", resSubtitle: "Science exhibition research paper",
    resProblem: "Problem Statement", resHypothesis: "Hypothesis",
    resMethodology: "Methodology", resAnalysis: "Data Analysis",
    resResults: "Results", resConclusion: "Conclusion",
    // Weather
    weatherTitle: "Weather Conditions",
    wTemp: "Temperature", wHumidity: "Humidity", wRain: "Rain Chance", wWind: "Wind Speed",
    // Comparison table
    compTitle: "Water Quality Standards Comparison",
    colParameter: "Parameter", colCurrent: "Current Value", colSafeRange: "Safe Range", colStatus: "Status",
    // Footer
    footerText: "AI-Powered Smart Agriculture & Water Quality Monitoring System",
    footerCredit: "Built for National Science Exhibition",
    // Demo
    demoStart: "Start Demo", demoSkip: "Skip",
    demoSlide1Title: "The Problem", demoSlide1Text: "40% of crop yield loss is due to poor water quality and inefficient irrigation practices worldwide.",
    demoSlide2Title: "Our Solution", demoSlide2Text: "AQUAGROW uses AI and IoT sensors to monitor water quality in real-time and provide smart farming recommendations.",
    demoSlide3Title: "Technology", demoSlide3Text: "IoT sensors track pH, temperature, turbidity, EC, and dissolved oxygen. AI models predict trends and detect crop diseases.",
    demoSlide4Title: "Results", demoSlide4Text: "35% water savings, 25% improved crop yield, and 40% reduced fertilizer waste in pilot testing.",
    demoSlide5Title: "Impact", demoSlide5Text: "AQUAGROW promotes sustainable agriculture, reduces resource waste, and empowers farmers with data-driven decisions.",
    // Misc
    excellent: "Excellent", good: "Good", moderate: "Moderate", poor: "Poor",
  },
  ta: {
    navHome: "முகப்பு", navDashboard: "டாஷ்போர்ட்", navAnalytics: "பகுப்பாய்வு",
    navRecommendations: "பரிந்துரைகள்", navPrediction: "கணிப்பு",
    navCropAI: "AI பயிர் கண்டறிதல்", navResearch: "ஆராய்ச்சி", navChatbot: "சாட்பாட்",
    heroBadge: "AI இயங்கும் விவசாயம்",
    heroTitle1: "AQUAGROW", heroTitle2: "ஸ்மார்ட் விவசாய கண்காணிப்பு",
    heroSubtitle: "நீர் தர கண்காணிப்பு, பயிர் ஆரோக்கிய பகுப்பாய்வு மற்றும் புத்திசாலி விவசாய பரிந்துரைகளுடன் விவசாயிகளுக்கு AI & IoT உதவுகிறது.",
    heroBtn1: "டாஷ்போர்டு திற", heroBtn2: "மேலும் அறிக",
    aboutTitle: "திட்டம் பற்றி", aboutSubtitle: "AQUAGROW விவசாயிகளுக்கு எவ்வாறு உதவுகிறது",
    aboutText: "AQUAGROW IoT சென்சார்கள் மற்றும் செயற்கை நுண்ணறிவை ஒருங்கிணைத்து நீர் தர அளவுருக்களை நிகழ்நேரத்தில் கண்காணிக்கிறது.",
    featTitle: "முக்கிய அம்சங்கள்", featSubtitle: "நவீன விவசாயத்திற்கான மேம்பட்ட கருவிகள்",
    feat1Title: "நிகழ்நேர நீர் கண்காணிப்பு", feat1Desc: "pH, வெப்பநிலை, கலங்கல் ஆகியவற்றின் தொடர் கண்காணிப்பு.",
    feat2Title: "AI பயிர் நோய் கண்டறிதல்", feat2Desc: "இலை படங்களை பதிவேற்றி உடனடி பகுப்பாய்வு பெறுங்கள்.",
    feat3Title: "நீர் தர கணிப்பு", feat3Desc: "24 மணி நேர முன்கணிப்பு பகுப்பாய்வு.",
    feat4Title: "ஸ்மார்ட் நீர்ப்பாசன ஆலோசனை", feat4Desc: "மண் ஈரப்பதம் அடிப்படையில் புத்திசாலி பரிந்துரைகள்.",
    feat5Title: "விவசாயி குரல் உதவியாளர்", feat5Desc: "விரைவான விவசாய வினவல்களுக்கான குரல் இடைமுகம்.",
    feat6Title: "தாவர ஆரோக்கிய மதிப்பெண்", feat6Desc: "சுற்றுச்சூழல் அளவுருக்களின் அடிப்படையில் 0-100 மதிப்பெண்.",
    impactTitle: "தாக்கம் & முடிவுகள்", impactSubtitle: "விவசாயத்தை நிலையானதாக ஆக்குதல்",
    impact1: "சேமிக்கப்பட்ட நீர்", impact2: "மகசூல் மேம்பாடு", impact3: "உரக் கழிவு குறைப்பு", impact4: "ஆற்றல் திறன்",
    dashTitle: "நேரடி சென்சார் டாஷ்போர்ட்", dashSubtitle: "நிகழ்நேர சுற்றுச்சூழல் கண்காணிப்பு",
    dashPH: "pH அளவு", dashTemp: "வெப்பநிலை", dashTurb: "கலங்கல்",
    dashEC: "மின் கடத்து", dashDO: "கரைந்த ஆக்சிஜன்", dashSoil: "மண் ஈரப்பதம்",
    systemHealth: "அமைப்பு நிலை", plantHealth: "தாவர ஆரோக்கிய மதிப்பெண்",
    safe: "பாதுகாப்பு", warning: "எச்சரிக்கை", critical: "ஆபத்து",
    analyticsTitle: "தரவு பகுப்பாய்வு", analyticsSubtitle: "வரலாற்று சென்சார் போக்கு பகுப்பாய்வு",
    recTitle: "ஸ்மார்ட் பரிந்துரைகள்", recSubtitle: "AI இயங்கும் விவசாய ஆலோசனைகள்",
    predTitle: "நீர் தர கணிப்பு", predSubtitle: "AI இயங்கும் 24 மணி நேர முன்னறிவிப்பு",
    current: "தற்போது", predicted24h: "கணிப்பு (24 மணி)", aiPredLabel: "AI கணிப்பு",
    cropAITitle: "AI பயிர் நோய் கண்டறிதல்", cropAISubtitle: "உடனடி பகுப்பாய்வுக்கு ஒரு இலை படத்தை பதிவேற்றவும்",
    uploadText: "ஒரு படத்தை இழுத்து விடவும்", uploadHint: "JPG, PNG வடிவங்களை ஆதரிக்கிறது",
    analyzeBtn: "AI உடன் பகுப்பாய்வு", analyzing: "இலை மாதிரியை பகுப்பாய்வு செய்கிறது...",
    chatTitle: "விவசாயி AI உதவியாளர்", chatSubtitle: "உங்கள் பண்ணை பற்றி கேளுங்கள்",
    chatPlaceholder: "நீர் தரம் பற்றி கேளுங்கள்...",
    resTitle: "ஆராய்ச்சி ஆவணம்", resSubtitle: "அறிவியல் கண்காட்சி ஆராய்ச்சிக் கட்டுரை",
    resProblem: "சிக்கல் அறிக்கை", resHypothesis: "கருதுகோள்",
    resMethodology: "வழிமுறை", resAnalysis: "தரவு பகுப்பாய்வு",
    resResults: "முடிவுகள்", resConclusion: "முடிவுரை",
    weatherTitle: "வானிலை நிலைகள்",
    wTemp: "வெப்பநிலை", wHumidity: "ஈரப்பதம்", wRain: "மழை வாய்ப்பு", wWind: "காற்று வேகம்",
    compTitle: "நீர் தர தரநிலை ஒப்பீடு",
    colParameter: "அளவுரு", colCurrent: "தற்போதைய மதிப்பு", colSafeRange: "பாதுகாப்பான வரம்பு", colStatus: "நிலை",
    footerText: "AI இயங்கும் ஸ்மார்ட் விவசாயம் & நீர் தர கண்காணிப்பு அமைப்பு",
    footerCredit: "தேசிய அறிவியல் கண்காட்சிக்காக உருவாக்கப்பட்டது",
    demoStart: "டெமோ தொடங்கு", demoSkip: "தவிர்",
    excellent: "சிறப்பு", good: "நல்ல", moderate: "மிதமான", poor: "மோசம்",
  },
  hi: {
    navHome: "होम", navDashboard: "डैशबोर्ड", navAnalytics: "एनालिटिक्स",
    navRecommendations: "सिफारिशें", navPrediction: "भविष्यवाणी",
    navCropAI: "AI फसल पहचान", navResearch: "शोध", navChatbot: "चैटबॉट",
    heroBadge: "AI संचालित कृषि",
    heroTitle1: "AQUAGROW", heroTitle2: "स्मार्ट कृषि निगरानी",
    heroSubtitle: "जल गुणवत्ता निगरानी, फसल स्वास्थ्य विश्लेषण और बुद्धिमान कृषि सिफारिशों के साथ किसानों को AI & IoT सशक्त बनाना।",
    heroBtn1: "डैशबोर्ड खोलें", heroBtn2: "और जानें",
    aboutTitle: "प्रोजेक्ट के बारे में", aboutSubtitle: "AQUAGROW किसानों की कैसे मदद करता है",
    aboutText: "AQUAGROW IoT सेंसर और कृत्रिम बुद्धिमत्ता को एकीकृत करके जल गुणवत्ता मापदंडों की वास्तविक समय में निगरानी करता है।",
    featTitle: "मुख्य विशेषताएं", featSubtitle: "आधुनिक खेती के लिए उन्नत उपकरण",
    feat1Title: "वास्तविक समय जल निगरानी", feat1Desc: "pH, तापमान, मैलापन की निरंतर ट्रैकिंग।",
    feat2Title: "AI फसल रोग पहचान", feat2Desc: "तत्काल विश्लेषण के लिए पत्ती की छवियाँ अपलोड करें।",
    feat3Title: "जल गुणवत्ता भविष्यवाणी", feat3Desc: "24 घंटे का पूर्वानुमान विश्लेषण।",
    feat4Title: "स्मार्ट सिंचाई सलाह", feat4Desc: "मिट्टी की नमी के आधार पर बुद्धिमान सिफारिशें।",
    feat5Title: "किसान आवाज सहायक", feat5Desc: "त्वरित कृषि प्रश्नों के लिए आवाज इंटरफ़ेस।",
    feat6Title: "पौधा स्वास्थ्य स्कोर", feat6Desc: "पर्यावरणीय मापदंडों के आधार पर 0-100 स्कोर।",
    impactTitle: "प्रभाव & परिणाम", impactSubtitle: "कृषि को टिकाऊ बनाना",
    impact1: "जल बचत", impact2: "उपज सुधार", impact3: "उर्वरक अपशिष्ट में कमी", impact4: "ऊर्जा दक्षता",
    dashTitle: "लाइव सेंसर डैशबोर्ड", dashSubtitle: "वास्तविक समय पर्यावरण निगरानी",
    dashPH: "pH स्तर", dashTemp: "तापमान", dashTurb: "मैलापन",
    dashEC: "विद्युत चालकता", dashDO: "घुलित ऑक्सीजन", dashSoil: "मिट्टी की नमी",
    systemHealth: "सिस्टम स्वास्थ्य", plantHealth: "पौधा स्वास्थ्य स्कोर",
    safe: "सुरक्षित", warning: "चेतावनी", critical: "गंभीर",
    analyticsTitle: "डेटा एनालिटिक्स", analyticsSubtitle: "ऐतिहासिक सेंसर प्रवृत्ति विश्लेषण",
    recTitle: "स्मार्ट सिफारिशें", recSubtitle: "AI संचालित कृषि सुझाव",
    predTitle: "जल गुणवत्ता भविष्यवाणी", predSubtitle: "AI संचालित 24 घंटे का पूर्वानुमान",
    current: "वर्तमान", predicted24h: "भविष्यवाणी (24 घंटे)", aiPredLabel: "AI भविष्यवाणी",
    cropAITitle: "AI फसल रोग पहचान", cropAISubtitle: "तुरंत विश्लेषण के लिए एक पत्ती की छवि अपलोड करें",
    uploadText: "एक छवि खींचें और छोड़ें", uploadHint: "JPG, PNG प्रारूप समर्थित",
    analyzeBtn: "AI से विश्लेषण करें", analyzing: "पत्ती पैटर्न का विश्लेषण...",
    chatTitle: "किसान AI सहायक", chatSubtitle: "अपने खेत के बारे में कुछ भी पूछें",
    chatPlaceholder: "जल गुणवत्ता के बारे में पूछें...",
    resTitle: "शोध प्रलेखन", resSubtitle: "विज्ञान प्रदर्शनी शोध पत्र",
    resProblem: "समस्या कथन", resHypothesis: "परिकल्पना",
    resMethodology: "कार्यप्रणाली", resAnalysis: "डेटा विश्लेषण",
    resResults: "परिणाम", resConclusion: "निष्कर्ष",
    weatherTitle: "मौसम की स्थिति",
    wTemp: "तापमान", wHumidity: "आर्द्रता", wRain: "बारिश की संभावना", wWind: "हवा की गति",
    compTitle: "जल गुणवत्ता मानक तुलना",
    colParameter: "पैरामीटर", colCurrent: "वर्तमान मान", colSafeRange: "सुरक्षित सीमा", colStatus: "स्थिति",
    footerText: "AI संचालित स्मार्ट कृषि & जल गुणवत्ता निगरानी प्रणाली",
    footerCredit: "राष्ट्रीय विज्ञान प्रदर्शनी के लिए निर्मित",
    demoStart: "डेमो शुरू करें", demoSkip: "छोड़ें",
    excellent: "उत्कृष्ट", good: "अच्छा", moderate: "मध्यम", poor: "खराब",
  },
  te: {
    navHome: "హోమ్", navDashboard: "డాష్‌బోర్డ్", navAnalytics: "విశ్లేషణలు",
    navRecommendations: "సిఫార్సులు", navPrediction: "అంచనా",
    navCropAI: "AI పంట గుర్తింపు", navResearch: "పరిశోధన", navChatbot: "చాట్‌బాట్",
    heroBadge: "AI ఆధారిత వ్యవసాయం",
    heroTitle1: "AQUAGROW", heroTitle2: "స్మార్ట్ వ్యవసాయ పర్యవేక్షణ",
    heroSubtitle: "నీటి నాణ్యత పర్యవేక్షణ, పంట ఆరోగ్య విశ్లేషణ మరియు తెలివైన వ్యవసాయ సిఫార్సులతో రైతులను AI & IoT శక్తివంతం చేస్తుంది.",
    heroBtn1: "డాష్‌బోర్డ్ తెరువు", heroBtn2: "మరింత తెలుసుకోండి",
    aboutTitle: "ప్రాజెక్ట్ గురించి", aboutSubtitle: "AQUAGROW రైతులకు ఎలా సహాయపడుతుంది",
    aboutText: "AQUAGROW IoT సెన్సార్లు మరియు కృత్రిమ మేధస్సును ఏకీకృతం చేసి నీటి నాణ్యత పరామితులను నిజ సమయంలో పర్యవేక్షిస్తుంది.",
    featTitle: "ముఖ్య లక్షణాలు", featSubtitle: "ఆధునిక వ్యవసాయం కొరకు అధునాతన సాధనాలు",
    feat1Title: "నిజ సమయ నీటి పర్యవేక్షణ", feat1Desc: "pH, ఉష్ణోగ్రత, టర్బిడిటీ యొక్క నిరంతర ట్రాకింగ్.",
    feat2Title: "AI పంట వ్యాధి గుర్తింపు", feat2Desc: "తక్షణ విశ్లేషణ కోసం ఆకుల చిత్రాలను అప్‌లోడ్ చేయండి.",
    feat3Title: "నీటి నాణ్యత అంచనా", feat3Desc: "24 గంటల ముందస్తు విశ్లేషణ.",
    feat4Title: "స్మార్ట్ నీటిపారుదల సలహా", feat4Desc: "నేల తేమ ఆధారంగా తెలివైన సిఫార్సులు.",
    feat5Title: "రైతు వాయిస్ అసిస్టెంట్", feat5Desc: "వేగవంతమైన వ్యవసాయ ప్రశ్నల కోసం వాయిస్ ఇంటర్‌ఫేస్.",
    feat6Title: "మొక్క ఆరోగ్య స్కోరు", feat6Desc: "పర్యావరణ పరామితుల ఆధారంగా 0-100 స్కోరు.",
    impactTitle: "ప్రభావం & ఫలితాలు", impactSubtitle: "వ్యవసాయాన్ని స్థిరంగా చేయడం",
    impact1: "నీటి ఆదా", impact2: "దిగుబడి మెరుగుదల", impact3: "ఎరువు వ్యర్ధం తగ్గింపు", impact4: "శక్తి సామర్థ్యం",
    dashTitle: "లైవ్ సెన్సార్ డాష్‌బోర్డ్", dashSubtitle: "నిజ సమయ పర్యావరణ పర్యవేక్షణ",
    dashPH: "pH స్థాయి", dashTemp: "ఉష్ణోగ్రత", dashTurb: "టర్బిడిటీ",
    dashEC: "విద్యుత్ వాహకత", dashDO: "కరిగిన ఆక్సిజన్", dashSoil: "నేల తేమ",
    systemHealth: "సిస్టమ్ ఆరోగ్యం", plantHealth: "మొక్క ఆరోగ్య స్కోరు",
    safe: "సురక్షితం", warning: "హెచ్చరిక", critical: "ప్రమాదకరం",
    analyticsTitle: "డేటా విశ్లేషణలు", analyticsSubtitle: "చారిత్రక సెన్సార్ ధోరణి విశ్లేషణ",
    recTitle: "స్మార్ట్ సిఫార్సులు", recSubtitle: "AI ఆధారిత వ్యవసాయ సూచనలు",
    predTitle: "నీటి నాణ్యత అంచనా", predSubtitle: "AI ఆధారిత 24 గంటల అంచనా",
    current: "ప్రస్తుతం", predicted24h: "అంచనా (24 గం)", aiPredLabel: "AI అంచనా",
    cropAITitle: "AI పంట వ్యాధి గుర్తింపు", cropAISubtitle: "తక్షణ విశ్లేషణ కోసం ఆకు చిత్రాన్ని అప్‌లోడ్ చేయండి",
    uploadText: "చిత్రాన్ని లాగి వదలండి", uploadHint: "JPG, PNG ఫార్మాట్‌లు మద్దతు",
    analyzeBtn: "AI తో విశ్లేషించు", analyzing: "ఆకు నమూనాను విశ్లేషిస్తోంది...",
    chatTitle: "రైతు AI అసిస్టెంట్", chatSubtitle: "మీ పొలం గురించి ఏదైనా అడగండి",
    chatPlaceholder: "నీటి నాణ్యత గురించి అడగండి...",
    resTitle: "పరిశోధన డాక్యుమెంటేషన్", resSubtitle: "సైన్స్ ఎగ్జిబిషన్ పరిశోధన పత్రం",
    resProblem: "సమస్య వివరణ", resHypothesis: "పరికల్పన",
    resMethodology: "పద్ధతి", resAnalysis: "డేటా విశ్లేషణ",
    resResults: "ఫలితాలు", resConclusion: "ముగింపు",
    weatherTitle: "వాతావరణ పరిస్థితులు",
    wTemp: "ఉష్ణోగ్రత", wHumidity: "తేమ", wRain: "వర్షం అవకాశం", wWind: "గాలి వేగం",
    compTitle: "నీటి నాణ్యత ప్రమాణాల పోలిక",
    colParameter: "పరామితి", colCurrent: "ప్రస్తుత విలువ", colSafeRange: "సురక్షిత పరిధి", colStatus: "స్థితి",
    footerText: "AI ఆధారిత స్మార్ట్ వ్యవసాయం & నీటి నాణ్యత పర్యవేక్షణ వ్యవస్థ",
    footerCredit: "జాతీయ సైన్స్ ఎగ్జిబిషన్ కోసం నిర్మించబడింది",
    demoStart: "డెమో ప్రారంభించు", demoSkip: "దాటవేయి",
    excellent: "అద్భుతం", good: "మంచి", moderate: "మధ్యస్థం", poor: "తక్కువ",
  }
};

let currentLang = localStorage.getItem('aquagrow-lang') || 'en';

function t(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.en[key] || key;
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('aquagrow-lang', lang);
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = t(key);
    } else {
      el.textContent = t(key);
    }
  });
  // Update lang selector
  const sel = document.getElementById('langSelect');
  if (sel) sel.value = lang;
}

function initI18n() {
  const sel = document.getElementById('langSelect');
  if (sel) {
    sel.value = currentLang;
    sel.addEventListener('change', e => setLanguage(e.target.value));
  }
  setLanguage(currentLang);
}
