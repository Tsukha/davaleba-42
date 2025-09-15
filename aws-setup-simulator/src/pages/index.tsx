'use client';

import React, { useState } from 'react';
import CreateAccountStep from '../components/steps/CreateAccountStep';
import RootMfaStep from '../components/steps/RootMfaStep';
import CreateIamUserStep from '../components/steps/CreateIamUserStep';
import IamMfaStep from '../components/steps/IamMfaStep';
import CompletionStep from '../components/steps/CompletionStep';
import { AWSFormData } from '../types/FormData';
import '../app/styles/globals.css';

const AWSSetupSimulator = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<AWSFormData>({
    email: '',
    password: '',
    confirmPassword: '',
    companyName: '',
    fullName: '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
    phoneNumber: '',
    rootMfaCode: '',
    iamUserName: '',
    iamPassword: '',
    iamConfirmPassword: '',
    iamMfaCode: ''
  });
  const [showPasswords, setShowPasswords] = useState<{[key: string]: boolean}>({});
  const [isLoading, setIsLoading] = useState(false);

  const updateFormData = (field: keyof AWSFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const togglePasswordVisibility = (field: string) => {
    setShowPasswords(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const handleNext = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API call
    setCurrentStep(prev => prev + 1);
    setIsLoading(false);
  };

  const stepTitles = ['Create Account', 'Root MFA', 'IAM User', 'IAM MFA', 'Complete'];

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <CreateAccountStep
            formData={formData}
            updateFormData={updateFormData}
            showPasswords={showPasswords}
            togglePasswordVisibility={togglePasswordVisibility}
            onNext={handleNext}
            isLoading={isLoading}
          />
        );
      case 2:
        return (
          <RootMfaStep
            formData={formData}
            updateFormData={updateFormData}
            onNext={handleNext}
            isLoading={isLoading}
          />
        );
      case 3:
        return (
          <CreateIamUserStep
            formData={formData}
            updateFormData={updateFormData}
            showPasswords={showPasswords}
            togglePasswordVisibility={togglePasswordVisibility}
            onNext={handleNext}
            isLoading={isLoading}
          />
        );
      case 4:
        return (
          <IamMfaStep
            formData={formData}
            updateFormData={updateFormData}
            onNext={handleNext}
            isLoading={isLoading}
          />
        );
      case 5:
        return <CompletionStep formData={formData} />;
      default:
        return null;
    }
  };

  return (
    <div className="aws-container">
      <div className="aws-card">
        <div className="aws-header">
          <div className="aws-logo">AWS</div>
          <div>
            <h1 style={{ margin: 0, fontSize: '20px' }}>AWS Account Setup</h1>
            <p style={{ margin: 0, opacity: 0.8 }}>Step {currentStep} of 5: {stepTitles[currentStep - 1]}</p>
          </div>
        </div>
        
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${(currentStep / 5) * 100}%` }}
          ></div>
        </div>

        <div className="step-content">
          {renderCurrentStep()}
        </div>
      </div>
    </div>
  );
};

export default AWSSetupSimulator;