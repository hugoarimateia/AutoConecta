import React from 'react';
import { CheckIcon } from '../Icons';

export function Stepper({
  steps,
  currentStep,
}: {
  steps: string[];
  currentStep: number;
}) {
  return (
    <ol className="ac-stepper" aria-label="Etapas">
      {steps.map((label, idx) => {
        const done = idx < currentStep;
        const active = idx === currentStep;
        return (
          <li
            key={label}
            className={`ac-step ${done ? 'done' : active ? 'active' : ''}`}
            aria-current={active ? 'step' : undefined}
          >
            <span className="ac-step-num" aria-hidden="true">
              {done ? <CheckIcon /> : idx + 1}
            </span>
            <span>{label}</span>
          </li>
        );
      })}
    </ol>
  );
}
