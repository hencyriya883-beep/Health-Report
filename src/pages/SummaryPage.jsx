import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Download,
  Printer,
  AlertTriangle,
  CheckCircle2,
  ClipboardList,
  ShieldAlert,
  Languages,
  HelpCircle,
} from 'lucide-react';
import { useReport } from '../context/ReportContext';
import { UI_TRANSLATIONS } from '../data/sampleReports';
import WorkflowStepper from '../components/WorkflowStepper';
import SampleBanner from '../components/SampleBanner';
import StatusBadge from '../components/StatusBadge';
import './SummaryPage.css';

export default function SummaryPage() {
  const navigate = useNavigate();
  const {
    activeReport,
    uploadedFile,
    selectedLanguage,
    setSelectedLanguage,
    activeLanguageObj,
    supportedLanguages,
  } = useReport();

  const tests = activeReport.tests || [];
  const uncertainTests = tests.filter(
    (test) => test.isUncertain || test.status === 'Needs Confirmation'
  );
  const outOfRangeTests = tests.filter(
    (test) => !test.isUncertain && (test.status === 'High' || test.status === 'Low')
  );
  const normalTests = tests.filter(
    (test) => !test.isUncertain && test.status === 'Within Range'
  );

  const localeMeta = UI_TRANSLATIONS[selectedLanguage] || UI_TRANSLATIONS.kn;

  const handleDownloadReport = () => {
    const sourceLine = activeReport.isSample
      ? `DATASET STATUS : SAMPLE DATA (${activeReport.title})`
      : `DATASET STATUS : EXTRACTED FROM UPLOADED REPORT (${uploadedFile?.name || activeReport.title})`;

    const lines = [
      '==================================================================',
      'AI MEDICAL REPORT TRANSLATOR AND INTERPRETER — SUMMARY REPORT',
      '==================================================================',
      sourceLine,
      `PATIENT PROFILE: ${activeReport.patientLabel}`,
      `TARGET LANGUAGE: ${activeLanguageObj.name} (${activeLanguageObj.nativeName})`,
      activeReport.extractionMethod
        ? `EXTRACTION     : ${activeReport.extractionMethod}`
        : 'EXTRACTION     : Sample Reference Dataset',
      `GENERATED AT   : ${new Date().toLocaleString()}`,
      '',
      '--- SIMPLE ENGLISH SUMMARY ---',
      activeReport.summaryOverview.en,
      '',
      `--- TRANSLATED SUMMARY (${activeLanguageObj.name.toUpperCase()}) ---`,
      activeReport.summaryOverview[selectedLanguage] ||
        activeReport.summaryOverview.en,
      '',
      ...(uncertainTests.length > 0
        ? [
            '--- READINGS REQUIRING MANUAL CONFIRMATION (EXPLANATION WITHHELD) ---',
            ...uncertainTests.map(
              (t) =>
                `* ${t.name}: ${t.value || 'Missing'} ${t.unit} [Needs Confirmation] | Reference Range: ${t.referenceRange}\n  Reason: ${(t.uncertaintyReasons || []).join('; ')}`
            ),
            '',
          ]
        : []),
      '--- VALUES OUTSIDE REFERENCE RANGE (HIGH / LOW) ---',
      ...(outOfRangeTests.length > 0
        ? outOfRangeTests.map(
            (t) =>
              `* ${t.name}: ${t.value} ${t.unit} [${t.status.toUpperCase()}] | Reference Range: ${t.referenceRange}\n  English: ${t.simpleEnglish}\n  ${activeLanguageObj.name}: ${t.translations[selectedLanguage] || t.simpleEnglish}`
          )
        : ['None — no confirmed tests outside the reference range.']),
      '',
      '--- VALUES WITHIN REFERENCE RANGE ---',
      ...(normalTests.length > 0
        ? normalTests.map(
            (t) =>
              `* ${t.name}: ${t.value} ${t.unit} [Within Range] | Reference Range: ${t.referenceRange}`
          )
        : ['None confirmed within reference range.']),
      '',
      '--- IMPORTANT MEDICAL DISCLAIMER ---',
      activeReport.isSample
        ? 'This summary uses SAMPLE DATA for educational and demonstration purposes.'
        : 'Values above were extracted directly from your uploaded report without alteration.',
      'No medical values were changed and no medical diagnosis is provided.',
      'Always consult a qualified healthcare professional to interpret lab results.',
      '==================================================================',
    ];

    const blob = new Blob([lines.join('\n')], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${activeReport.isSample ? activeReport.id : 'uploaded-report'}-summary-${selectedLanguage}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="container summary-page">
      <div className="no-print">
        <WorkflowStepper />
      </div>

      <div className="page-header summary-header-row">
        <div>
          <span className="page-eyebrow">Step 4 · Final Overview &amp; Export</span>
          <h1 className="page-title">Medical Report Summary</h1>
          <p className="page-subtitle">
            A clear, patient-friendly summary highlighting values outside reference
            ranges in English and {activeLanguageObj.name} (
            {activeLanguageObj.nativeName}).
          </p>
        </div>

        <div className="summary-top-actions no-print">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => window.print()}
          >
            <Printer size={17} aria-hidden="true" />
            Print / Save PDF
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleDownloadReport}
          >
            <Download size={17} aria-hidden="true" />
            Download Report
          </button>
        </div>
      </div>

      <SampleBanner allowSwitch />

      {/* Simple Summary Card */}
      <section className="card summary-overview-card">
        <div className="summary-card-head">
          <div className="summary-title-group">
            <ClipboardList size={20} aria-hidden="true" />
            <h2>Simple Report Summary</h2>
          </div>

          <div className="summary-lang-select no-print">
            <Languages size={15} aria-hidden="true" />
            <label htmlFor="summary-lang">Language:</label>
            <select
              id="summary-lang"
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
            >
              {supportedLanguages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name} ({lang.nativeName})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="summary-bilingual-blocks">
          <div className="summary-text-box">
            <span className="summary-box-label">In Simple English</span>
            <p>{activeReport.summaryOverview.en}</p>
          </div>
          <div className="summary-text-box translated">
            <span className="summary-box-label">
              {localeMeta.summaryHeading} ({activeLanguageObj.name})
            </span>
            <p>{activeReport.summaryOverview[selectedLanguage]}</p>
          </div>
        </div>
      </section>

      {/* Uncertain Readings Requiring Confirmation */}
      {uncertainTests.length > 0 && (
        <section className="card uncertain-summary-section">
          <div className="section-title-row">
            <HelpCircle size={20} className="uncertain-icon" aria-hidden="true" />
            <div>
              <h2>Readings Requiring Manual Confirmation ({uncertainTests.length})</h2>
              <p>
                These OCR readings or reference ranges were uncertain, so no automated
                interpretation was generated. Return to the Analysis page to confirm
                them against your original report.
              </p>
            </div>
          </div>

          <div className="attention-cards">
            {uncertainTests.map((test) => (
              <div key={test.id} className="attention-card is-uncertain">
                <div className="attention-card-top">
                  <div>
                    <span className="attention-sample-chip">NEEDS CONFIRMATION</span>
                    <h3>{test.name}</h3>
                  </div>
                  <StatusBadge status={test.status} />
                </div>
                <div className="attention-numbers">
                  <div>
                    <span>Extracted Value</span>
                    <strong>
                      {test.value || '—'} {test.unit}
                    </strong>
                  </div>
                  <div>
                    <span>Reference Range</span>
                    <strong>{test.referenceRange}</strong>
                  </div>
                </div>
                <p className="attention-explain">
                  {(test.uncertaintyReasons || []).join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Highlighted Out-of-Range Values */}
      <section className="card attention-section">
        <div className="section-title-row">
          <AlertTriangle size={20} className="attention-icon" aria-hidden="true" />
          <div>
            <h2>Values Outside Reference Range ({outOfRangeTests.length})</h2>
            <p>
              These confirmed values are above or below the report&apos;s reference
              range. They are not a diagnosis—please review them with a qualified
              doctor.
            </p>
          </div>
        </div>

        {outOfRangeTests.length === 0 ? (
          <p className="all-normal-msg">
            No confirmed tests are outside the report&apos;s reference range.
          </p>
        ) : (
          <div className="attention-cards">
            {outOfRangeTests.map((test) => (
              <div
                key={test.id}
                className={`attention-card ${
                  test.status === 'High' ? 'is-high' : 'is-low'
                }`}
              >
                <div className="attention-card-top">
                  <div>
                    <span className="attention-sample-chip">
                      {activeReport.isSample ? 'SAMPLE DATA' : 'EXTRACTED VALUE'}
                    </span>
                    <h3>{test.name}</h3>
                  </div>
                  <StatusBadge status={test.status} />
                </div>

                <div className="attention-numbers">
                  <div>
                    <span>Measured Value</span>
                    <strong>
                      {test.value} {test.unit}
                    </strong>
                  </div>
                  <div>
                    <span>Reference Range</span>
                    <strong>{test.referenceRange}</strong>
                  </div>
                </div>

                <p className="attention-explain">{test.simpleEnglish}</p>
                <p className="attention-translated">
                  <strong>{activeLanguageObj.nativeName}:</strong>{' '}
                  {test.translations[selectedLanguage]}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Within Range Values Compact Table */}
      <section className="card normal-summary-section">
        <div className="section-title-row">
          <CheckCircle2 size={20} className="normal-icon" aria-hidden="true" />
          <div>
            <h2>Values Within Reference Range ({normalTests.length})</h2>
            <p>
              These confirmed measurements fall within the reference range printed on
              the report.
            </p>
          </div>
        </div>

        <div className="table-wrap">
          <table className="summary-table">
            <thead>
              <tr>
                <th>Test Name</th>
                <th>{activeReport.isSample ? 'Sample Value' : 'Extracted Value'}</th>
                <th>Reference Range</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {normalTests.length === 0 ? (
                <tr>
                  <td colSpan={4}>No confirmed within-range tests in this report.</td>
                </tr>
              ) : (
                normalTests.map((test) => (
                  <tr key={test.id}>
                    <td>
                      <strong>{test.name}</strong>
                    </td>
                    <td>
                      {test.value} {test.unit}
                    </td>
                    <td>{test.referenceRange}</td>
                    <td>
                      <StatusBadge status={test.status} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Medical Disclaimer */}
      <div className="summary-disclaimer">
        <ShieldAlert size={18} aria-hidden="true" />
        <p>
          <strong>Important Notice:</strong>{' '}
          {activeReport.isSample
            ? 'All test numbers shown above belong to clearly labeled Sample Data and have not been altered.'
            : 'All test numbers shown above were extracted directly from your uploaded report without modification.'}{' '}
          This tool explains medical terms in plain language and translates them for
          easier reading—it does not provide medical diagnoses or treatment advice.
        </p>
      </div>

      <div className="page-actions no-print">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate('/translation')}
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Back to Translation
        </button>
        <button
          type="button"
          className="btn btn-primary btn-lg"
          onClick={handleDownloadReport}
        >
          <Download size={18} aria-hidden="true" />
          Download Report (.txt)
        </button>
      </div>
    </div>
  );
}
