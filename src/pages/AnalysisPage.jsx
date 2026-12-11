import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Stethoscope,
  Activity,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { useReport } from '../context/ReportContext';
import WorkflowStepper from '../components/WorkflowStepper';
import SampleBanner from '../components/SampleBanner';
import StatusBadge from '../components/StatusBadge';
import './AnalysisPage.css';

const FILTER_OPTIONS = ['All', 'Within Range', 'High', 'Low'];

export default function AnalysisPage() {
  const navigate = useNavigate();
  const { activeReport } = useReport();
  const [statusFilter, setStatusFilter] = useState('All');

  const tests = activeReport.tests;
  const totalCount = tests.length;
  const normalCount = tests.filter((t) => t.status === 'Within Range').length;
  const highCount = tests.filter((t) => t.status === 'High').length;
  const lowCount = tests.filter((t) => t.status === 'Low').length;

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
          Each test below shows its exact value, standard reference range, status, and a
          clear explanation in simple English. No medical values are modified and no
          diagnoses are made.
        </p>
      </div>

      <SampleBanner allowSwitch />

      {/* Summary Metric Strip */}
      <div className="stats-grid" aria-label="Test status overview">
        <div className="stat-card card">
          <span className="stat-label">Total Sample Tests</span>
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
      </div>

      {/* Filter Bar */}
      <div className="filter-bar">
        <span className="filter-title">Filter by Status:</span>
        <div className="filter-pills" role="group" aria-label="Filter tests by status">
          {FILTER_OPTIONS.map((option) => (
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
        {filteredTests.length === 0 ? (
          <div className="card empty-filter-card">
            No tests match the "{statusFilter}" filter in this sample report.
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
                  <span className="metric-label">Measured Value (Sample)</span>
                  <strong className="metric-value">
                    {test.value} <span className="metric-unit">{test.unit}</span>
                  </strong>
                </div>
                <div className="metric-box">
                  <span className="metric-label">Reference Range</span>
                  <strong className="metric-range">{test.referenceRange}</strong>
                </div>
              </div>

              <div className="plain-explanation-box">
                <div className="explanation-heading">
                  <Stethoscope size={16} aria-hidden="true" />
                  <span>What This Test Means in Simple English</span>
                </div>
                <p>{test.simpleEnglish}</p>
              </div>
            </article>
          ))
        )}
      </div>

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
