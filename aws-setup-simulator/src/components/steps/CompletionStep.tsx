import React from 'react';
import { Check } from 'lucide-react';
import StepHeader from '../shared/StepHeader';
import InfoBox from '../shared/InfoBox';
import { AWSFormData } from '../../types/FormData';

interface CompletionStepProps {
  formData: AWSFormData;
}

const CompletionStep: React.FC<CompletionStepProps> = ({ formData }) => {
  return (
    <div className="step-5">
      <StepHeader
        icon={<Check />}
        title="Setup Complete!"
        subtitle="Your AWS account is now fully configured and secured"
        stepNumber={5}
      />

      <div className="final-summary">
        <h2>🎉 Congratulations!</h2>
        <p>Your AWS account setup is complete with all security measures in place.</p>
        
        <div className="completion-list">
          <div className="completion-item">
            <Check size={20} color="#2c5530" />
            AWS Root Account created
          </div>
          <div className="completion-item">
            <Check size={20} color="#2c5530" />
            Root Account MFA enabled
          </div>
          <div className="completion-item">
            <Check size={20} color="#2c5530" />
            IAM User '{formData.iamUserName}' created
          </div>
          <div className="completion-item">
            <Check size={20} color="#2c5530" />
            AdministratorAccess permissions granted
          </div>
          <div className="completion-item">
            <Check size={20} color="#2c5530" />
            IAM User MFA enabled
          </div>
        </div>
      </div>

      <InfoBox title="Next Steps">
        <p>Your AWS account is ready for use! Remember to:</p>
        <ul style={{ marginTop: '10px', paddingLeft: '20px' }}>
          <li>Store your root account credentials securely</li>
          <li>Use your IAM user for daily operations</li>
          <li>Regularly review your AWS usage and billing</li>
          <li>Set up billing alerts to monitor costs</li>
        </ul>
      </InfoBox>

      <div className="step-summary">
        <h4>Account Summary</h4>
        <div className="summary-item">
          <strong>Root Email:</strong> {formData.email}
        </div>
        <div className="summary-item">
          <strong>IAM User:</strong> {formData.iamUserName}
        </div>
        <div className="summary-item">
          <strong>IAM Permissions:</strong> AdministratorAccess
        </div>
        <div className="summary-item">
          <strong>MFA Status:</strong> Enabled for both accounts
        </div>
      </div>
    </div>
  );
};

export default CompletionStep;