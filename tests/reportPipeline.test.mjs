import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseMedicalReport,
  parseNumericToken,
  parseReferenceRange,
  classifyValueAgainstRange,
} from '../src/utils/reportParser.js';
import {
  buildTestExplanation,
  enrichExtractedReport,
} from '../src/utils/translator.js';

test('Format A: Standard tabular hospital CBC & metabolic report preserves decimals, commas, and classifies strictly', () => {
  const reportText = `
    Patient Name: Demo Patient      Age/Sex: 42 Yrs / M
    Report Date: 11-12-2026         Lab ID: 98421

    Hemoglobin (Hb)          11.4 *   g/dL        13.0 - 17.0
    Total Leukocyte Count    6,800    cells/µL    4,000 - 11,000
    Platelet Count           245,000  /µL         150,000 - 450,000
    Fasting Blood Glucose    134 H    mg/dL       70 - 99
    Serum Creatinine         0.85     mg/dL       0.70 - 1.30
    HbA1c                    6.9      %           4.0 - 5.6
  `;

  const parsed = parseMedicalReport(reportText);
  assert.equal(parsed.tests.length, 6);

  const byId = Object.fromEntries(parsed.tests.map((t) => [t.id, t]));

  assert.equal(byId.hemoglobin.value, '11.4');
  assert.equal(byId.hemoglobin.unit, 'g/dL');
  assert.equal(byId.hemoglobin.referenceRange, '13.0 - 17.0');
  assert.equal(byId.hemoglobin.status, 'Low');
  assert.equal(byId.hemoglobin.isUncertain, false);

  assert.equal(byId.wbc.value, '6,800');
  assert.equal(byId.wbc.numericValue, 6800);
  assert.equal(byId.wbc.status, 'Within Range');

  assert.equal(byId.platelets.value, '245,000');
  assert.equal(byId.platelets.status, 'Within Range');

  assert.equal(byId['fasting-glucose'].value, '134');
  assert.equal(byId['fasting-glucose'].status, 'High');

  // Exact trailing decimal preservation ("0.85")
  assert.equal(byId.creatinine.value, '0.85');
  assert.equal(byId.creatinine.status, 'Within Range');

  // Must not confuse "1" inside HbA1c with result 6.9
  assert.equal(byId.hba1c.value, '6.9');
  assert.equal(byId.hba1c.unit, '%');
  assert.equal(byId.hba1c.status, 'High');
});

test('Format B: Multi-line Indian lab report with unit after range and Vitamin D (25-OH) / B12 numbers in names', () => {
  const reportText = `
    Vitamin D (25-OH)
    18.5 ng/mL
    Reference Range: 30.0 - 100.0 ng/mL

    Vitamin B12              460      pg/mL       200 - 900
    Hemoglobin               14.2                 12.0 - 15.5 g/dL
    TSH                      5.80     mIU/L       0.40 - 4.20
    Platelet Count           1.45     lakhs/cumm  1.50 - 4.50 lakhs/cumm
  `;

  const parsed = parseMedicalReport(reportText);
  const byId = Object.fromEntries(parsed.tests.map((t) => [t.id, t]));

  // Must not grab "25" from "(25-OH)"
  assert.equal(byId['vitamin-d'].value, '18.5');
  assert.equal(byId['vitamin-d'].unit, 'ng/mL');
  assert.equal(byId['vitamin-d'].status, 'Low');

  // Must not grab "12" from "B12"
  assert.equal(byId['vitamin-b12'].value, '460');
  assert.equal(byId['vitamin-b12'].status, 'Within Range');

  // Unit placed at end of reference range must not erase the range itself
  assert.equal(byId.hemoglobin.value, '14.2');
  assert.equal(byId.hemoglobin.unit, 'g/dL');
  assert.equal(byId.hemoglobin.referenceRange, '12.0 - 15.5 g/dL');
  assert.equal(byId.hemoglobin.status, 'Within Range');

  // Trailing zero preserved ("5.80")
  assert.equal(byId.tsh.value, '5.80');
  assert.equal(byId.tsh.status, 'High');

  assert.equal(byId.platelets.value, '1.45');
  assert.equal(byId.platelets.unit, 'lakhs/cumm');
  assert.equal(byId.platelets.status, 'Low');
});

test('Format C: Inequality reference ranges (<, <=, >, Below, Above)', () => {
  const reportText = `
    Total Cholesterol   215   mg/dL   < 200
    LDL Cholesterol     92    mg/dL   Below 100 mg/dL
    HDL Cholesterol     38    mg/dL   > 40 mg/dL
    Triglycerides       150   mg/dL   <= 150 mg/dL
  `;

  const parsed = parseMedicalReport(reportText);
  const byId = Object.fromEntries(parsed.tests.map((t) => [t.id, t]));

  assert.equal(byId['total-cholesterol'].status, 'High');
  assert.equal(byId.ldl.status, 'Within Range');
  assert.equal(byId.hdl.status, 'Low');
  assert.equal(byId.triglycerides.status, 'Within Range');
});

test('Format D: Uncertain OCR readings, low confidence, missing range, and unit mismatch withhold explanations', () => {
  const ocrLines = [
    { text: 'Hemoglobin   1l.4   g/dL   12.0 - 15.5', confidence: 92 },
    { text: 'Serum Creatinine   O.9   mg/dL   0.6 - 1.2', confidence: 90 },
    { text: 'TSH   5.8   mIU/L   0.4 - 4.2', confidence: 61 }, // low OCR confidence
    { text: 'Serum Calcium   9.4   mg/dL', confidence: 95 }, // missing reference range
    { text: 'Fasting Blood Glucose   6.5   mmol/L   70 - 99 mg/dL', confidence: 96 }, // unit mismatch
  ];

  const parsed = parseMedicalReport(ocrLines);
  assert.equal(parsed.tests.length, 5);

  for (const t of parsed.tests) {
    assert.equal(t.isUncertain, true, `Expected ${t.name} to be flagged uncertain`);
    assert.equal(t.status, 'Needs Confirmation');

    const enExplanation = buildTestExplanation(t, 'en');
    const knExplanation = buildTestExplanation(t, 'kn');
    assert.match(enExplanation, /Explanation withheld/i);
    assert.match(knExplanation, /ವಿವರಣೆಯನ್ನು ತಡೆಹಿಡಿಯಲಾಗಿದೆ/);
  }
});

test('Format E: Generic structured test not in dictionary preserves exact name and classifies', () => {
  const reportText = `
    Serum Phosphorus      3.80   mg/dL    2.5 - 4.5
  `;
  const parsed = parseMedicalReport(reportText);
  assert.equal(parsed.tests.length, 1);
  assert.equal(parsed.tests[0].name, 'Serum Phosphorus');
  assert.equal(parsed.tests[0].value, '3.80');
  assert.equal(parsed.tests[0].unit, 'mg/dL');
  assert.equal(parsed.tests[0].status, 'Within Range');
});

test('Format F: Translation preserves exact numbers, units, ranges and avoids medical diagnoses', () => {
  const reportText = `
    Hemoglobin (Hb)   11.4   g/dL   12.0 - 15.5
    Serum Creatinine  0.85   mg/dL  0.60 - 1.20
  `;
  const parsed = parseMedicalReport(reportText);
  const enriched = enrichExtractedReport(parsed.tests, {
    fileName: 'lab-report.pdf',
    extractionMethod: 'Digital PDF Text Extraction',
    rawText: reportText,
  });

  assert.equal(enriched.isSample, false);
  const hb = enriched.tests[0];

  for (const lang of ['kn', 'hi', 'ta', 'te', 'es']) {
    const translated = hb.translations[lang];
    assert.ok(translated.includes('11.4 g/dL'), `Missing exact value in ${lang}`);
    assert.ok(translated.includes('12.0 - 15.5'), `Missing exact range in ${lang}`);
  }
  assert.match(hb.simpleEnglish, /not a diagnosis/i);
});

test('Numeric & range helpers handle edge cases cleanly', () => {
  assert.equal(parseNumericToken('1l.4').hasOcrAmbiguity, true);
  assert.equal(parseNumericToken('0.85').numericValue, 0.85);
  assert.equal(parseNumericToken('2,45,000').numericValue, 245000);

  const range = parseReferenceRange('70 - 99 mg/dL');
  assert.equal(range.parsedRange.min, 70);
  assert.equal(range.parsedRange.max, 99);
  assert.equal(classifyValueAgainstRange(100, range.parsedRange), 'High');
  assert.equal(classifyValueAgainstRange(69.9, range.parsedRange), 'Low');
  assert.equal(classifyValueAgainstRange(99, range.parsedRange), 'Within Range');
});

test('Manual confirmation of an uncertain reading unlocks grounded explanation & translation', () => {
  const ocrLines = [{ text: 'Hemoglobin   1l.4   g/dL   12.0 - 15.5', confidence: 68 }];
  const parsed = parseMedicalReport(ocrLines);
  assert.equal(parsed.tests[0].isUncertain, true);
  assert.match(buildTestExplanation(parsed.tests[0], 'en'), /Explanation withheld/i);

  // Simulate user confirming exact values from original paper report
  const confirmedValue = parseNumericToken('11.4');
  const confirmedRange = parseReferenceRange('12.0 - 15.5');
  const confirmedStatus = classifyValueAgainstRange(
    confirmedValue.numericValue,
    confirmedRange.parsedRange
  );
  const confirmedTest = {
    ...parsed.tests[0],
    value: confirmedValue.raw,
    numericValue: confirmedValue.numericValue,
    referenceRange: confirmedRange.display,
    parsedRange: confirmedRange.parsedRange,
    status: confirmedStatus,
    isUncertain: false,
  };

  assert.equal(confirmedTest.status, 'Low');
  const enText = buildTestExplanation(confirmedTest, 'en');
  const hiText = buildTestExplanation(confirmedTest, 'hi');
  assert.ok(enText.includes('11.4 g/dL'));
  assert.ok(enText.includes('below the report\'s reference range'));
  assert.ok(hiText.includes('11.4 g/dL'));
  assert.ok(hiText.includes('12.0 - 15.5'));
});
