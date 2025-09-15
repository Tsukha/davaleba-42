import React from 'react';

interface MfaCodeInputProps {
  value: string;
  onChange: (value: string) => void;
  label: string;
}

const MfaCodeInput: React.FC<MfaCodeInputProps> = ({ value, onChange, label }) => {
  return (
    <div className="form-group">
      <label className="form-label">{label}</label>
      <div className="code-inputs">
        {[...Array(6)].map((_, i) => (
          <input
            key={i}
            type="text"
            maxLength={1}
            className="mfa-code-input"
            value={value[i] || ''}
            onChange={(e) => {
              const newValue = value.substring(0, i) + e.target.value + value.substring(i + 1);
              onChange(newValue);
              if (e.target.value && e.target.nextElementSibling) {
                (e.target.nextElementSibling as HTMLInputElement).focus();
              }
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default MfaCodeInput;