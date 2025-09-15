import React from 'react';

interface StepHeaderProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  stepNumber: number;
}

const StepHeader: React.FC<StepHeaderProps> = ({ icon, title, subtitle, stepNumber }) => {
  return (
    <div className={`step-header step-${stepNumber}`}>
      <div className="step-icon">
        {icon}
      </div>
      <div>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
    </div>
  );
};

export default StepHeader;