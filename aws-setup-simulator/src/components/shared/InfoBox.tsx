import React from 'react';

interface InfoBoxProps {
  title: string;
  children: React.ReactNode;
}

const InfoBox: React.FC<InfoBoxProps> = ({ title, children }) => {
  return (
    <div className="info-box">
      <h4>{title}</h4>
      {children}
    </div>
  );
};

export default InfoBox;