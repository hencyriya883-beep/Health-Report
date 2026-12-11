import { TEST_KNOWLEDGE_BASE } from '../data/testKnowledgeBase.js';
import { UI_TRANSLATIONS } from '../data/sampleReports.js';

const KNOWLEDGE_MAP = new Map(TEST_KNOWLEDGE_BASE.map((item) => [item.id, item]));

const STATUS_TEMPLATES = {
  en: {
    'Within Range': (val, range) =>
      `Your extracted value (${val}) is within the report's reference range (${range}).`,
    High: (val, range) =>
      `Your extracted value (${val}) is above the report's reference range (${range}). Please share this result with a qualified healthcare professional; this is not a diagnosis.`,
    Low: (val, range) =>
      `Your extracted value (${val}) is below the report's reference range (${range}). Please share this result with a qualified healthcare professional; this is not a diagnosis.`,
  },
  kn: {
    'Within Range': (val, range) =>
      `ನಿಮ್ಮ ವರದಿಯ ಮೌಲ್ಯವು (${val}) ವರದಿಯಲ್ಲಿರುವ ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿಯ (${range}) ಒಳಗಿದೆ.`,
    High: (val, range) =>
      `ನಿಮ್ಮ ವರದಿಯ ಮೌಲ್ಯವು (${val}) ವರದಿಯಲ್ಲಿರುವ ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿಗಿಂತ (${range}) ಹೆಚ್ಚಾಗಿದೆ. ದಯವಿಟ್ಟು ಈ ಫಲಿತಾಂಶವನ್ನು ಅರ್ಹ ವೈದ್ಯರೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಿ; ಇದು ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವಲ್ಲ.`,
    Low: (val, range) =>
      `ನಿಮ್ಮ ವರದಿಯ ಮೌಲ್ಯವು (${val}) ವರದಿಯಲ್ಲಿರುವ ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿಗಿಂತ (${range}) ಕಡಿಮೆಯಾಗಿದೆ. ದಯವಿಟ್ಟು ಈ ಫಲಿತಾಂಶವನ್ನು ಅರ್ಹ ವೈದ್ಯರೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಿ; ಇದು ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವಲ್ಲ.`,
  },
  hi: {
    'Within Range': (val, range) =>
      `आपकी रिपोर्ट का मान (${val}) रिपोर्ट में दी गई संदर्भ सीमा (${range}) के भीतर है।`,
    High: (val, range) =>
      `आपकी रिपोर्ट का मान (${val}) रिपोर्ट में दी गई संदर्भ सीमा (${range}) से अधिक है। कृपया इस परिणाम को किसी योग्य डॉक्टर को दिखाएं; यह कोई चिकित्सीय निदान नहीं है।`,
    Low: (val, range) =>
      `आपकी रिपोर्ट का मान (${val}) रिपोर्ट में दी गई संदर्भ सीमा (${range}) से कम है। कृपया इस परिणाम को किसी योग्य डॉक्टर को दिखाएं; यह कोई चिकित्सीय निदान नहीं है।`,
  },
  ta: {
    'Within Range': (val, range) =>
      `உங்கள் அறிக்கையின் மதிப்பு (${val}) அறிக்கையில் உள்ள குறிப்பு வரம்பிற்குள் (${range}) உள்ளது.`,
    High: (val, range) =>
      `உங்கள் அறிக்கையின் மதிப்பு (${val}) அறிக்கையில் உள்ள குறிப்பு வரம்பை (${range}) விட அதிகமாக உள்ளது. தயவுசெய்து தகுதியான மருத்துவரை அணுகவும்; இது மருத்துவ நோய் கண்டறிதல் அல்ல.`,
    Low: (val, range) =>
      `உங்கள் அறிக்கையின் மதிப்பு (${val}) அறிக்கையில் உள்ள குறிப்பு வரம்பை (${range}) விட குறைவாக உள்ளது. தயவுசெய்து தகுதியான மருத்துவரை அணுகவும்; இது மருத்துவ நோய் கண்டறிதல் அல்ல.`,
  },
  te: {
    'Within Range': (val, range) =>
      `మీ నివేదిక విలువ (${val}) నివేదికలోని సాధారణ పరిధి (${range}) లోపల ఉంది.`,
    High: (val, range) =>
      `మీ నివేదిక విలువ (${val}) నివేదికలోని సాధారణ పరిధి (${range}) కంటే ఎక్కువగా ఉంది. దయచేసి అర్హత కలిగిన వైద్యుడిని సంప్రదించండి; ఇది వైద్య నిర్ధారణ కాదు.`,
    Low: (val, range) =>
      `మీ నివేదిక విలువ (${val}) నివేదికలోని సాధారణ పరిధి (${range}) కంటే తక్కువగా ఉంది. దయచేసి అర్హత కలిగిన వైద్యుడిని సంప్రదించండి; ఇది వైద్య నిర్ధారణ కాదు.`,
  },
  es: {
    'Within Range': (val, range) =>
      `Su valor extraído (${val}) está dentro del rango de referencia del informe (${range}).`,
    High: (val, range) =>
      `Su valor extraído (${val}) está por encima del rango de referencia del informe (${range}). Consulte este resultado con un profesional de la salud; esto no es un diagnóstico.`,
    Low: (val, range) =>
      `Su valor extraído (${val}) está por debajo del rango de referencia del informe (${range}). Consulte este resultado con un profesional de la salud; esto no es un diagnóstico.`,
  },
};

const UNCERTAIN_MESSAGES = {
  en: 'Explanation withheld because the extracted value or reference range is uncertain. Please confirm the numbers against your original report before generating an interpretation.',
  kn: 'ಹೊರತೆಗೆಯಲಾದ ಮೌಲ್ಯ ಅಥವಾ ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿ ಅಸ್ಪಷ್ಟವಾಗಿರುವುದರಿಂದ ವಿವರಣೆಯನ್ನು ತಡೆಹಿಡಿಯಲಾಗಿದೆ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಮೂಲ ವರದಿಯನ್ನು ನೋಡಿ ಮೌಲ್ಯಗಳನ್ನು ದೃಢೀಕರಿಸಿ.',
  hi: 'निकाले गए मान या संदर्भ सीमा अनिश्चित होने के कारण व्याख्या रोक दी गई है। कृपया पहले अपनी मूल रिपोर्ट से मान की पुष्टि करें।',
  ta: 'பிரித்தெடுக்கப்பட்ட மதிப்பு அல்லது குறிப்பு வரம்பு தெளிவாக இல்லாததால் விளக்கம் நிறுத்தி வைக்கப்பட்டுள்ளது. முதலில் உங்கள் அசல் அறிக்கையைப் பார்த்து உறுதிப்படுத்தவும்.',
  te: 'సేకరించిన విలువ లేదా సాధారణ పరిధి అస్పష్టంగా ఉన్నందున వివరణ నిలిపివేయబడింది. దయచేసి ముందుగా మీ అసలు నివేదికతో విలువలను నిర్ధారించండి.',
  es: 'La explicación se ha omitido porque el valor o el rango de referencia extraído es incierto. Confirme los números con su informe original antes de continuar.',
};

const GENERIC_TEST_DEFINITION = {
  en: (name) => `${name} is a laboratory measurement listed in your uploaded medical report.`,
  kn: (name) => `${name} ಎಂಬುದು ನಿಮ್ಮ ವೈದ್ಯಕೀಯ ವರದಿಯಲ್ಲಿರುವ ಒಂದು ಪ್ರಯೋಗಾಲಯ ಪರೀಕ್ಷೆಯಾಗಿದೆ.`,
  hi: (name) => `${name} आपकी मेडिकल रिपोर्ट में दर्ज एक प्रयोगशाला परीक्षण है।`,
  ta: (name) => `${name} என்பது உங்கள் மருத்துவ அறிக்கையில் உள்ள ஒரு ஆய்வகப் பரிசோதனையாகும்.`,
  te: (name) => `${name} అనేది మీ వైద్య నివేదికలో ఉన్న ఒక ప్రయోగశాల పరీక్ష.`,
  es: (name) => `${name} es una medición de laboratorio incluida en su informe médico.`,
};

/**
 * Format exact value + unit without modifying decimal precision.
 */
function formatExactValue(test) {
  return test.unit ? `${test.value} ${test.unit}` : `${test.value}`;
}

/**
 * Generate a grounded, non-diagnostic explanation for a test in the target language.
 * Returns null/withheld notice when test reading is uncertain.
 */
export function buildTestExplanation(test, langCode = 'en') {
  if (test.isUncertain || test.status === 'Needs Confirmation') {
    return UNCERTAIN_MESSAGES[langCode] || UNCERTAIN_MESSAGES.en;
  }

  const kbEntry = test.knowledgeId ? KNOWLEDGE_MAP.get(test.knowledgeId) : null;
  const definitionText = kbEntry
    ? kbEntry.definition[langCode] || kbEntry.definition.en
    : (GENERIC_TEST_DEFINITION[langCode] || GENERIC_TEST_DEFINITION.en)(test.name);

  const templates = STATUS_TEMPLATES[langCode] || STATUS_TEMPLATES.en;
  const statusBuilder = templates[test.status];
  const exactVal = formatExactValue(test);
  const statusSentence = statusBuilder ? statusBuilder(exactVal, test.referenceRange) : '';

  return `${definitionText} ${statusSentence}`.trim();
}

/**
 * Build an overall report summary in English and all supported languages.
 * Strictly based on confirmed extracted test counts and exact values.
 */
export function buildReportSummaryOverview(tests) {
  const confirmed = tests.filter((t) => !t.isUncertain && t.status !== 'Needs Confirmation');
  const uncertain = tests.filter((t) => t.isUncertain || t.status === 'Needs Confirmation');
  const highTests = confirmed.filter((t) => t.status === 'High');
  const lowTests = confirmed.filter((t) => t.status === 'Low');
  const normalTests = confirmed.filter((t) => t.status === 'Within Range');

  const highNames = highTests.map((t) => `${t.name} (${formatExactValue(t)})`).join(', ');
  const lowNames = lowTests.map((t) => `${t.name} (${formatExactValue(t)})`).join(', ');

  const enParts = [
    `Extracted ${tests.length} test item(s) from your uploaded report (${confirmed.length} confirmed, ${uncertain.length} needing manual confirmation).`,
  ];
  if (confirmed.length > 0) {
    enParts.push(
      `Among confirmed tests: ${normalTests.length} within reference range, ${highTests.length} marked High${highNames ? ` (${highNames})` : ''}, and ${lowTests.length} marked Low${lowNames ? ` (${lowNames})` : ''}.`
    );
  }
  if (uncertain.length > 0) {
    enParts.push(
      `${uncertain.length} item(s) require manual confirmation before interpretation.`
    );
  }
  enParts.push('Please share this report with a qualified doctor; no medical diagnosis is generated.');

  return {
    en: enParts.join(' '),
    kn: `ನಿಮ್ಮ ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ವರದಿಯಿಂದ ${tests.length} ಪರೀಕ್ಷಾ ಅಂಶಗಳನ್ನು ಪಡೆಯಲಾಗಿದೆ (${confirmed.length} ದೃಢೀಕೃತ, ${uncertain.length} ಹಸ್ತಚಾಲಿತ ದೃಢೀಕರಣ ಅಗತ್ಯವಿದೆ). ದೃಢೀಕೃತ ಪರೀಕ್ಷೆಗಳಲ್ಲಿ: ${normalTests.length} ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿಯಲ್ಲಿವೆ, ${highTests.length} ಹೆಚ್ಚಾಗಿವೆ${highNames ? ` (${highNames})` : ''}, ಮತ್ತು ${lowTests.length} ಕಡಿಮೆಯಾಗಿವೆ${lowNames ? ` (${lowNames})` : ''}. ದಯವಿಟ್ಟು ಈ ವರದಿಯನ್ನು ಅರ್ಹ ವೈದ್ಯರೊಂದಿಗೆ ಪರಿಶೀಲಿಸಿ.`,
    hi: `आपकी अपलोड की गई रिपोर्ट से ${tests.length} परीक्षण आइटम निकाले गए हैं (${confirmed.length} पुष्ट, ${uncertain.length} को मैन्युअल पुष्टि की आवश्यकता है)। पुष्ट परीक्षणों में: ${normalTests.length} सामान्य सीमा में हैं, ${highTests.length} अधिक हैं${highNames ? ` (${highNames})` : ''}, और ${lowTests.length} कम हैं${lowNames ? ` (${lowNames})` : ''}। कृपया इस रिपोर्ट को किसी योग्य डॉक्टर को दिखाएं।`,
    ta: `நீங்கள் பதிவேற்றிய அறிக்கையிலிருந்து ${tests.length} பரிசோதனைகள் பிரித்தெடுக்கப்பட்டன (${confirmed.length} உறுதிப்படுத்தப்பட்டது, ${uncertain.length} கைமுறை உறுதிப்படுத்தல் தேவை). உறுதிப்படுத்தப்பட்டவற்றில்: ${normalTests.length} சாதாரண வரம்பில் உள்ளன, ${highTests.length} அதிகம்${highNames ? ` (${highNames})` : ''}, மற்றும் ${lowTests.length} குறைவு${lowNames ? ` (${lowNames})` : ''}. தயவுசெய்து தகுதியான மருத்துவரை அணுகவும்.`,
    te: `మీరు అప్‌లోడ్ చేసిన నివేదిక నుండి ${tests.length} పరీక్షలు సేకరించబడ్డాయి (${confirmed.length} నిర్ధారించబడ్డాయి, ${uncertain.length} మాన్యువల్ నిర్ధారణ అవసరం). నిర్ధారించిన వాటిలో: ${normalTests.length} సాధారణ పరిధిలో ఉన్నాయి, ${highTests.length} ఎక్కువ${highNames ? ` (${highNames})` : ''}, మరియు ${lowTests.length} తక్కువ${lowNames ? ` (${lowNames})` : ''}. దయచేసి అర్హత కలిగిన వైద్యుడిని సంప్రదించండి.`,
    es: `Se extrajeron ${tests.length} pruebas de su informe (${confirmed.length} confirmadas, ${uncertain.length} requieren confirmación manual). Entre las confirmadas: ${normalTests.length} dentro del rango, ${highTests.length} altas${highNames ? ` (${highNames})` : ''} y ${lowTests.length} bajas${lowNames ? ` (${lowNames})` : ''}. Consulte este informe con un médico calificado.`,
  };
}

/**
 * Enrich parsed tests with grounded English + translated explanations.
 */
export function enrichExtractedReport(parsedTests, meta = {}) {
  const langs = ['kn', 'hi', 'ta', 'te', 'es'];

  const enrichedTests = parsedTests.map((test) => {
    const simpleEnglish = buildTestExplanation(test, 'en');
    const translations = {};
    for (const code of langs) {
      translations[code] = buildTestExplanation(test, code);
    }

    return {
      ...test,
      simpleEnglish,
      translations,
    };
  });

  return {
    id: `uploaded-${Date.now()}`,
    title: meta.fileName || 'Uploaded Medical Report',
    isSample: false,
    patientLabel: 'Uploaded Patient Report (Extracted Directly)',
    extractionMethod: meta.extractionMethod || 'Document Extraction',
    averageConfidence: meta.averageConfidence ?? null,
    rawText: meta.rawText || '',
    summaryOverview: buildReportSummaryOverview(enrichedTests),
    tests: enrichedTests,
  };
}

export function getLocalizedStatusLabel(status, langCode) {
  if (status === 'Needs Confirmation') {
    const labels = {
      kn: 'ದೃಢೀಕರಣ ಅಗತ್ಯವಿದೆ (Needs Confirmation)',
      hi: 'पुष्टि आवश्यक है (Needs Confirmation)',
      ta: 'உறுதிப்படுத்தல் தேவை (Needs Confirmation)',
      te: 'నిర్ధారణ అవసరం (Needs Confirmation)',
      es: 'Requiere confirmación (Needs Confirmation)',
    };
    return labels[langCode] || 'Needs Confirmation';
  }
  const localeMeta = UI_TRANSLATIONS[langCode];
  return localeMeta?.statusLabels?.[status] || status;
}
