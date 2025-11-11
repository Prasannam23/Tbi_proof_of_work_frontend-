const toastStyles = {
    error: {
      style: {
        background: '#ff4d4f',
        color: 'white',
        padding: '16px',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
      },
      iconTheme: {
        primary: 'white',
        secondary: '#ff4d4f',
      },
    },
    warning: {
        style: {
            background: '#FFE2E2',  // Light red background
            color: '#CF1322',       // Dark red text
            padding: '16px',
            borderRadius: '8px',
            border: '1px solid #FF4D4F',
            boxShadow: '0 4px 12px rgba(255, 77, 79, 0.15)',
            fontWeight: '500',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          },
          iconTheme: {
            primary: '#FF4D4F',
            secondary: '#FFE2E2'
          },
        
    }
  };
  export {toastStyles}