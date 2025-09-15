import React from 'react';
import { User, ChevronRight } from 'lucide-react';
import StepHeader from '../shared/StepHeader';
import PasswordInput from '../shared/PasswordInput';
import InfoBox from '../shared/InfoBox';
import { AWSFormData } from '../../types/FormData';

interface CreateAccountStepProps {
  formData: AWSFormData;
  updateFormData: (field: keyof AWSFormData, value: string) => void;
  showPasswords: {[key: string]: boolean};
  togglePasswordVisibility: (field: string) => void;
  onNext: () => void;
  isLoading: boolean;
}

const CreateAccountStep: React.FC<CreateAccountStepProps> = ({
  formData,
  updateFormData,
  showPasswords,
  togglePasswordVisibility,
  onNext,
  isLoading
}) => {
  const isValid = formData.email && formData.password && formData.fullName && 
                  formData.password === formData.confirmPassword;

  return (
    <div className="step-1">
      <StepHeader
        icon={<User />}
        title="Create AWS Account"
        subtitle="Let's start by creating your AWS root account"
        stepNumber={1}
      />

      <div className="form-group">
        <label className="form-label">Email Address *</label>
        <input
          type="email"
          className="form-input"
          value={formData.email}
          onChange={(e) => updateFormData('email', e.target.value)}
          placeholder="Enter your email address"
        />
      </div>

      <PasswordInput
        label="Root Password"
        value={formData.password}
        onChange={(value) => updateFormData('password', value)}
        placeholder="Create a strong password"
        showPassword={showPasswords.password || false}
        onToggleVisibility={() => togglePasswordVisibility('password')}
        required
      />

      <PasswordInput
        label="Confirm Password"
        value={formData.confirmPassword}
        onChange={(value) => updateFormData('confirmPassword', value)}
        placeholder="Confirm your password"
        showPassword={showPasswords.confirmPassword || false}
        onToggleVisibility={() => togglePasswordVisibility('confirmPassword')}
        required
      />

      <div className="form-group">
        <label className="form-label">Company Name</label>
        <input
          type="text"
          className="form-input"
          value={formData.companyName}
          onChange={(e) => updateFormData('companyName', e.target.value)}
          placeholder="Your company or organization name"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Full Name *</label>
        <input
          type="text"
          className="form-input"
          value={formData.fullName}
          onChange={(e) => updateFormData('fullName', e.target.value)}
          placeholder="Your full name"
        />
      </div>

      <InfoBox title="Account Security">
        <p>Your root account will have full access to all AWS services. We'll set up MFA (Multi-Factor Authentication) in the next step to secure this account.</p>
      </InfoBox>

      <button 
        className="btn-primary" 
        onClick={onNext} 
        disabled={!isValid || isLoading}
      >
        {isLoading ? 'Creating Account...' : 'Create Account'}
        <ChevronRight size={20} />
      </button>
    </div>
  );
};

export default CreateAccountStep;