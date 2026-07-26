import React, { useEffect, useState } from 'react';

const Loading = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Hide the loader after standard loading duration (e.g. 500ms) or let parent manage it
    const timer = setTimeout(() => {
      setVisible(false);
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div 
      id="preloader-container"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: '#ffffff',
        zIndex: 999999,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        transition: 'opacity 0.5s ease-in-out',
      }}
    >
      <div 
        style={{
          width: '50px',
          height: '50px',
          border: '3px solid rgba(23, 92, 221, 0.1)',
          borderTop: '3px solid var(--accent-color, #175cdd)',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          marginBottom: '15px'
        }}
      />
      <h2 
        style={{
          fontFamily: 'var(--heading-font, "Montserrat", sans-serif)',
          fontSize: '18px',
          color: 'var(--heading-color, #112344)',
          fontWeight: '500',
          letterSpacing: '2px',
          textTransform: 'uppercase',
          margin: 0
        }}
      >
        Mahamora
      </h2>
      <span 
        style={{
          fontSize: '11px',
          color: '#888',
          letterSpacing: '1px',
          marginTop: '5px'
        }}
      >
        Aesthetic Clinic
      </span>

      {/* Inline styles for spinner rotation */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Loading;
