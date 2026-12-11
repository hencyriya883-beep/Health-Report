import React, { createContext, useContext, useState, useEffect } from 'react';
import { SAMPLE_REPORTS, SUPPORTED_LANGUAGES } from '../data/sampleReports';
import { extractMedicalReportDocument } from '../utils/documentExtractor';
import {
  parseMedicalReport,
  parseNumericToken,
  parseReferenceRange,
  classifyValueAgainstRange,
  normalizeUnit,
} from '../utils/reportParser';
import {
  enrichExtractedReport,
  buildTestExplanation,
  buildReportSummaryOverview,
} from '../utils/translator';

const ReportContext = createContext(null);

export function ReportProvider({ children }) {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState('kn');
  const [selectedSampleId, setSelectedSampleId] = useState(SAMPLE_REPORTS[0].id);
  const [dataSourceMode, setDataSourceMode] = useState('sample');

  const [isExtracting, setIsExtracting] = useState(false);
  const [extractionProgress, setExtractionProgress] = useState({ message: '', percent: 0 });
  const [extractionError, setExtractionError] = useState('');
  const [extractedReport, setExtractedReport] = useState(null);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleFileUpload = async (file) => {
    if (!file) return;
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setUploadedFile({
      name: file.name,
      size: file.size,
      type: file.type,
      uploadedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });

    if (file.type.startsWith('image/')) {
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      setPreviewUrl(null);
    }

    // Switch strictly to uploaded mode — never leak sample data as uploaded report data
    setDataSourceMode('uploaded');
    setIsExtracting(true);
    setExtractionError('');
    setExtractedReport(null);
    setExtractionProgress({ message: 'Starting document extraction...', percent: 5 });

    try {
      const extracted = await extractMedicalReportDocument(file, (message, percent) => {
        setExtractionProgress({ message, percent });
      });

      const parseInput =
        extracted.lines && extracted.lines.length > 0 ? extracted.lines : extracted.text;
      const parsed = parseMedicalReport(parseInput);

      const enriched = enrichExtractedReport(parsed.tests, {
        fileName: file.name,
        extractionMethod: extracted.extractionMethod,
        averageConfidence: extracted.averageConfidence,
        rawText: extracted.text,
      });

      setExtractedReport(enriched);
      setExtractionProgress({ message: 'Extraction complete', percent: 100 });

      if (!extracted.text || parsed.tests.length === 0) {
        setExtractionError(
          'No structured lab test rows could be confidently identified from this file. Inspect the extracted text below or verify the image clarity.'
        );
      }
    } catch (err) {
      setExtractionError(
        err?.message || 'Failed to extract text from the uploaded medical report.'
      );
      setExtractedReport({
        id: `uploaded-error-${Date.now()}`,
        title: file.name,
        isSample: false,
        patientLabel: 'Uploaded Patient Report (Extraction Failed)',
        extractionMethod: 'Failed',
        averageConfidence: 0,
        rawText: '',
        summaryOverview: {
          en: 'Extraction failed. No values were invented.',
          kn: 'ವರದಿಯಿಂದ ದತ್ತಾಂಶವನ್ನು ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
          hi: 'रिपोर्ट से डेटा निकाला नहीं जा सका।',
          ta: 'அறிக்கையிலிருந்து தரவைப் பிரித்தெடுக்க முடியவில்லை.',
          te: 'నివేదిక నుండి డేటాను సేకరించడం సాధ్యం కాలేదు.',
          es: 'No se pudo extraer texto del informe.',
        },
        tests: [],
      });
    } finally {
      setIsExtracting(false);
    }
  };

  const removeUploadedFile = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setUploadedFile(null);
    setPreviewUrl(null);
    setExtractedReport(null);
    setExtractionError('');
    setIsExtracting(false);
    setExtractionProgress({ message: '', percent: 0 });
    setDataSourceMode('sample');
  };

  const useSampleDataset = (sampleId) => {
    setSelectedSampleId(sampleId);
    if (!uploadedFile) {
      setDataSourceMode('sample');
    }
  };

  /**
   * Manually confirm or correct an uncertain OCR test reading from the original report.
   */
  const confirmUncertainTest = (testId, { value, unit, referenceRange }) => {
    if (!extractedReport) return { ok: false, error: 'No uploaded report active.' };

    const valueParsed = parseNumericToken(value);
    if (valueParsed.hasOcrAmbiguity || !Number.isFinite(valueParsed.numericValue)) {
      return {
        ok: false,
        error: valueParsed.reason || 'Please enter a valid numeric value (e.g. 11.4).',
      };
    }

    const rangeInfo = parseReferenceRange(referenceRange);
    if (rangeInfo.isUncertain || !rangeInfo.parsedRange) {
      return {
        ok: false,
        error:
          rangeInfo.reason ||
          'Please enter a valid reference range (e.g. 12.0 - 15.5 or < 200).',
      };
    }

    const cleanUnit = normalizeUnit(unit);
    if (cleanUnit && rangeInfo.rangeUnit) {
      const u1 = cleanUnit.toLowerCase().replace(/\s+/g, '');
      const u2 = rangeInfo.rangeUnit.toLowerCase().replace(/\s+/g, '');
      if (u1 !== u2) {
        return {
          ok: false,
          error: `Unit mismatch: value unit (${cleanUnit}) does not match range unit (${rangeInfo.rangeUnit}).`,
        };
      }
    }

    const status = classifyValueAgainstRange(
      valueParsed.numericValue,
      rangeInfo.parsedRange,
      {
        isUncertain: false,
        valueUnit: cleanUnit,
        rangeUnit: rangeInfo.rangeUnit,
      }
    );

    const langs = ['kn', 'hi', 'ta', 'te', 'es'];
    const updatedTests = extractedReport.tests.map((test) => {
      if (test.id !== testId) return test;

      const updatedTest = {
        ...test,
        value: valueParsed.raw,
        numericValue: valueParsed.numericValue,
        unit: cleanUnit || rangeInfo.rangeUnit || '',
        referenceRange: rangeInfo.display,
        parsedRange: rangeInfo.parsedRange,
        rangeUnit: rangeInfo.rangeUnit,
        status,
        isUncertain: status === 'Needs Confirmation',
        uncertaintyReasons: [],
        confirmedByUser: true,
      };

      updatedTest.simpleEnglish = buildTestExplanation(updatedTest, 'en');
      const translations = {};
      for (const code of langs) {
        translations[code] = buildTestExplanation(updatedTest, code);
      }
      updatedTest.translations = translations;
      return updatedTest;
    });

    setExtractedReport({
      ...extractedReport,
      tests: updatedTests,
      summaryOverview: buildReportSummaryOverview(updatedTests),
    });

    return { ok: true };
  };

  const sampleReport =
    SAMPLE_REPORTS.find((report) => report.id === selectedSampleId) ||
    SAMPLE_REPORTS[0];

  const activeReport =
    dataSourceMode === 'uploaded'
      ? extractedReport || {
          id: 'extracting',
          title: uploadedFile?.name || 'Uploaded Report',
          isSample: false,
          patientLabel: 'Uploaded Patient Report',
          rawText: '',
          summaryOverview: {
            en: 'Extracting report contents...',
            kn: 'ವರದಿಯನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...',
            hi: 'रिपोर्ट पढ़ी जा रही है...',
            ta: 'அறிக்கை படிக்கப்படுகிறது...',
            te: 'నివేదిక చదవబడుతోంది...',
            es: 'Extrayendo informe...',
          },
          tests: [],
        }
      : sampleReport;

  const activeLanguageObj =
    SUPPORTED_LANGUAGES.find((lang) => lang.code === selectedLanguage) ||
    SUPPORTED_LANGUAGES[0];

  return (
    <ReportContext.Provider
      value={{
        uploadedFile,
        previewUrl,
        handleFileUpload,
        removeUploadedFile,
        dataSourceMode,
        setDataSourceMode,
        isExtracting,
        extractionProgress,
        extractionError,
        extractedReport,
        confirmUncertainTest,
        selectedLanguage,
        setSelectedLanguage,
        activeLanguageObj,
        selectedSampleId,
        setSelectedSampleId: useSampleDataset,
        activeReport,
        sampleReports: SAMPLE_REPORTS,
        supportedLanguages: SUPPORTED_LANGUAGES,
      }}
    >
      {children}
    </ReportContext.Provider>
  );
}

export function useReport() {
  const context = useContext(ReportContext);
  if (!context) {
    throw new Error('useReport must be used within a ReportProvider');
  }
  return context;
}
