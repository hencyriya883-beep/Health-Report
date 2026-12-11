import React, { useState } from 'react';
import { Info, FileText, Eye, EyeOff } from 'lucide-react';
import { useReport } from '../context/ReportContext';
import './SampleBanner.css';

export default function SampleBanner({ allowSwitch = false }) {
  const {
    activeReport,
    sampleReports,
    selectedSampleId,
    setSelectedSampleId,
    uploadedFile,
    dataSourceMode,
    setDataSourceMode,
  } = useReport();

  const [showRawText, setShowRawText] = useState(false);

  if (dataSourceMode === 'uploaded' && !activeReport.isSample) {
    const uncertainCount = activeReport.tests.filter((t) => t.isUncertain).length;

    return (
      <div className="sample-banner is-extracted" role="region" aria-label="Uploaded report extraction status">
        <div className="sample-banner-main">
          <span className="sample-badge extracted-badge">EXTRACTED REPORT</span>
          <div className="sample-banner-copy">
            <p className="sample-banner-title">
              <FileText size={16} aria-hidden="true" />
              Viewing extracted data from: <strong>{uploadedFile?.name || activeReport.title}</strong>
            </p>
            <p className="sample-banner-note">
              Method: <strong>{activeReport.extractionMethod}</strong>
              {typeof activeReport.averageConfidence === 'number' &&
                activeReport.averageConfidence > 0 && (
                  <> · Avg. OCR Confidence: <strong>{activeReport.averageConfidence}%</strong></>
                )}
              {uncertainCount > 0 && (
                <> · <strong>{uncertainCount}</strong> item(s) flagged for manual confirmation</>
              )}
            </p>

            {showRawText && activeReport.rawText && (
              <pre className="raw-ocr-preview">{activeReport.rawText}</pre>
            )}
          </div>
        </div>

        <div className="banner-right-actions">
          {activeReport.rawText && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setShowRawText((prev) => !prev)}
            >
              {showRawText ? <EyeOff size={14} /> : <Eye size={14} />}
              {showRawText ? 'Hide Raw Text' : 'View Extracted Text'}
            </button>
          )}
          {allowSwitch && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setDataSourceMode('sample')}
            >
              Switch to Sample Demo
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="sample-banner" role="region" aria-label="Sample data notice">
      <div className="sample-banner-main">
        <span className="sample-badge">SAMPLE DATA</span>
        <div className="sample-banner-copy">
          <p className="sample-banner-title">
            <Info size={16} aria-hidden="true" />
            Viewing: <strong>{activeReport.title}</strong> ({activeReport.patientLabel})
          </p>
          <p className="sample-banner-note">
            Values shown below are <strong>sample medical report data</strong> for
            educational demonstration only and do not represent a patient report or
            medical diagnosis.
          </p>
        </div>
      </div>

      <div className="banner-right-actions">
        {uploadedFile && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setDataSourceMode('uploaded')}
          >
            Back to Uploaded Report
          </button>
        )}
        {allowSwitch && (
          <div className="sample-switcher">
            <label htmlFor="sample-dataset-select">Sample Dataset:</label>
            <select
              id="sample-dataset-select"
              value={selectedSampleId}
              onChange={(e) => setSelectedSampleId(e.target.value)}
            >
              {sampleReports.map((report) => (
                <option key={report.id} value={report.id}>
                  {report.title}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
    </div>
  );
}
