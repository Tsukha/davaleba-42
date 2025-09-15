import React from 'react';

interface QRCodeProps {
  secretKey: string;
}

const QRCode: React.FC<QRCodeProps> = ({ secretKey }) => {
  return (
    <div style={{ textAlign: 'center' }}>
      <h4>Scan this QR code with your authenticator app:</h4>
      <div className="qr-code">
        QR Code<br />
        <small>(Simulated)</small>
      </div>
      <p><strong>Secret Key:</strong> {secretKey}</p>
    </div>
  );
};

export default QRCode;