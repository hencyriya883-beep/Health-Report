import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Upload, FileSearch, Languages, ClipboardCheck } from 'lucide-react';
import './WorkflowStepper.css';

const STEPS = [
  { path: '/upload', label: '1. Upload & Language', icon: Upload },
  { path: '/analysis', label: '2. Report Analysis', icon: FileSearch },
  { path: '/translation', label: '3. Translation', icon: Languages },
  { path: '/summary', label: '4. Summary & Download', icon: ClipboardCheck },
];

export default function WorkflowStepper() {
  const { pathname } = useLocation();
  const activeIndex = STEPS.findIndex((step) => step.path === pathname);

  return (
    <nav className="workflow-stepper" aria-label="Report workflow steps">
      {STEPS.map((step, idx) => {
        const Icon = step.icon;
        const isActive = idx === activeIndex;
        const isCompleted = activeIndex > idx;
        return (
          <Link
            key={step.path}
            to={step.path}
            className={`stepper-item ${isActive ? 'active' : ''} ${
              isCompleted ? 'completed' : ''
            }`}
          >
            <span className="stepper-icon" aria-hidden="true">
              <Icon size={16} />
            </span>
            <span className="stepper-label">{step.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
