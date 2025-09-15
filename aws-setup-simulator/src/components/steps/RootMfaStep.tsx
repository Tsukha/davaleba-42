import React from 'react';
import { Shield, ChevronRight } from 'lucide-react';
import StepHeader from '../shared/StepHeader';
import MessageBox from '../shared/MessageBox';
import InfoBox from '../shared/InfoBox';
import QRCode from '../shared/QRCode';
import MfaCodeInput from '../shared/MfaCodeInput';
import { AWSFormData } from '../../types/FormData';

interface RootMfaStepProps {
  formData: AWSFormData;
  updateFormData: (field: keyof AWSFormData, value: string) => void;
  onNext: () => void;
  isLoading: boolean;
}

const RootMfaStep: React.FC<RootMfaStepProps> = ({
  formData,
  updateFormData,
  onNext,
  isLoading
}) => {
  return (
    <div className="step-2">
      <StepHeader
        icon={<Shield />}
        title="Enable Root Account MFA"
        subtitle="Secure your root account with Multi-Factor Authentication"
        stepNumber={2}
      />

      <MessageBox type="success">
        AWS Account created successfully!
      </MessageBox>

      <InfoBox title="Setting up MFA for Root Account">
        <p>We recommend using an authenticator app like Google Authenticator, Microsoft Authenticator, or Authy for the most secure MFA setup.</p>
      </InfoBox>

      <QRCode secretKey="JBSWY3DPEHPK3PXP" />

      <MfaCodeInput
        value={formData.rootMfaCode}
        onChange={(value) => updateFormData('rootMfaCode', value)}
        label="Enter the 6-digit code from your authenticator app"
      />

      <button 
        className="btn-primary" 
        onClick={onNext} 
        disabled={formData.rootMfaCode.length !== 6 || isLoading}
      >
        {isLoading ? 'Enabling MFA...' : 'Enable MFA'}
        <ChevronRight size={20} />
      </button>
    </div>
  );
};

export default RootMfaStep;