import React from 'react';
import { ShieldAlert, HeartPulse } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <HeartPulse size={18} aria-hidden="true" />
          <span>AI Medical Report Translator and Interpreter</span>
        </div>
        <p className="footer-disclaimer">
          <ShieldAlert size={15} aria-hidden="true" />
          <span>
            Educational College Project Frontend — Sample data is clearly labeled. Does
            not provide medical diagnoses or replace professional medical advice.
          </span>
        </p>
      </div>
    </footer>
  );
}
