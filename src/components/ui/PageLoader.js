import React from 'react';
import { Shield } from 'lucide-react';

function PageLoader({ isLoading }) {
  if (!isLoading) return null;

  return (
    <div className="page-loader">
      <div className="loader-logo-wrapper">
        <div className="loader-ring" />
        <div className="loader-ring" />
        <div className="loader-ring" />
        <div
          className="loader-logo-icon"
          style={{ animation: 'breathe 2s ease-in-out infinite' }}
        >
          <Shield size={26} color="white" />
        </div>
      </div>

      <div style={{ textAlign: 'center' }}>
        <div className="loader-title">Nova Bank</div>
        <div className="loader-subtitle">Secure Banking Platform</div>
      </div>

      <div className="loader-bar-wrapper">
        <div className="loader-bar" />
      </div>

      <style>{`
        @keyframes breathe {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.06); }
        }
      `}</style>
    </div>
  );
}

export default PageLoader;