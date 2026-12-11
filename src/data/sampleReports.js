export const SUPPORTED_LANGUAGES = [
  {
    code: 'kn',
    name: 'Kannada',
    nativeName: 'ಕನ್ನಡ',
    regionNote: 'Karnataka, India',
  },
  {
    code: 'hi',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    regionNote: 'India',
  },
  {
    code: 'ta',
    name: 'Tamil',
    nativeName: 'தமிழ்',
    regionNote: 'Tamil Nadu, India',
  },
  {
    code: 'te',
    name: 'Telugu',
    nativeName: 'తెలుగు',
    regionNote: 'Andhra Pradesh & Telangana',
  },
  {
    code: 'es',
    name: 'Spanish',
    nativeName: 'Español',
    regionNote: 'International',
  },
];

export const UI_TRANSLATIONS = {
  kn: {
    reportTitle: 'ಸಂಪೂರ್ಣ ರಕ್ತ ಪರೀಕ್ಷೆ ಮತ್ತು ಆರೋಗ್ಯ ವರದಿ (ಮಾದರಿ ದತ್ತಾಂಶ)',
    summaryHeading: 'ಸರಳ ಆರೋಗ್ಯ ವರದಿ ಸಾರಾಂಶ',
    disclaimer:
      'ಸೂಚನೆ: ಇದು ಕೇವಲ ಶೈಕ್ಷಣಿಕ ಮತ್ತು ಮಾಹಿತಿ ಉದ್ದೇಶಕ್ಕಾಗಿ ಮಾತ್ರ. ಇದು ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವಲ್ಲ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ವರದಿಯನ್ನು ಅರ್ಹ ವೈದ್ಯರೊಂದಿಗೆ ಪರಿಶೀಲಿಸಿ.',
    statusLabels: {
      'Within Range': 'ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿಯಲ್ಲಿದೆ (Within Range)',
      High: 'ಹೆಚ್ಚಾಗಿದೆ (High)',
      Low: 'ಕಡಿಮೆಯಾಗಿದೆ (Low)',
    },
  },
  hi: {
    reportTitle: 'संपूर्ण रक्त और स्वास्थ्य परीक्षण रिपोर्ट (नमूना डेटा)',
    summaryHeading: 'सरल स्वास्थ्य रिपोर्ट सारांश',
    disclaimer:
      'सूचना: यह केवल शैक्षिक और सामान्य जानकारी के लिए है। यह कोई चिकित्सीय निदान नहीं है। कृपया अपनी रिपोर्ट किसी योग्य डॉक्टर को दिखाएं।',
    statusLabels: {
      'Within Range': 'सामान्य सीमा में (Within Range)',
      High: 'अधिक (High)',
      Low: 'कम (Low)',
    },
  },
  ta: {
    reportTitle: 'முழு இரத்த மற்றும் ஆரோக்கிய பரிசோதனை அறிக்கை (மாதிரி தரவு)',
    summaryHeading: 'எளிய ஆரோக்கிய அறிக்கை சுருக்கம்',
    disclaimer:
      'குறிப்பு: இது கல்வி மற்றும் பொது தகவலுக்காக மட்டுமே. இது மருத்துவ நோய் கண்டறிதல் அல்ல. தயவுசெய்து தகுதியான மருத்துவரை அணுகவும்.',
    statusLabels: {
      'Within Range': 'சாதாரண அளவில் உள்ளது (Within Range)',
      High: 'அதிகம் (High)',
      Low: 'குறைவு (Low)',
    },
  },
  te: {
    reportTitle: 'సంపూర్ణ రక్త మరియు ఆరోగ్య పరీక్ష నివేదిక (నమూనా డేటా)',
    summaryHeading: 'సులభమైన ఆరోగ్య నివేదిక సారాంశం',
    disclaimer:
      'గమనిక: ఇది కేవలం విద్యా మరియు సాధారణ సమాచారం కోసం మాత్రమే. ఇది వైద్య నిర్ధారణ కాదు. దయచేసి అర్హత కలిగిన వైద్యుడిని సంప్రదించండి.',
    statusLabels: {
      'Within Range': 'సాధారణ పరిధిలో ఉంది (Within Range)',
      High: 'ఎక్కువ (High)',
      Low: 'తక్కువ (Low)',
    },
  },
  es: {
    reportTitle: 'Informe Completo de Análisis de Sangre y Salud (Datos de Muestra)',
    summaryHeading: 'Resumen Sencillo del Informe',
    disclaimer:
      'Aviso: Esta información es solo para fines educativos y orientativos. No constituye un diagnóstico médico. Consulte siempre con un profesional de la salud.',
    statusLabels: {
      'Within Range': 'Dentro del rango (Within Range)',
      High: 'Alto (High)',
      Low: 'Bajo (Low)',
    },
  },
};

export const SAMPLE_REPORTS = [
  {
    id: 'cbc-metabolic',
    title: 'Sample Routine Blood & Metabolic Panel',
    isSample: true,
    patientLabel: 'Sample Patient Profile #101 (Demo)',
    reportDate: 'Sample Report — Reference Dataset A',
    labName: 'Sample Diagnostic Laboratory',
    summaryOverview: {
      en: 'This sample routine checkup includes 6 common blood tests. Four test values are within the standard reference range, while Fasting Blood Glucose is higher than the reference range and Hemoglobin is slightly below the reference range. Please discuss any out-of-range numbers with a qualified doctor.',
      kn: 'ಈ ಮಾದರಿ ಆರೋಗ್ಯ ತಪಾಸಣೆಯಲ್ಲಿ 6 ಸಾಮಾನ್ಯ ರಕ್ತ ಪರೀಕ್ಷೆಗಳು ಸೇರಿವೆ. ನಾಲ್ಕು ಪರೀಕ್ಷಾ ಮೌಲ್ಯಗಳು ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿಯಲ್ಲಿವೆ. ಉಪವಾಸದ ರಕ್ತದ ಸಕ್ಕರೆ ಪ್ರಮಾಣವು ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿಗಿಂತ ಹೆಚ್ಚಾಗಿದೆ ಮತ್ತು ಹಿಮೋಗ್ಲೋಬಿನ್ ಮಟ್ಟವು ಸ್ವಲ್ಪ ಕಡಿಮೆಯಾಗಿದೆ. ವ್ಯಾಪ್ತಿಯ ಹೊರಗಿರುವ ಮೌಲ್ಯಗಳ ಬಗ್ಗೆ ದಯವಿಟ್ಟು ವೈದ್ಯರೊಂದಿಗೆ ಚರ್ಚಿಸಿ.',
      hi: 'इस नमूना नियमित जांच में 6 सामान्य रक्त परीक्षण शामिल हैं। चार परीक्षण मान सामान्य संदर्भ सीमा के भीतर हैं, जबकि खाली पेट रक्त शर्करा (फास्टिंग ग्लूकोज) सामान्य सीमा से अधिक है और हीमोग्लोबिन का स्तर थोड़ा कम है। सीमा से बाहर के किसी भी मान के बारे में कृपया डॉक्टर से परामर्श करें।',
      ta: 'இந்த மாதிரி பரிசோதனையில் 6 பொதுவான இரத்தப் பரிசோதனைகள் உள்ளன. நான்கு மதிப்புகள் சாதாரண வரம்பிற்குள் உள்ளன. வெறும் வயிற்று இரத்த சர்க்கரை அளவு வரம்பை விட அதிகமாகவும், ஹீமோகுளோபின் அளவு சற்று குறைவாகவும் உள்ளது. வரம்பிற்கு வெளியே உள்ள அளவுகளை மருத்துவரிடம் காட்டவும்.',
      te: 'ఈ నమూనా ఆరోగ్య పరీక్షలో 6 సాధారణ రక్త పరీక్షలు ఉన్నాయి. నాలుగు విలువలు సాధారణ పరిధిలో ఉన్నాయి, కానీ ఫాస్టింగ్ బ్లడ్ గ్లూకోజ్ సాధారణ పరిధి కంటే ఎక్కువగా ఉంది మరియు హీమోగ్లోబిన్ కొద్దిగా తక్కువగా ఉంది. పరిధి దాటిన విలువల గురించి దయచేసి వైద్యుడిని సంప్రదించండి.',
      es: 'Este chequeo de muestra incluye 6 análisis de sangre comunes. Cuatro valores están dentro del rango de referencia estándar, mientras que la glucosa en ayunas está por encima del rango y la hemoglobina está ligeramente por debajo. Consulte cualquier resultado fuera de rango con un médico calificado.',
    },
    tests: [
      {
        id: 'hemoglobin',
        name: 'Hemoglobin (Hb)',
        category: 'Complete Blood Count',
        value: '11.4',
        unit: 'g/dL',
        referenceRange: '12.0 - 15.5 g/dL',
        status: 'Low',
        simpleEnglish:
          'Hemoglobin is a protein inside red blood cells that carries oxygen from your lungs to the rest of your body. Your sample value (11.4 g/dL) is slightly below the typical reference range of 12.0 - 15.5 g/dL. A healthcare provider can explain what this means for you personally.',
        translations: {
          kn: 'ಹಿಮೋಗ್ಲೋಬಿನ್ ಎಂಬುದು ಕೆಂಪು ರಕ್ತ ಕಣಗಳಲ್ಲಿರುವ ಒಂದು ಪ್ರೋಟೀನ್ ಆಗಿದ್ದು, ಇದು ಶ್ವಾಸಕೋಶದಿಂದ ದೇಹದ ಎಲ್ಲಾ ಭಾಗಗಳಿಗೆ ಆಮ್ಲಜನಕವನ್ನು ಸಾಗಿಸುತ್ತದೆ. ಈ ಮಾದರಿ ಮೌಲ್ಯವು (11.4 g/dL) ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿಯಾದ 12.0 - 15.5 g/dL ಗಿಂತ ಸ್ವಲ್ಪ ಕಡಿಮೆಯಿದೆ. ಇದರ ನಿಖರ ಅರ್ಥವನ್ನು ತಿಳಿಯಲು ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
          hi: 'हीमोग्लोबिन लाल रक्त कोशिकाओं में पाया जाने वाला एक प्रोटीन है जो फेफड़ों से पूरे शरीर में ऑक्सीजन पहुंचाता है। यह नमूना मान (11.4 g/dL) सामान्य सीमा 12.0 - 15.5 g/dL से थोड़ा कम है। आपकी स्थिति के अनुसार इसका सही अर्थ डॉक्टर ही बता सकते हैं।',
          ta: 'ஹீமோகுளோபின் என்பது சிவப்பு இரத்த அணுக்களில் உள்ள ஒரு புரதமாகும், இது நுரையீரலில் இருந்து உடலின் மற்ற பகுதிகளுக்கு ஆக்ஸிஜனை எடுத்துச் செல்கிறது. இந்த மாதிரி அளவு (11.4 g/dL) சாதாரண வரம்பான 12.0 - 15.5 g/dL விட சற்று குறைவாக உள்ளது.',
          te: 'హీమోగ్లోబిన్ అనేది ఎర్ర రక్త కణాలలో ఉండే ఒక ప్రోటీన్, ఇది ఊపిరితిత్తుల నుండి శరీరంలోని అన్ని భాగాలకు ఆక్సిజన్‌ను తీసుకువెళుతుంది. ఈ నమూనా విలువ (11.4 g/dL) సాధారణ పరిధి 12.0 - 15.5 g/dL కంటే కొద్దిగా తక్కువగా ఉంది.',
          es: 'La hemoglobina es una proteína en los glóbulos rojos que transporta oxígeno desde los pulmones al resto del cuerpo. Este valor de muestra (11.4 g/dL) está ligeramente por debajo del rango típico de 12.0 - 15.5 g/dL.',
        },
      },
      {
        id: 'wbc',
        name: 'White Blood Cell (WBC) Count',
        category: 'Complete Blood Count',
        value: '6,800',
        unit: 'cells/µL',
        referenceRange: '4,000 - 11,000 cells/µL',
        status: 'Within Range',
        simpleEnglish:
          'White blood cells are part of your body’s immune system and help defend against infections. Your sample value (6,800 cells/µL) falls comfortably within the normal reference range.',
        translations: {
          kn: 'ಬಿಳಿ ರಕ್ತ ಕಣಗಳು (WBC) ನಿಮ್ಮ ದೇಹದ ರೋಗನಿರೋಧಕ ಶಕ್ತಿಯ ಭಾಗವಾಗಿದ್ದು, ಸೋಂಕುಗಳ ವಿರುದ್ಧ ಹೋರಾಡಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ. ಈ ಮಾದರಿ ಮೌಲ್ಯವು (6,800 cells/µL) ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿಯ ಒಳಗಿದೆ.',
          hi: 'श्वेत रक्त कोशिकाएं (WBC) आपके शरीर की प्रतिरक्षा प्रणाली का हिस्सा हैं और संक्रमण से लड़ने में मदद करती हैं। यह नमूना मान (6,800 cells/µL) सामान्य संदर्भ सीमा के भीतर है।',
          ta: 'வெள்ளை இரத்த அணுக்கள் (WBC) உடலின் நோய் எதிர்ப்பு மண்டலத்தின் ஒரு பகுதியாகும், இவை தொற்றுநோய்களை எதிர்த்துப் போராட உதவுகின்றன. இந்த மாதிரி அளவு (6,800 cells/µL) சாதாரண வரம்பிற்குள் உள்ளது.',
          te: 'తెల్ల రక్త కణాలు (WBC) మీ శరీర రోగనిరోధక వ్యవస్థలో భాగం మరియు ఇన్ఫెక్షన్లతో పోరాడటానికి సహాయపడతాయి. ఈ నమూనా విలువ (6,800 cells/µL) సాధారణ పరిధిలో ఉంది.',
          es: 'Los glóbulos blancos forman parte del sistema inmunológico y ayudan a defender el cuerpo contra infecciones. Este valor de muestra (6,800 cells/µL) está dentro del rango normal.',
        },
      },
      {
        id: 'platelets',
        name: 'Platelet Count',
        category: 'Complete Blood Count',
        value: '245,000',
        unit: '/µL',
        referenceRange: '150,000 - 450,000 /µL',
        status: 'Within Range',
        simpleEnglish:
          'Platelets are tiny blood cell fragments that help your blood clot properly to stop bleeding after a cut or injury. Your sample result (245,000 /µL) is within the standard reference range.',
        translations: {
          kn: 'ಪ್ಲೇಟ್‌ಲೆಟ್‌ಗಳು ಸಣ್ಣ ರಕ್ತ ಕಣಗಳಾಗಿದ್ದು, ಗಾಯವಾದಾಗ ರಕ್ತ ಹೆಪ್ಪುಗಟ್ಟಲು ಮತ್ತು ರಕ್ತಸ್ರಾವವನ್ನು ತಡೆಯಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ. ಈ ಮಾದರಿ ಫಲಿತಾಂಶವು (245,000 /µL) ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿಯಲ್ಲಿದೆ.',
          hi: 'प्लेटलेट्स छोटे रक्त कण होते हैं जो चोट लगने पर रक्तस्राव को रोकने के लिए खून का थक्का जमाने में मदद करते हैं। यह नमूना मान (245,000 /µL) सामान्य सीमा के भीतर है।',
          ta: 'பிளேட்லெட்டுகள் என்பவை காயம் ஏற்படும்போது இரத்தம் உறைவதற்கு உதவும் சிறிய இரத்த அணுக்களாகும். இந்த மாதிரி அளவு (245,000 /µL) சாதாரண வரம்பிற்குள் உள்ளது.',
          te: 'ప్లేట్‌లెట్లు అనేవి గాయం అయినప్పుడు రక్తస్రావాన్ని ఆపడానికి రక్తం గడ్డకట్టడంలో సహాయపడే చిన్న రక్త కణాలు. ఈ నమూనా విలువ (245,000 /µL) సాధారణ పరిధిలో ఉంది.',
          es: 'Las plaquetas son pequeños fragmentos celulares que ayudan a coagular la sangre para detener el sangrado. Este valor de muestra (245,000 /µL) se encuentra dentro del rango estándar.',
        },
      },
      {
        id: 'fasting-glucose',
        name: 'Fasting Blood Glucose',
        category: 'Blood Sugar',
        value: '134',
        unit: 'mg/dL',
        referenceRange: '70 - 99 mg/dL',
        status: 'High',
        simpleEnglish:
          'Fasting blood glucose measures the amount of sugar (glucose) in your blood after not eating for at least 8 hours. Your sample value (134 mg/dL) is above the reference range (70 - 99 mg/dL). Please consult a doctor to review this result.',
        translations: {
          kn: 'ಉಪವಾಸದ ರಕ್ತದ ಗ್ಲೂಕೋಸ್ ಪರೀಕ್ಷೆಯು ಕನಿಷ್ಠ 8 ಗಂಟೆಗಳ ಕಾಲ ಆಹಾರ ಸೇವಿಸದ ನಂತರ ರಕ್ತದಲ್ಲಿನ ಸಕ್ಕರೆ ಪ್ರಮಾಣವನ್ನು ಅಳೆಯುತ್ತದೆ. ಈ ಮಾದರಿ ಮೌಲ್ಯವು (134 mg/dL) ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿಯಾದ 70 - 99 mg/dL ಗಿಂತ ಹೆಚ್ಚಾಗಿದೆ. ದಯವಿಟ್ಟು ವೈದ್ಯರನ್ನು ಭೇಟಿಯಾಗಿ.',
          hi: 'फास्टिंग ब्लड ग्लूकोज कम से कम 8 घंटे बिना कुछ खाए रहने के बाद रक्त में शर्करा (शुगर) की मात्रा को मापता है। यह नमूना मान (134 mg/dL) सामान्य सीमा (70 - 99 mg/dL) से अधिक है। कृपया इस परिणाम के लिए डॉक्टर से सलाह लें।',
          ta: 'வெறும் வயிற்று இரத்த குளுக்கோஸ் என்பது குறைந்தது 8 மணி நேரம் உணவு உண்ணாமல் இருந்த பிறகு இரத்தத்தில் உள்ள சர்க்கரையின் அளவை அளவிடுகிறது. இந்த மாதிரி அளவு (134 mg/dL) சாதாரண வரம்பான 70 - 99 mg/dL விட அதிகமாக உள்ளது.',
          te: 'ఫాస్టింగ్ బ్లడ్ గ్లూకోజ్ కనీసం 8 గంటలు ఆహారం తీసుకోకుండా ఉన్న తర్వాత రక్తంలోని చక్కెర స్థాయిని కొలుస్తుంది. ఈ నమూనా విలువ (134 mg/dL) సాధారణ పరిధి (70 - 99 mg/dL) కంటే ఎక్కువగా ఉంది. దయచేసి వైద్యుడిని సంప్రదించండి.',
          es: 'La glucosa en ayunas mide el nivel de azúcar en la sangre después de al menos 8 horas sin comer. Este valor de muestra (134 mg/dL) está por encima del rango de referencia (70 - 99 mg/dL). Consulte con su médico.',
        },
      },
      {
        id: 'total-cholesterol',
        name: 'Total Cholesterol',
        category: 'Lipid Profile',
        value: '182',
        unit: 'mg/dL',
        referenceRange: 'Below 200 mg/dL',
        status: 'Within Range',
        simpleEnglish:
          'Total cholesterol measures the overall amount of cholesterol (a waxy, fat-like substance) circulating in your blood. Your sample value (182 mg/dL) is within the desirable reference range.',
        translations: {
          kn: 'ಒಟ್ಟು ಕೊಲೆಸ್ಟ್ರಾಲ್ ಪರೀಕ್ಷೆಯು ನಿಮ್ಮ ರಕ್ತದಲ್ಲಿ ಸಂಚರಿಸುವ ಕೊಬ್ಬಿನಂಶದ ಒಟ್ಟು ಪ್ರಮಾಣವನ್ನು ತೋರಿಸುತ್ತದೆ. ಈ ಮಾದರಿ ಮೌಲ್ಯವು (182 mg/dL) ಸಾಮಾನ್ಯ ಮತ್ತು ಅಪೇಕ್ಷಣೀಯ ವ್ಯಾಪ್ತಿಯ ಒಳಗಿದೆ.',
          hi: 'कुल कोलेस्ट्रॉल (Total Cholesterol) आपके रक्त में मौजूद वसा जैसे पदार्थ की कुल मात्रा को मापता है। यह नमूना मान (182 mg/dL) सामान्य और वांछनीय सीमा के भीतर है।',
          ta: 'மொத்த கொலஸ்ட்ரால் என்பது உங்கள் இரத்தத்தில் உள்ள கொழுப்பு போன்ற பொருளின் மொத்த அளவை அளவிடுகிறது. இந்த மாதிரி அளவு (182 mg/dL) சாதாரண வரம்பிற்குள் உள்ளது.',
          te: 'టోటల్ కొలెస్ట్రాల్ మీ రక్తంలో ఉన్న కొవ్వు పదార్థం యొక్క మొత్తం పరిమాణాన్ని కొలుస్తుంది. ఈ నమూనా విలువ (182 mg/dL) సాధారణ పరిధిలో ఉంది.',
          es: 'El colesterol total mide la cantidad general de colesterol en la sangre. Este valor de muestra (182 mg/dL) se encuentra dentro del rango deseable.',
        },
      },
      {
        id: 'creatinine',
        name: 'Serum Creatinine',
        category: 'Kidney Function',
        value: '0.9',
        unit: 'mg/dL',
        referenceRange: '0.6 - 1.2 mg/dL',
        status: 'Within Range',
        simpleEnglish:
          'Creatinine is a normal waste product created by daily muscle activity and filtered out of the blood by the kidneys. Your sample value (0.9 mg/dL) is within the normal reference range.',
        translations: {
          kn: 'ಕ್ರಿಯೇಟಿನೈನ್ ಎಂಬುದು ಸ್ನಾಯುಗಳ ಚಟುವಟಿಕೆಯಿಂದ ಉಂಟಾಗುವ ಸಾಮಾನ್ಯ ತ್ಯಾಜ್ಯ ಪದಾರ್ಥವಾಗಿದ್ದು, ಮೂತ್ರಪಿಂಡಗಳು ಇದನ್ನು ರಕ್ತದಿಂದ ಶೋಧಿಸುತ್ತವೆ. ಈ ಮಾದರಿ ಮೌಲ್ಯವು (0.9 mg/dL) ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿಯಲ್ಲಿದೆ.',
          hi: 'क्रिएटिनिन मांसपेशियों की सामान्य गतिविधि से बनने वाला एक अपशिष्ट पदार्थ है, जिसे गुर्दे (किडनी) रक्त से छानकर बाहर निकालते हैं। यह नमूना मान (0.9 mg/dL) सामान्य सीमा के भीतर है।',
          ta: 'கிரியேட்டினின் என்பது தசைகளின் செயல்பாட்டால் உருவாகும் ஒரு கழிவுப்பொருளாகும், இதை சிறுநீரகங்கள் இரத்தத்திலிருந்து வடிகட்டுகின்றன. இந்த மாதிரி அளவு (0.9 mg/dL) சாதாரண வரம்பிற்குள் உள்ளது.',
          te: 'క్రియాటినిన్ అనేది కండరాల పనితీరు వల్ల ఏర్పడే సాధారణ వ్యర్థ పదార్థం, దీనిని మూత్రపిండాలు రక్తం నుండి వడపోస్తాయి. ఈ నమూనా విలువ (0.9 mg/dL) సాధారణ పరిధిలో ఉంది.',
          es: 'La creatinina es un producto de desecho normal de la actividad muscular que los riñones filtran de la sangre. Este valor de muestra (0.9 mg/dL) está dentro del rango normal.',
        },
      },
    ],
  },
  {
    id: 'thyroid-vitamin',
    title: 'Sample Thyroid & Vitamin Panel',
    isSample: true,
    patientLabel: 'Sample Patient Profile #102 (Demo)',
    reportDate: 'Sample Report — Reference Dataset B',
    labName: 'Sample Preventive Health Lab',
    summaryOverview: {
      en: 'This sample preventive panel includes 4 common wellness markers. Two tests are within the reference range, Vitamin D is below the reference range, and TSH is above the reference range. A healthcare professional can help interpret these values in context.',
      kn: 'ಈ ಮಾದರಿ ತಪಾಸಣೆಯಲ್ಲಿ 4 ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ ಪರೀಕ್ಷೆಗಳಿವೆ. ಎರಡು ಮೌಲ್ಯಗಳು ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿಯಲ್ಲಿವೆ, ವಿಟಮಿನ್ ಡಿ ಮಟ್ಟವು ವ್ಯಾಪ್ತಿಗಿಂತ ಕಡಿಮೆಯಿದೆ ಮತ್ತು TSH ಮಟ್ಟವು ವ್ಯಾಪ್ತಿಗಿಂತ ಹೆಚ್ಚಾಗಿದೆ. ದಯವಿಟ್ಟು ವೈದ್ಯರ ಸಲಹೆ ಪಡೆಯಿರಿ.',
      hi: 'इस नमूना जांच पैनल में 4 सामान्य स्वास्थ्य परीक्षण शामिल हैं। दो मान सामान्य सीमा के भीतर हैं, विटामिन डी सीमा से कम है और TSH सीमा से अधिक है। कृपया डॉक्टर से इन परिणामों की समीक्षा करवाएं।',
      ta: 'இந்த மாதிரி பரிசோதனையில் 4 ஆரோக்கிய குறியீடுகள் உள்ளன. இரண்டு மதிப்புகள் சாதாரண வரம்பில் உள்ளன, வைட்டமின் D குறைவாகவும் TSH அதிகமாகவும் உள்ளது. மருத்துவரை அணுகி ஆலோசனை பெறவும்.',
      te: 'ఈ నమూనా పరీక్షలో 4 ఆరోగ్య సూచికలు ఉన్నాయి. రెండు విలువలు సాధారణ పరిధిలో ఉన్నాయి, విటమిన్ D తక్కువగా మరియు TSH ఎక్కువగా ఉన్నాయి. దయచేసి వైద్యుడిని సంప్రదించండి.',
      es: 'Este panel preventivo de muestra incluye 4 marcadores comunes. Dos resultados están dentro del rango, la Vitamina D está por debajo del rango y la TSH está por encima del rango. Consulte a un profesional médico.',
    },
    tests: [
      {
        id: 'tsh',
        name: 'Thyroid Stimulating Hormone (TSH)',
        category: 'Thyroid Function',
        value: '5.8',
        unit: 'mIU/L',
        referenceRange: '0.4 - 4.2 mIU/L',
        status: 'High',
        simpleEnglish:
          'TSH is a messenger hormone made by the pituitary gland that tells your thyroid gland how active to be. Your sample value (5.8 mIU/L) is above the standard reference range. Please share this result with your doctor.',
        translations: {
          kn: 'TSH ಎಂಬುದು ಪಿಟ್ಯುಟರಿ ಗ್ರಂಥಿಯಿಂದ ಉತ್ಪತ್ತಿಯಾಗುವ ಹಾರ್ಮೋನ್ ಆಗಿದ್ದು, ಇದು ಥೈರಾಯ್ಡ್ ಗ್ರಂಥಿಯ ಕಾರ್ಯವನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ. ಈ ಮಾದರಿ ಮೌಲ್ಯವು (5.8 mIU/L) ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿಗಿಂತ ಹೆಚ್ಚಾಗಿದೆ. ದಯವಿಟ್ಟು ವೈದ್ಯರೊಂದಿಗೆ ಚರ್ಚಿಸಿ.',
          hi: 'TSH पिट्यूटरी ग्रंथि द्वारा बनाया जाने वाला एक हार्मोन है जो थायरॉइड ग्रंथि को नियंत्रित करता है। यह नमूना मान (5.8 mIU/L) सामान्य सीमा से अधिक है। कृपया अपने डॉक्टर से परामर्श करें।',
          ta: 'TSH என்பது பிட்யூட்டரி சுரப்பியால் உருவாக்கப்படும் ஒரு ஹார்மோன் ஆகும், இது தைராய்டு சுரப்பியை வழிநடத்துகிறது. இந்த மாதிரி அளவு (5.8 mIU/L) சாதாரண வரம்பை விட அதிகமாக உள்ளது.',
          te: 'TSH అనేది పిట్యూటరీ గ్రంథి ఉత్పత్తి చేసే హార్మోన్, ఇది థైరాయిడ్ గ్రంథి పనితీరును నియంత్రిస్తుంది. ఈ నమూనా విలువ (5.8 mIU/L) సాధారణ పరిధి కంటే ఎక్కువగా ఉంది.',
          es: 'La TSH es una hormona mensajera que indica a la glándula tiroides cómo funcionar. Este valor de muestra (5.8 mIU/L) está por encima del rango de referencia.',
        },
      },
      {
        id: 'vitamin-d',
        name: 'Vitamin D (25-OH)',
        category: 'Vitamins & Minerals',
        value: '18.5',
        unit: 'ng/mL',
        referenceRange: '30.0 - 100.0 ng/mL',
        status: 'Low',
        simpleEnglish:
          'Vitamin D helps your body absorb calcium and supports bone and muscle health. Your sample value (18.5 ng/mL) is below the standard reference range (30.0 - 100.0 ng/mL).',
        translations: {
          kn: 'ವಿಟಮಿನ್ ಡಿ ನಿಮ್ಮ ದೇಹವು ಕ್ಯಾಲ್ಸಿಯಂ ಅನ್ನು ಹೀರಿಕೊಳ್ಳಲು ಮತ್ತು ಮೂಳೆ ಹಾಗೂ ಸ್ನಾಯುಗಳ ಆರೋಗ್ಯಕ್ಕೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಈ ಮಾದರಿ ಮೌಲ್ಯವು (18.5 ng/mL) ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿಗಿಂತ ಕಡಿಮೆಯಿದೆ.',
          hi: 'विटामिन डी आपके शरीर को कैल्शियम सोखने में मदद करता है और हड्डियों व मांसपेशियों के स्वास्थ्य के लिए जरूरी है। यह नमूना मान (18.5 ng/mL) सामान्य सीमा से कम है।',
          ta: 'வைட்டமின் D உடலில் கால்சியத்தை உறிஞ்சவும் எலும்பு மற்றும் தசை ஆரோக்கியத்திற்கும் உதவுகிறது. இந்த மாதிரி அளவு (18.5 ng/mL) சாதாரண வரம்பை விட குறைவாக உள்ளது.',
          te: 'విటమిన్ D మీ శరీరం కాల్షియంను గ్రహించడంలో మరియు ఎముకలు, కండరాల ఆరోగ్యానికి సహాయపడుతుంది. ఈ నమూనా విలువ (18.5 ng/mL) సాధారణ పరిధి కంటే తక్కువగా ఉంది.',
          es: 'La vitamina D ayuda al cuerpo a absorber calcio y apoya la salud ósea y muscular. Este valor de muestra (18.5 ng/mL) está por debajo del rango de referencia.',
        },
      },
      {
        id: 'vitamin-b12',
        name: 'Vitamin B12',
        category: 'Vitamins & Minerals',
        value: '460',
        unit: 'pg/mL',
        referenceRange: '200 - 900 pg/mL',
        status: 'Within Range',
        simpleEnglish:
          'Vitamin B12 supports nerve function and helps your body make healthy red blood cells. Your sample value (460 pg/mL) is within the normal reference range.',
        translations: {
          kn: 'ವಿಟಮಿನ್ ಬಿ12 ನರಗಳ ಕಾರ್ಯಕ್ಕೆ ಮತ್ತು ಆರೋಗ್ಯಕರ ಕೆಂಪು ರಕ್ತ ಕಣಗಳ ತಯಾರಿಕೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಈ ಮಾದರಿ ಮೌಲ್ಯವು (460 pg/mL) ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿಯಲ್ಲಿದೆ.',
          hi: 'विटामिन बी12 नसों के सही कामकाज और स्वस्थ लाल रक्त कोशिकाओं के निर्माण में मदद करता है। यह नमूना मान (460 pg/mL) सामान्य सीमा के भीतर है।',
          ta: 'வைட்டமின் B12 நரம்பு செயல்பாட்டிற்கும் ஆரோக்கியமான சிவப்பு இரத்த அணுக்களை உருவாக்கவும் உதவுகிறது. இந்த மாதிரி அளவு (460 pg/mL) சாதாரண வரம்பிற்குள் உள்ளது.',
          te: 'విటమిన్ B12 నరాల పనితీరుకు మరియు ఆరోగ్యకరమైన ఎర్ర రక్త కణాల తయారీకి సహాయపడుతుంది. ఈ నమూనా విలువ (460 pg/mL) సాధారణ పరిధిలో ఉంది.',
          es: 'La vitamina B12 apoya la función nerviosa y ayuda a producir glóbulos rojos saludables. Este valor de muestra (460 pg/mL) está dentro del rango normal.',
        },
      },
      {
        id: 'calcium',
        name: 'Serum Calcium',
        category: 'Vitamins & Minerals',
        value: '9.4',
        unit: 'mg/dL',
        referenceRange: '8.5 - 10.2 mg/dL',
        status: 'Within Range',
        simpleEnglish:
          'Calcium is an essential mineral needed for strong bones, teeth, and normal nerve and muscle signaling. Your sample value (9.4 mg/dL) is within the reference range.',
        translations: {
          kn: 'ಕ್ಯಾಲ್ಸಿಯಂ ಬಲವಾದ ಮೂಳೆಗಳು, ಹಲ್ಲುಗಳು ಮತ್ತು ನರಗಳ ಸಾಮಾನ್ಯ ಕಾರ್ಯನಿರ್ವಹಣೆಗೆ ಅಗತ್ಯವಾದ ಖನಿಜವಾಗಿದೆ. ಈ ಮಾದರಿ ಮೌಲ್ಯವು (9.4 mg/dL) ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿಯಲ್ಲಿದೆ.',
          hi: 'कैल्शियम मजबूत हड्डियों, दांतों और नसों व मांसपेशियों के सामान्य कार्य के लिए एक आवश्यक खनिज है। यह नमूना मान (9.4 mg/dL) सामान्य सीमा के भीतर है।',
          ta: 'கால்சியம் என்பது வலுவான எலும்புகள், பற்கள் மற்றும் நரம்பு செயல்பாட்டிற்கு தேவையான முக்கிய தாது ஆகும். இந்த மாதிரி அளவு (9.4 mg/dL) சாதாரண வரம்பிற்குள் உள்ளது.',
          te: 'కాల్షియం అనేది బలమైన ఎముకలు, దంతాలు మరియు నరాల పనితీరుకు అవసరమైన ముఖ్యమైన ఖనిజం. ఈ నమూనా విలువ (9.4 mg/dL) సాధారణ పరిధిలో ఉంది.',
          es: 'El calcio es un mineral esencial para huesos y dientes fuertes y para la señalización nerviosa y muscular. Este valor de muestra (9.4 mg/dL) está dentro del rango de referencia.',
        },
      },
    ],
  },
];
