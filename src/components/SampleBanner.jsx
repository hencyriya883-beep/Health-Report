import React from 'react';
import { Info, FileText } from 'lucide-react';
import { useReport } from '../context/ReportContext';
import './SampleBanner.css';

export default function SampleBanner({ allowSwitch = false }) {
  const {
    activeReport,
    sampleReports,
    selectedSampleId,
    setSelectedSampleId,
    uploadedFile,
  } = useReport();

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
            {uploadedFile ? (
              <>
                <FileText size={14} aria-hidden="true" /> Uploaded file{' '}
                <strong>{uploadedFile.name}</strong> is attached in the browser. Because
                backend OCR/AI parsing is not connected yet, the values below are{' '}
                <strong>sample medical report data</strong> shown for demonstration
                without altering any numbers or creating diagnoses.
              </>
            ) : (
              <>
                Values shown below are <strong>sample medical report data</strong> for
                educational demonstration only and do not represent a medical diagnosis.
              </>
            )}
          </p>
        </div>
      </div>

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
  );
}
