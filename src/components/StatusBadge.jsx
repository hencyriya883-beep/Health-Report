import React from 'react';
import {
  CheckCircle2,
  ArrowUpCircle,
  ArrowDownCircle,
  HelpCircle,
} from 'lucide-react';
import './StatusBadge.css';

export default function StatusBadge({ status }) {
  if (status === 'High') {
    return (
      <span className="status-badge status-high">
        <ArrowUpCircle size={15} aria-hidden="true" />
        High
      </span>
    );
  }

  if (status === 'Low') {
    return (
      <span className="status-badge status-low">
        <ArrowDownCircle size={15} aria-hidden="true" />
        Low
      </span>
    );
  }

  if (status === 'Needs Confirmation') {
    return (
      <span className="status-badge status-uncertain">
        <HelpCircle size={15} aria-hidden="true" />
        Needs Confirmation
      </span>
    );
  }

  return (
    <span className="status-badge status-normal">
      <CheckCircle2 size={15} aria-hidden="true" />
      Within Range
    </span>
  );
}
