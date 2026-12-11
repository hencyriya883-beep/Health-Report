import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  UploadCloud,
  FileText,
  Image as ImageIcon,
  Trash2,
  Languages,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  Database,
} from 'lucide-react';
import { useReport } from '../context/ReportContext';
import WorkflowStepper from '../components/WorkflowStepper';
import './UploadPage.css';

const ACCEPTED_MIME_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];
const ACCEPTED_EXTENSIONS = ['.pdf', '.jpg', '.jpeg', '.png'];

function formatBytes(bytes) {
  if (!bytes) return '0 KB';
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function UploadPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const {
    uploadedFile,
    previewUrl,
    handleFileUpload,
    removeUploadedFile,
    isExtracting,
    extractionProgress,
    extractionError,
    extractedReport,
    selectedLanguage,
    setSelectedLanguage,
    supportedLanguages,
    selectedSampleId,
    setSelectedSampleId,
    sampleReports,
    setDataSourceMode,
  } = useReport();

  const validateAndAttach = (file) => {
    if (!file) return;
    const lowerName = file.name.toLowerCase();
    const hasValidExt = ACCEPTED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    const hasValidMime = ACCEPTED_MIME_TYPES.includes(file.type);

    if (!hasValidExt && !hasValidMime) {
      setUploadError(
        'Unsupported file format. Please upload a PDF, JPG, or PNG medical report.'
      );
      return;
    }

    setUploadError('');
    handleFileUpload(file);
  };

  const onFileChange = (e) => {
    const file = e.target.files?.[0];
    validateAndAttach(file);
    e.target.value = '';
  };

  const onDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    validateAndAttach(file);
  };

  const onDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const onDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  return (
    <div className="container upload-page">
      <WorkflowStepper />

      <div className="page-header">
        <span className="page-eyebrow">Step 1 · Document &amp; Language</span>
        <h1 className="page-title">Upload Medical Report</h1>
        <p className="page-subtitle">
          Upload a PDF, JPG, or PNG copy of your lab report and choose the language you
          want explanations translated into. You can also explore with our clearly
          labeled sample reports.
        </p>
      </div>

      <div className="upload-grid">
        {/* Left Column: File Upload */}
        <section className="card upload-card">
          <div className="card-heading">
            <h2>1. Select Report File</h2>
            <span className="format-pill">PDF · JPG · PNG</span>
          </div>

          <div
            className={`dropzone ${dragActive ? 'drag-active' : ''}`}
            onDrop={onDrop}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            aria-label="Upload PDF, JPG, or PNG medical report"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
              onChange={onFileChange}
              hidden
            />
            <div className="dropzone-icon" aria-hidden="true">
              <UploadCloud size={34} />
            </div>
            <p className="dropzone-title">
              Drag &amp; drop your report here, or{' '}
              <span className="browse-link">browse device</span>
            </p>
            <p className="dropzone-hint">
              Accepted formats: PDF, JPG, PNG (files stay locally in your browser)
            </p>
          </div>

          {uploadError && (
            <div className="upload-error" role="alert">
              <AlertTriangle size={16} aria-hidden="true" />
              <span>{uploadError}</span>
            </div>
          )}

          {uploadedFile ? (
            <div className="uploaded-file-box" aria-live="polite">
              <div className="uploaded-file-header">
                <div className="file-meta">
                  <span className="file-type-icon" aria-hidden="true">
                    {uploadedFile.type === 'application/pdf' ? (
                      <FileText size={22} />
                    ) : (
                      <ImageIcon size={22} />
                    )}
                  </span>
                  <div>
                    <p className="file-name">{uploadedFile.name}</p>
                    <p className="file-details">
                      {formatBytes(uploadedFile.size)} · Attached at{' '}
                      {uploadedFile.uploadedAt}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-danger-outline btn-sm"
                  onClick={removeUploadedFile}
                >
                  <Trash2 size={15} aria-hidden="true" />
                  Remove File
                </button>
              </div>

              {previewUrl && (
                <div className="image-preview-wrap">
                  <img
                    src={previewUrl}
                    alt={`Preview of ${uploadedFile.name}`}
                    className="uploaded-image-preview"
                  />
                </div>
              )}

              {isExtracting && (
                <div className="extraction-progress-box" aria-live="polite">
                  <div className="progress-header">
                    <span>{extractionProgress.message || 'Extracting report text...'}</span>
                    <strong>{extractionProgress.percent}%</strong>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${extractionProgress.percent}%` }}
                    />
                  </div>
                </div>
              )}

              {!isExtracting && extractionError && (
                <div className="upload-error" role="alert">
                  <AlertTriangle size={16} aria-hidden="true" />
                  <span>{extractionError}</span>
                </div>
              )}

              {!isExtracting && extractedReport && extractedReport.tests.length > 0 && (
                <p className="frontend-demo-note">
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>
                    Extracted <strong>{extractedReport.tests.length} test(s)</strong> via{' '}
                    <strong>{extractedReport.extractionMethod}</strong>
                    {extractedReport.tests.some((t) => t.isUncertain)
                      ? ` (${extractedReport.tests.filter((t) => t.isUncertain).length} flagged for manual confirmation)`
                      : ''}
                    . Values are taken directly from your report.
                  </span>
                </p>
              )}
            </div>
          ) : (
            <div className="no-file-note">
              No file uploaded yet. You can upload a file above or proceed directly
              using a sample medical report dataset.
            </div>
          )}
        </section>

        {/* Right Column: Language & Sample Dataset Selection */}
        <div className="upload-side-column">
          <section className="card">
            <div className="card-heading">
              <h2>2. Select Target Language</h2>
              <Languages size={20} className="heading-icon" aria-hidden="true" />
            </div>
            <p className="field-help">
              Choose the language for the translated explanations and summary:
            </p>

            <div className="language-grid" role="radiogroup" aria-label="Target language">
              {supportedLanguages.map((lang) => {
                const selected = selectedLanguage === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    className={`language-option ${selected ? 'selected' : ''}`}
                    onClick={() => setSelectedLanguage(lang.code)}
                  >
                    <span className="lang-native">{lang.nativeName}</span>
                    <span className="lang-name">{lang.name}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="card">
            <div className="card-heading">
              <h2>3. Sample Report Dataset</h2>
              <span className="sample-pill">
                <Database size={13} aria-hidden="true" />
                SAMPLE DATA
              </span>
            </div>
            <p className="field-help">
              Optional demo data if you do not have a report file to upload right now:
            </p>

            <div className="sample-dataset-list">
              {sampleReports.map((report) => {
                const isSelected = selectedSampleId === report.id && !uploadedFile;
                return (
                  <label
                    key={report.id}
                    className={`dataset-option ${isSelected ? 'selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="sample-report"
                      value={report.id}
                      checked={selectedSampleId === report.id}
                      onChange={() => {
                        setSelectedSampleId(report.id);
                        setDataSourceMode('sample');
                      }}
                    />
                    <div>
                      <strong>{report.title}</strong>
                      <span>
                        {report.tests.length} sample tests · {report.patientLabel}
                      </span>
                    </div>
                  </label>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      <div className="page-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate('/')}
        >
          Back to Home
        </button>
        <button
          type="button"
          className="btn btn-primary btn-lg"
          disabled={isExtracting}
          onClick={() => navigate('/analysis')}
        >
          {isExtracting ? 'Extracting Report...' : 'Analyze Report'}
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
