import React from 'react';
import { Check, AlertTriangle } from 'lucide-react';

interface MessageBoxProps {
  type: 'success' | 'warning';
  children: React.ReactNode;
}

const MessageBox: React.FC<MessageBoxProps> = ({ type, children }) => {
  const className = type === 'success' ? 'success-message' : 'warning-message';
  const Icon = type === 'success' ? Check : AlertTriangle;

  return (
    <div className={className}>
      <Icon size={20} />
      {children}
    </div>
  );
};

export default MessageBox;