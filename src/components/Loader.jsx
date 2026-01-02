function Loader({ size = 'medium', text = 'Loading...' }) {
  const containerStyles = {
    small: { padding: '1rem' },
    medium: { padding: '3rem' },
    large: { padding: '5rem', minHeight: '60vh' }
  }

  const spinnerSizes = {
    small: { width: '40px', height: '40px' },
    medium: { width: '80px', height: '80px' },
    large: { width: '120px', height: '120px' }
  }

  const textSizes = {
    small: { fontSize: '0.875rem' },
    medium: { fontSize: '1.125rem' },
    large: { fontSize: '1.5rem' }
  }

  const styles = {
    loaderContainer: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '1rem',
      ...containerStyles[size]
    },
    loaderSpinner: {
      position: 'relative',
      ...spinnerSizes[size]
    },
    spinnerRing: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      border: '4px solid transparent',
      borderTopColor: '#e50914',
      borderRadius: '50%',
      animation: 'spin 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite'
    },
    loaderText: {
      color: '#ffffff',
      fontWeight: 500,
      margin: 0,
      textAlign: 'center',
      ...textSizes[size]
    }
  }

  // Keyframes need to be injected as a style tag
  const keyframesStyle = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
  `

  return (
    <>
      <style>{keyframesStyle}</style>
      <div style={styles.loaderContainer}>
        <div style={styles.loaderSpinner}>
          <div style={{...styles.spinnerRing, animationDelay: '-0.45s'}}></div>
          <div style={{...styles.spinnerRing, animationDelay: '-0.3s'}}></div>
          <div style={{...styles.spinnerRing, animationDelay: '-0.15s'}}></div>
          <div style={styles.spinnerRing}></div>
        </div>
        {text && <p style={{...styles.loaderText, animation: 'pulse 1.5s ease-in-out infinite'}}>{text}</p>}
      </div>
    </>
  )
}

export default Loader