import Button from './Button'

function ErrorMessage({ 
  title = 'Oops! Something went wrong', 
  message = 'We encountered an error while loading this content.',
  onRetry 
}) {
  const keyframesStyle = `
    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
      20%, 40%, 60%, 80% { transform: translateX(10px); }
    }
  `

  const styles = {
    errorMessage: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '4rem 2rem',
      textAlign: 'center',
      minHeight: '50vh',
      gap: '1.5rem',
      animation: 'fadeIn 0.5s ease-in'
    },
    errorIcon: {
      fontSize: '5rem',
      animation: 'shake 0.5s ease-in-out'
    },
    errorTitle: {
      fontSize: '2rem',
      color: '#ffffff',
      margin: 0,
      fontWeight: 700
    },
    errorText: {
      fontSize: '1.125rem',
      color: '#999',
      margin: 0,
      maxWidth: '600px',
      lineHeight: 1.6
    }
  }

  return (
    <>
      <style>{keyframesStyle}</style>
      <div style={styles.errorMessage}>
        <div style={styles.errorIcon}>⚠️</div>
        <h2 style={styles.errorTitle}>{title}</h2>
        <p style={styles.errorText}>{message}</p>
        {onRetry && (
          <Button onClick={onRetry} variant="primary" size="large">
            🔄 Try Again
          </Button>
        )}
      </div>
    </>
  )
}

export default ErrorMessage