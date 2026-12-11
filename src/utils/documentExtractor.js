import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { createWorker } from 'tesseract.js';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

/**
 * Reconstruct readable table rows from PDF.js text items using Y/X coordinates.
 */
function reconstructLinesFromPdfItems(items) {
  const rows = [];
  const yTolerance = 4;

  for (const item of items) {
    const str = (item.str || '').trim();
    if (!str) continue;
    const x = item.transform ? item.transform[4] : 0;
    const y = item.transform ? item.transform[5] : 0;

    let row = rows.find((r) => Math.abs(r.y - y) <= yTolerance);
    if (!row) {
      row = { y, cells: [] };
      rows.push(row);
    }
    row.cells.push({ x, str });
  }

  // Sort top-to-bottom (higher Y first in PDF coordinates), then left-to-right
  rows.sort((a, b) => b.y - a.y);

  return rows.map((row) => {
    row.cells.sort((a, b) => a.x - b.x);
    let lineText = '';
    let prevEndX = null;
    for (const cell of row.cells) {
      if (prevEndX !== null) {
        const gap = cell.x - prevEndX;
        lineText += gap > 14 ? '   ' : ' ';
      }
      lineText += cell.str;
      // Approximate end X
      prevEndX = cell.x + cell.str.length * 4.5;
    }
    return lineText.trim();
  });
}

/**
 * Preprocess an image/canvas for clearer OCR: upscale small images and boost contrast.
 */
function preprocessToCanvas(sourceCanvasOrImage) {
  const width = sourceCanvasOrImage.naturalWidth || sourceCanvasOrImage.width;
  const height = sourceCanvasOrImage.naturalHeight || sourceCanvasOrImage.height;

  // Upscale low-res images to improve small font OCR accuracy
  const scale = width < 1400 ? Math.min(2.2, 1600 / Math.max(width, 1)) : 1;
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);

  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(sourceCanvasOrImage, 0, 0, canvas.width, canvas.height);

  // Light grayscale + contrast enhancement
  const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    const contrasted = Math.min(255, Math.max(0, (gray - 128) * 1.25 + 128));
    data[i] = contrasted;
    data[i + 1] = contrasted;
    data[i + 2] = contrasted;
  }
  ctx.putImageData(imgData, 0, 0);

  return canvas;
}

async function loadImageElement(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Failed to load uploaded image for OCR'));
      image.src = url;
    });
    return img;
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function runOcrOnCanvas(canvas, onProgress) {
  const worker = await createWorker('eng', 1, {
    logger: (m) => {
      if (m.status === 'recognizing text' && typeof onProgress === 'function') {
        onProgress(Math.round((m.progress || 0) * 100));
      }
    },
  });

  try {
    const result = await worker.recognize(canvas, {}, { blocks: true });
    const data = result?.data || {};
    const extractedLines = [];

    for (const block of data.blocks || []) {
      for (const para of block.paragraphs || []) {
        for (const line of para.lines || []) {
          const text = (line.text || '').trim();
          if (!text) continue;
          extractedLines.push({
            text,
            confidence:
              typeof line.confidence === 'number'
                ? line.confidence
                : data.confidence || 0,
          });
        }
      }
    }

    if (extractedLines.length === 0 && Array.isArray(data.lines)) {
      for (const line of data.lines) {
        const text = (line.text || '').trim();
        if (!text) continue;
        extractedLines.push({
          text,
          confidence:
            typeof line.confidence === 'number'
              ? line.confidence
              : data.confidence || 0,
        });
      }
    }

    return {
      text: (data.text || '').trim(),
      lines:
        extractedLines.length > 0
          ? extractedLines
          : (data.text || '')
              .split(/\r?\n/)
              .map((t) => ({ text: t.trim(), confidence: data.confidence || 0 }))
              .filter((l) => l.text.length > 0),
      averageConfidence: Math.round(data.confidence || 0),
    };
  } finally {
    await worker.terminate();
  }
}

/**
 * Extract text and structured lines from an uploaded PDF, JPG, or PNG file.
 */
export async function extractMedicalReportDocument(file, onStatusUpdate) {
  const isPdf =
    file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');

  if (!isPdf) {
    onStatusUpdate?.('Preparing image for OCR...', 10);
    const img = await loadImageElement(file);
    const processedCanvas = preprocessToCanvas(img);

    onStatusUpdate?.('Running OCR text recognition...', 25);
    const ocrResult = await runOcrOnCanvas(processedCanvas, (pct) => {
      onStatusUpdate?.(`Running OCR text recognition (${pct}%)...`, 25 + Math.round(pct * 0.7));
    });

    return {
      text: ocrResult.text,
      lines: ocrResult.lines,
      extractionMethod: 'Image OCR (Tesseract)',
      pageCount: 1,
      averageConfidence: ocrResult.averageConfidence,
    };
  }

  // Handle PDF: try digital text extraction first; fallback to page-by-page OCR if scanned
  onStatusUpdate?.('Reading PDF document...', 15);
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  const pageCount = pdf.numPages;

  const allLines = [];
  for (let pageNum = 1; pageNum <= pageCount; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const textContent = await page.getTextContent();
    const pageLines = reconstructLinesFromPdfItems(textContent.items || []);
    for (const lineText of pageLines) {
      allLines.push({ text: lineText, confidence: 100 });
    }
  }

  const combinedText = allLines.map((l) => l.text).join('\n').trim();
  if (combinedText.length >= 30) {
    onStatusUpdate?.('Extracted text directly from digital PDF.', 100);
    return {
      text: combinedText,
      lines: allLines,
      extractionMethod: 'Digital PDF Text Extraction',
      pageCount,
      averageConfidence: 100,
    };
  }

  // Scanned / image-only PDF fallback -> render pages & run OCR
  onStatusUpdate?.('Scanned PDF detected. Running OCR on pages...', 25);
  const ocrLines = [];
  const textChunks = [];
  let confSum = 0;

  const pagesToProcess = Math.min(pageCount, 5);
  for (let pageNum = 1; pageNum <= pagesToProcess; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const viewport = page.getViewport({ scale: 2.0 });
    const canvas = document.createElement('canvas');
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    const ctx = canvas.getContext('2d');
    await page.render({ canvasContext: ctx, viewport }).promise;

    const processedCanvas = preprocessToCanvas(canvas);
    const pageOcr = await runOcrOnCanvas(processedCanvas, (pct) => {
      const base = 25 + Math.round(((pageNum - 1) / pagesToProcess) * 70);
      const step = Math.round((pct / 100) * (70 / pagesToProcess));
      onStatusUpdate?.(`OCR on PDF page ${pageNum}/${pagesToProcess} (${pct}%)...`, base + step);
    });

    ocrLines.push(...pageOcr.lines);
    if (pageOcr.text) textChunks.push(pageOcr.text);
    confSum += pageOcr.averageConfidence;
  }

  return {
    text: textChunks.join('\n\n'),
    lines: ocrLines,
    extractionMethod: 'Scanned PDF OCR (Tesseract)',
    pageCount,
    averageConfidence: Math.round(confSum / Math.max(pagesToProcess, 1)),
  };
}
