import React from 'react';
import { User, ChevronRight } from 'lucide-react';
import StepHeader from '../shared/StepHeader';
import MessageBox from '../shared/MessageBox';
import InfoBox from '../shared/InfoBox';
import PasswordInput from '../shared/PasswordInput';
import { AWSFormData } from '../../types/FormData';

interface CreateIamUserStepProps {
  formData: AWSFormData;
  updateFormData: (field: keyof AWSFormData, value: string) => void;
  showPasswords: {[key: string]: boolean};
  togglePasswordVisibility: (field: string) => void;
  onNext: () => void;
  isLoading: boolean;
}

const CreateIamUserStep: React.FC<CreateIamUserStepProps> = ({
  formData,
  updateFormData,
  showPasswords,
  togglePasswordVisibility,
  onNext,
  isLoading
}) => {
  const isValid = formData.iamUserName && formData.iamPassword && 
                  formData.iamPassword === formData.iamConfirmPassword;

  return (
    <div className="step-3">
      <StepHeader
        icon={<User />}
        title="Create IAM User"
        subtitle="Create an IAM user for daily AWS operations"
        stepNumber={3}
      />

      <MessageBox type="success">
        Root account MFA enabled successfully!
      </MessageBox>

      <InfoBox title="Why create an IAM user?">
        <p>It's a best practice to use IAM users for daily operations and keep your root account secured. The IAM user will be granted AdministratorAccess permissions.</p>
      </InfoBox>

      <div className="form-group">
        <label className="form-label">IAM User Name *</label>
        <input
          type="text"
          className="form-input"
          value={formData.iamUserName}
          onChange={(e) => updateFormData('iamUserName', e.target.value)}
          placeholder="Enter IAM username (e.g., admin-user)"
        />
      </div>

      <PasswordInput
        label="Password"
        value={formData.iamPassword}
        onChange={(value) => updateFormData('iamPassword', value)}
        placeholder="Create password for IAM user"
        showPassword={showPasswords.iamPassword || false}
        onToggleVisibility={() => togglePasswordVisibility('iamPassword')}
        required
      />

      <PasswordInput
        label="Confirm Password"
        value={formData.iamConfirmPassword}
        onChange={(value) => updateFormData('iamConfirmPassword', value)}
        placeholder="Confirm IAM user password"
        showPassword={showPasswords.iamConfirmPassword || false}
        onToggleVisibility={() => togglePasswordVisibility('iamConfirmPassword')}
        required
      />

      <MessageBox type="warning">
        This user will be granted AdministratorAccess permissions, giving full access to all AWS services.
      </MessageBox>

      <button 
        className="btn-primary" 
        onClick={onNext} 
        disabled={!isValid || isLoading}
      >
        {isLoading ? 'Creating IAM User...' : 'Create IAM User'}
        <ChevronRight size={20} />
      </button>
    </div>
  );
};

export default CreateIamUserStep;