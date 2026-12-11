import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Upload,
  FileSearch,
  Languages,
  ClipboardCheck,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import './HomePage.css';

const HOW_IT_WORKS = [
  {
    step: '01',
    icon: Upload,
    title: 'Upload Your Report',
    description:
      'Select a PDF, JPG, or PNG medical report from your device and choose your preferred regional language.',
  },
  {
    step: '02',
    icon: FileSearch,
    title: 'Clear Value Breakdown',
    description:
      'View test names, exact laboratory numbers, reference ranges, and Within Range, High, or Low status.',
  },
  {
    step: '03',
    icon: Languages,
    title: 'Multilingual Translation',
    description:
      'Read simple English explanations side-by-side with Kannada, Hindi, Tamil, Telugu, or Spanish translations.',
  },
  {
    step: '04',
    icon: ClipboardCheck,
    title: 'Simple Summary & Download',
    description:
      'Get an easy-to-read summary highlighting out-of-range values and download your translated report.',
  },
];

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="hero-pill">
              <Sparkles size={15} aria-hidden="true" />
              Patient-Friendly Healthcare Communication
            </span>
            <h1 className="hero-title">
              AI Medical Report Translator and Interpreter
            </h1>
            <p className="hero-description">
              Medical lab reports are often filled with unfamiliar abbreviations and
              confusing numbers. This platform helps ordinary people understand what
              each test measures in plain language—and read those explanations in
              Kannada, Hindi, and other languages—without altering any medical values
              or inventing diagnoses.
            </p>

            <div className="hero-cta-group">
              <Link to="/upload" className="btn btn-primary btn-lg">
                Get Started
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link to="/analysis" className="btn btn-secondary btn-lg">
                Explore Sample Report
              </Link>
            </div>

            <div className="hero-trust-row">
              <span>
                <ShieldCheck size={17} aria-hidden="true" />
                No fake medical diagnoses
              </span>
              <span>
                <CheckCircle2 size={17} aria-hidden="true" />
                Exact test values preserved
              </span>
              <span>
                <Languages size={17} aria-hidden="true" />
                Kannada, Hindi &amp; more
              </span>
            </div>
          </div>

          <div className="hero-preview-card card" aria-label="Sample preview card">
            <div className="preview-header">
              <div>
                <span className="sample-tag">SAMPLE DATA PREVIEW</span>
                <h3>Routine Blood Panel</h3>
              </div>
              <span className="preview-lang-chip">EN → ಕನ್ನಡ / हिन्दी</span>
            </div>

            <div className="preview-test-list">
              <div className="preview-test-item">
                <div>
                  <strong>White Blood Cell (WBC)</strong>
                  <span>6,800 cells/µL · Ref: 4,000 - 11,000</span>
                </div>
                <StatusBadge status="Within Range" />
              </div>

              <div className="preview-test-item">
                <div>
                  <strong>Fasting Blood Glucose</strong>
                  <span>134 mg/dL · Ref: 70 - 99</span>
                </div>
                <StatusBadge status="High" />
              </div>

              <div className="preview-test-item">
                <div>
                  <strong>Hemoglobin (Hb)</strong>
                  <span>11.4 g/dL · Ref: 12.0 - 15.5</span>
                </div>
                <StatusBadge status="Low" />
              </div>
            </div>

            <div className="preview-plain-note">
              <AlertCircle size={16} aria-hidden="true" />
              <p>
                <strong>Simple English:</strong> Fasting blood glucose measures blood
                sugar after 8+ hours without food. Discuss out-of-range values with a
                doctor.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="how-it-works-section">
        <div className="container">
          <div className="section-heading">
            <span className="page-eyebrow">Simple 4-Step Workflow</span>
            <h2>How This Website Works</h2>
            <p>
              Designed for patients, caregivers, and families who want clear, calm,
              and understandable health report explanations.
            </p>
          </div>

          <div className="steps-grid">
            {HOW_IT_WORKS.map(({ step, icon: Icon, title, description }) => (
              <article key={step} className="step-card card card-hover">
                <div className="step-card-top">
                  <span className="step-icon-box" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <span className="step-number">Step {step}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="safety-section">
        <div className="container">
          <div className="safety-box card">
            <div className="safety-content">
              <h2>Transparent &amp; Responsible Health Information</h2>
              <p>
                This frontend prototype currently uses clearly labeled{' '}
                <strong>Sample Medical Report Data</strong> to demonstrate report
                interpretation, status indicators, and regional-language translation.
                It never alters laboratory numbers and never replaces consultation with
                a licensed physician.
              </p>
            </div>
            <Link to="/upload" className="btn btn-primary">
              Upload a Report
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
