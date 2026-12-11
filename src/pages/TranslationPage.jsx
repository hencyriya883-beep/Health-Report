import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Languages,
  Copy,
  Check,
  Globe2,
} from 'lucide-react';
import { useReport } from '../context/ReportContext';
import { UI_TRANSLATIONS } from '../data/sampleReports';
import { getLocalizedStatusLabel } from '../utils/translator';
import WorkflowStepper from '../components/WorkflowStepper';
import SampleBanner from '../components/SampleBanner';
import StatusBadge from '../components/StatusBadge';
import './TranslationPage.css';

export default function TranslationPage() {
  const navigate = useNavigate();
  const {
    activeReport,
    selectedLanguage,
    setSelectedLanguage,
    activeLanguageObj,
    supportedLanguages,
  } = useReport();

  const [copiedId, setCopiedId] = useState(null);

  const localeMeta = UI_TRANSLATIONS[selectedLanguage] || UI_TRANSLATIONS.kn;

  const handleCopy = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <div className="container translation-page">
      <WorkflowStepper />

      <div className="page-header">
        <span className="page-eyebrow">Step 3 · Multilingual Interpretation</span>
        <h1 className="page-title">Report Translation</h1>
        <p className="page-subtitle">
          Compare the original simple English explanation side-by-side with its
          translation in Kannada, Hindi, or another supported language. Laboratory values
          remain strictly unchanged.
        </p>
      </div>

      <SampleBanner allowSwitch />

      {/* Language Selector Bar */}
      <section className="card language-bar-card">
        <div className="language-bar-header">
          <div className="language-bar-title">
            <Globe2 size={19} aria-hidden="true" />
            <span>Choose Translation Language:</span>
          </div>
          <span className="active-lang-badge">
            Active: {activeLanguageObj.name} ({activeLanguageObj.nativeName})
          </span>
        </div>

        <div className="language-pills" role="tablist" aria-label="Translation language">
          {supportedLanguages.map((lang) => (
            <button
              key={lang.code}
              type="button"
              role="tab"
              aria-selected={selectedLanguage === lang.code}
              className={`lang-pill-btn ${
                selectedLanguage === lang.code ? 'active' : ''
              }`}
              onClick={() => setSelectedLanguage(lang.code)}
            >
              <span>{lang.nativeName}</span>
              <small>{lang.name}</small>
            </button>
          ))}
        </div>
      </section>

      {/* Overall Summary Side-by-Side */}
      <section className="card translation-overview-card">
        <div className="overview-header">
          <div>
            <span className="sample-tag-inline">
              {activeReport.isSample ? 'SAMPLE DATA' : 'EXTRACTED REPORT'}
            </span>
            <h2>Overall Report Overview</h2>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() =>
              handleCopy(
                'overview',
                activeReport.summaryOverview[selectedLanguage] ||
                  activeReport.summaryOverview.en
              )
            }
          >
            {copiedId === 'overview' ? (
              <>
                <Check size={15} aria-hidden="true" /> Copied
              </>
            ) : (
              <>
                <Copy size={15} aria-hidden="true" /> Copy Translation
              </>
            )}
          </button>
        </div>

        <div className="bilingual-grid">
          <div className="lang-panel original-panel">
            <span className="panel-badge">Original (Simple English)</span>
            <p>{activeReport.summaryOverview.en}</p>
          </div>
          <div className="lang-panel translated-panel">
            <span className="panel-badge translated-badge">
              <Languages size={13} aria-hidden="true" />
              {activeLanguageObj.name} ({activeLanguageObj.nativeName})
            </span>
            <p>{activeReport.summaryOverview[selectedLanguage]}</p>
          </div>
        </div>
      </section>

      {/* Individual Test Translations */}
      <div className="translation-cards-list">
        {activeReport.tests.length === 0 ? (
          <div className="card">
            No extracted test items available to translate. Upload a report or switch to
            Sample Demo Mode.
          </div>
        ) : (
          activeReport.tests.map((test) => {
            const translatedText =
              test.translations[selectedLanguage] || test.simpleEnglish;
            const localizedStatus = getLocalizedStatusLabel(
              test.status,
              selectedLanguage
            );

            return (
              <article key={test.id} className="card translation-item-card">
                <div className="translation-item-top">
                  <div className="translation-test-meta">
                    <h3>{test.name}</h3>
                    <p className="translation-values">
                      Value:{' '}
                      <strong>
                        {test.value || '—'} {test.unit}
                      </strong>{' '}
                      · Reference Range: <strong>{test.referenceRange}</strong>
                    </p>
                  </div>
                  <div className="translation-item-actions">
                    <StatusBadge status={test.status} />
                    <button
                      type="button"
                      className="copy-icon-btn"
                      onClick={() => handleCopy(test.id, translatedText)}
                      aria-label={`Copy ${activeLanguageObj.name} translation for ${test.name}`}
                      title="Copy translated explanation"
                    >
                      {copiedId === test.id ? (
                        <Check size={16} aria-hidden="true" />
                      ) : (
                        <Copy size={16} aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="localized-status-line">
                  <span>Status in {activeLanguageObj.name}:</span>
                  <strong>{localizedStatus}</strong>
                </div>

                <div className="bilingual-grid">
                  <div className="lang-panel original-panel">
                    <span className="panel-badge">Original (English)</span>
                    <p>{test.simpleEnglish}</p>
                  </div>
                  <div className="lang-panel translated-panel">
                    <span className="panel-badge translated-badge">
                      <Languages size={13} aria-hidden="true" />
                      Translated ({activeLanguageObj.nativeName})
                    </span>
                    <p>{translatedText}</p>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>

      <p className="localized-disclaimer-note">{localeMeta.disclaimer}</p>

      <div className="page-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate('/analysis')}
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Back to Analysis
        </button>
        <button
          type="button"
          className="btn btn-primary btn-lg"
          onClick={() => navigate('/summary')}
        >
          View Final Summary
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
