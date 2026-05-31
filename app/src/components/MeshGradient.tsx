import React from 'react';

const MeshGradient: React.FC = () => {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
      style={{ opacity: 0.12 }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 50% 20%, #0D1F14 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 80% 80%, #111827 0%, transparent 50%),
            radial-gradient(ellipse 50% 60% at 20% 60%, #0A0F1C 0%, transparent 50%)
          `,
          animation: 'meshMove 20s linear infinite',
        }}
      />
      <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
        <filter id="mesh">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.005"
            numOctaves="3"
            result="noise"
          >
            <animate
              attributeName="baseFrequency"
              dur="20s"
              values="0.005;0.008;0.005"
              repeatCount="indefinite"
            />
          </feTurbulence>
          <feColorMatrix
            in="noise"
            type="matrix"
            values="0 0 0 0 0.04
                    0 0 0 0 0.06
                    0 0 0 0 0.11
                    0 0 0 0.15 0"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#mesh)" />
      </svg>
    </div>
  );
};

export default MeshGradient;
