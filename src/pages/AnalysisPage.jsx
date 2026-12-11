import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Stethoscope,
  Activity,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  Check,
} from 'lucide-react';
import { useReport } from '../context/ReportContext';
import WorkflowStepper from '../components/WorkflowStepper';
import SampleBanner from '../components/SampleBanner';
import StatusBadge from '../components/StatusBadge';
import './AnalysisPage.css';

const BASE_FILTER_OPTIONS = ['All', 'Within Range', 'High', 'Low', 'Needs Confirmation'];

function ConfirmReadingForm({ test, onConfirm }) {
  const [value, setValue] = useState(test.value || '');
  const [unit, setUnit] = useState(test.unit || '');
  const [referenceRange, setReferenceRange] = useState(
    test.referenceRange && test.referenceRange !== 'Not found in report'
      ? test.referenceRange
      : ''
  );
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = onConfirm(test.id, { value, unit, referenceRange });
    if (!res.ok) {
      setError(res.error);
    } else {
      setError('');
    }
  };

  return (
    <form className="confirm-reading-form" onSubmit={handleSubmit}>
      <div className="confirm-fields-grid">
        <div>
          <label htmlFor={`val-${test.id}`}>Exact Value</label>
          <input
            id={`val-${test.id}`}
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="e.g. 11.4"
            required
          />
        </div>
        <div>
          <label htmlFor={`unit-${test.id}`}>Unit</label>
          <input
            id={`unit-${test.id}`}
            type="text"
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            placeholder="e.g. g/dL"
          />
        </div>
        <div>
          <label htmlFor={`range-${test.id}`}>Report Reference Range</label>
          <input
            id={`range-${test.id}`}
            type="text"
            value={referenceRange}
            onChange={(e) => setReferenceRange(e.target.value)}
            placeholder="e.g. 12.0 - 15.5 or < 200"
            required
          />
        </div>
      </div>

      {error && <p className="confirm-error">{error}</p>}

      <button type="submit" className="btn btn-primary btn-sm">
        <Check size={15} aria-hidden="true" />
        Confirm &amp; Generate Explanation
      </button>
    </form>
  );
}

export default function AnalysisPage() {
  const navigate = useNavigate();
  const { activeReport, confirmUncertainTest, isExtracting, extractionError } =
    useReport();
  const [statusFilter, setStatusFilter] = useState('All');

  const tests = activeReport.tests || [];
  const totalCount = tests.length;
  const normalCount = tests.filter((t) => t.status === 'Within Range').length;
  const highCount = tests.filter((t) => t.status === 'High').length;
  const lowCount = tests.filter((t) => t.status === 'Low').length;
  const uncertainCount = tests.filter(
    (t) => t.isUncertain || t.status === 'Needs Confirmation'
  ).length;

  const filteredTests =
    statusFilter === 'All'
      ? tests
      : tests.filter((test) => test.status === statusFilter);

  return (
    <div className="container analysis-page">
      <WorkflowStepper />

      <div className="page-header">
        <span className="page-eyebrow">Step 2 · Plain-English Breakdown</span>
        <h1 className="page-title">Report Analysis</h1>
        <p className="page-subtitle">
          Each test below shows its exact value, reference range from the report,
          status, and a plain-English explanation. Uncertain OCR readings are flagged
          for confirmation before any explanation is generated.
        </p>
      </div>

      <SampleBanner allowSwitch />

      {isExtracting ? (
        <div className="card empty-filter-card">
          Extracting text and lab values from your uploaded report...
        </div>
      ) : (
        <>
          {/* Summary Metric Strip */}
          <div className="stats-grid" aria-label="Test status overview">
            <div className="stat-card card">
              <span className="stat-label">
                {activeReport.isSample ? 'Total Sample Tests' : 'Total Extracted Tests'}
              </span>
              <strong className="stat-value">{totalCount}</strong>
            </div>
            <div className="stat-card card stat-normal">
              <span className="stat-label">
                <CheckCircle2 size={15} aria-hidden="true" /> Within Range
              </span>
              <strong className="stat-value">{normalCount}</strong>
            </div>
            <div className="stat-card card stat-high">
              <span className="stat-label">
                <AlertTriangle size={15} aria-hidden="true" /> High
              </span>
              <strong className="stat-value">{highCount}</strong>
            </div>
            <div className="stat-card card stat-low">
              <span className="stat-label">
                <AlertTriangle size={15} aria-hidden="true" /> Low
              </span>
              <strong className="stat-value">{lowCount}</strong>
            </div>
            {uncertainCount > 0 && (
              <div className="stat-card card stat-uncertain">
                <span className="stat-label">
                  <HelpCircle size={15} aria-hidden="true" /> Needs Confirmation
                </span>
                <strong className="stat-value">{uncertainCount}</strong>
              </div>
            )}
          </div>

          {/* Filter Bar */}
          <div className="filter-bar">
            <span className="filter-title">Filter by Status:</span>
            <div className="filter-pills" role="group" aria-label="Filter tests by status">
              {BASE_FILTER_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`filter-pill ${statusFilter === option ? 'active' : ''}`}
                  onClick={() => setStatusFilter(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Test Cards */}
          <div className="analysis-list">
            {tests.length === 0 ? (
              <div className="card empty-filter-card">
                <p>
                  {extractionError ||
                    'No laboratory tests were extracted from this uploaded report. Try uploading a clearer PDF/image or click "View Extracted Text" above to inspect the raw OCR output.'}
                </p>
              </div>
            ) : filteredTests.length === 0 ? (
              <div className="card empty-filter-card">
                No tests match the "{statusFilter}" filter in this report.
              </div>
            ) : (
              filteredTests.map((test) => (
                <article
                  key={test.id}
                  className={`card analysis-card ${
                    test.status !== 'Within Range' ? 'flagged-card' : ''
                  }`}
                >
                  <div className="analysis-card-top">
                    <div>
                      <span className="test-category">
                        <Activity size={13} aria-hidden="true" />
                        {test.category}
                      </span>
                      <h2 className="test-name">{test.name}</h2>
                    </div>
                    <StatusBadge status={test.status} />
                  </div>

                  <div className="test-metrics-row">
                    <div className="metric-box">
                      <span className="metric-label">
                        {activeReport.isSample
                          ? 'Measured Value (Sample)'
                          : 'Extracted Value'}
                      </span>
                      <strong className="metric-value">
                        {test.value || '—'}{' '}
                        <span className="metric-unit">{test.unit}</span>
                      </strong>
                    </div>
                    <div className="metric-box">
                      <span className="metric-label">Report Reference Range</span>
                      <strong className="metric-range">{test.referenceRange}</strong>
                    </div>
                  </div>

                  {test.isUncertain || test.status === 'Needs Confirmation' ? (
                    <div className="uncertain-box" role="region" aria-label="Uncertain reading notice">
                      <div className="uncertain-heading">
                        <HelpCircle size={16} aria-hidden="true" />
                        <span>
                          Uncertain Reading — Explanation Withheld Pending Manual
                          Confirmation
                        </span>
                      </div>
                      <ul className="uncertain-reasons">
                        {(test.uncertaintyReasons || []).map((reason, idx) => (
                          <li key={idx}>{reason}</li>
                        ))}
                      </ul>
                      {test.rawLine && (
                        <p className="raw-line-snippet">
                          OCR / Extracted line: <code>{test.rawLine}</code>
                        </p>
                      )}
                      {!activeReport.isSample && (
                        <ConfirmReadingForm
                          test={test}
                          onConfirm={confirmUncertainTest}
                        />
                      )}
                    </div>
                  ) : (
                    <div className="plain-explanation-box">
                      <div className="explanation-heading">
                        <Stethoscope size={16} aria-hidden="true" />
                        <span>What This Test Means in Simple English</span>
                      </div>
                      <p>{test.simpleEnglish}</p>
                    </div>
                  )}
                </article>
              ))
            )}
          </div>
        </>
      )}

      <div className="page-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate('/upload')}
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Back to Upload
        </button>
        <button
          type="button"
          className="btn btn-primary btn-lg"
          onClick={() => navigate('/translation')}
        >
          Translate Explanations
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
