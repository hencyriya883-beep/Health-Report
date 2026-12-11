import test from 'node:test';
import assert from 'node:assert/strict';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import { parseMedicalReport } from '../src/utils/reportParser.js';
import { enrichExtractedReport } from '../src/utils/translator.js';

/**
 * Create a minimal valid PDF 1.4 binary containing medical report text lines.
 */
function buildSamplePdfBuffer(lines) {
  const escaped = lines.map((line) =>
    line.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')
  );

  let y = 740;
  const textOps = ['BT', '/F1 11 Tf'];
  for (const line of escaped) {
    textOps.push(`1 0 0 1 50 ${y} Tm (${line}) Tj`);
    y -= 20;
  }
  textOps.push('ET');
  const streamContent = textOps.join('\n');

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${Buffer.byteLength(streamContent, 'utf8')} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += obj;
  }
  const xrefOffset = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  return new Uint8Array(Buffer.from(pdf, 'utf8'));
}

test('Real PDF extraction via pdfjs-dist extracts exact values and translates accurately', async () => {
  const pdfBytes = buildSamplePdfBuffer([
    'SAMPLE HOSPITAL DIAGNOSTICS',
    'Hemoglobin (Hb)   10.8   g/dL   12.0 - 15.5',
    'WBC Count         7,400  cells/uL  4,000 - 11,000',
    'Fasting Blood Glucose  142  mg/dL  70 - 99',
    'Serum Creatinine  0.92   mg/dL  0.60 - 1.20',
  ]);

  const pdf = await pdfjsLib.getDocument({ data: pdfBytes, verbosity: 0 }).promise;
  assert.equal(pdf.numPages, 1);

  const page = await pdf.getPage(1);
  const content = await page.getTextContent();

  // Group by Y coordinate exactly as documentExtractor.js does
  const rows = [];
  for (const item of content.items) {
    const str = (item.str || '').trim();
    if (!str) continue;
    const x = item.transform[4];
    const y = item.transform[5];
    let row = rows.find((r) => Math.abs(r.y - y) <= 4);
    if (!row) {
      row = { y, cells: [] };
      rows.push(row);
    }
    row.cells.push({ x, str });
  }
  rows.sort((a, b) => b.y - a.y);
  const lines = rows.map((r) => r.cells.map((c) => c.str).join(' '));

  const parsed = parseMedicalReport(lines.join('\n'));
  const enriched = enrichExtractedReport(parsed.tests, {
    fileName: 'real-test-report.pdf',
    extractionMethod: 'Digital PDF Text Extraction',
    rawText: lines.join('\n'),
  });

  assert.equal(enriched.tests.length, 4);
  const byId = Object.fromEntries(enriched.tests.map((t) => [t.id, t]));

  assert.equal(byId.hemoglobin.value, '10.8');
  assert.equal(byId.hemoglobin.status, 'Low');
  assert.equal(byId.wbc.value, '7,400');
  assert.equal(byId.wbc.status, 'Within Range');
  assert.equal(byId['fasting-glucose'].value, '142');
  assert.equal(byId['fasting-glucose'].status, 'High');
  assert.equal(byId.creatinine.value, '0.92');
  assert.equal(byId.creatinine.status, 'Within Range');

  // Verify Hindi and Kannada translations preserve exact extracted numbers
  assert.ok(byId.hemoglobin.translations.kn.includes('10.8 g/dL'));
  assert.ok(byId.hemoglobin.translations.hi.includes('10.8 g/dL'));
  assert.ok(byId['fasting-glucose'].translations.kn.includes('142 mg/dL'));
});
