import React, { createContext, useContext, useState, useEffect } from 'react';
import { SAMPLE_REPORTS, SUPPORTED_LANGUAGES } from '../data/sampleReports';

const ReportContext = createContext(null);

export function ReportProvider({ children }) {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState('kn');
  const [selectedSampleId, setSelectedSampleId] = useState(SAMPLE_REPORTS[0].id);

  // Clean up object URLs when preview changes or unmounts
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleFileUpload = (file) => {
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
  };

  const removeUploadedFile = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setUploadedFile(null);
    setPreviewUrl(null);
  };

  const activeReport =
    SAMPLE_REPORTS.find((report) => report.id === selectedSampleId) ||
    SAMPLE_REPORTS[0];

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
        selectedLanguage,
        setSelectedLanguage,
        activeLanguageObj,
        selectedSampleId,
        setSelectedSampleId,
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
