import React from 'react';
import { Key, ChevronRight } from 'lucide-react';
import StepHeader from '../shared/StepHeader';
import MessageBox from '../shared/MessageBox';
import InfoBox from '../shared/InfoBox';
import QRCode from '../shared/QRCode';
import MfaCodeInput from '../shared/MfaCodeInput';
import { AWSFormData } from '../../types/FormData';

interface IamMfaStepProps {
  formData: AWSFormData;
  updateFormData: (field: keyof AWSFormData, value: string) => void;
  onNext: () => void;
  isLoading: boolean;
}

const IamMfaStep: React.FC<IamMfaStepProps> = ({
  formData,
  updateFormData,
  onNext,
  isLoading
}) => {
  return (
    <div className="step-4">
      <StepHeader
        icon={<Key />}
        title="Enable IAM User MFA"
        subtitle="Secure your IAM user with Multi-Factor Authentication"
        stepNumber={4}
      />

      <MessageBox type="success">
        IAM User '{formData.iamUserName}' created successfully with AdministratorAccess!
      </MessageBox>

      <InfoBox title="Setting up MFA for IAM User">
        <p>Adding MFA to your IAM user provides an additional layer of security for your AWS operations.</p>
      </InfoBox>

      <QRCode secretKey="MFRGG33WHVZV6ZTTN5UW6ZLN" />

      <MfaCodeInput
        value={formData.iamMfaCode}
        onChange={(value) => updateFormData('iamMfaCode', value)}
        label="Enter the 6-digit code from your authenticator app"
      />

      <button 
        className="btn-primary" 
        onClick={onNext} 
        disabled={formData.iamMfaCode.length !== 6 || isLoading}
      >
        {isLoading ? 'Enabling MFA...' : 'Enable MFA'}
        <ChevronRight size={20} />
      </button>
    </div>
  );
};

export default IamMfaStep;