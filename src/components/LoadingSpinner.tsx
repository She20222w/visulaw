import React from 'react';

const LoadingSpinner: React.FC = () => (
  <div className="w-full h-screen flex items-center justify-center bg-vidro backdrop-blur-md">
    <svg
      className="animate-spin h-14 w-14 text-azulado drop-shadow-lg"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-20"
        cx="12"
        cy="12"
        r="10"
        stroke="#4f5d75"
        strokeWidth="4"
      />
      <path
        className="opacity-80"
        fill="#23272f"
        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
      />
    </svg>
  </div>
);

export default LoadingSpinner;
