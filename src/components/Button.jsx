function Button({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'medium',
  disabled = false,
  type = 'button',
  className = ''
}) {
  const baseStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    fontWeight: 600,
    border: 'none',
    borderRadius: '8px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.3s ease',
    fontFamily: 'inherit',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    opacity: disabled ? 0.6 : 1
  }

  const variants = {
    primary: {
      backgroundColor: '#e50914',
      color: '#ffffff'
    },
    secondary: {
      backgroundColor: '#2a2a2a',
      color: '#ffffff',
      border: '2px solid #e50914'
    },
    outline: {
      backgroundColor: 'transparent',
      color: '#ffffff',
      border: '2px solid #ffffff'
    },
    ghost: {
      backgroundColor: 'transparent',
      color: '#e50914',
      boxShadow: 'none'
    }
  }

  const sizes = {
    small: {
      padding: '0.5rem 1rem',
      fontSize: '0.875rem'
    },
    medium: {
      padding: '0.75rem 1.5rem',
      fontSize: '1rem'
    },
    large: {
      padding: '1rem 2rem',
      fontSize: '1.125rem'
    }
  }

  const buttonStyle = {
    ...baseStyles,
    ...variants[variant],
    ...sizes[size]
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={buttonStyle}
      className={className}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.currentTarget.style.transform = 'translateY(-2px)'
          e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.2)'
          if (variant === 'primary') {
            e.currentTarget.style.backgroundColor = '#b20710'
          } else if (variant === 'secondary') {
            e.currentTarget.style.backgroundColor = '#e50914'
          } else if (variant === 'outline') {
            e.currentTarget.style.backgroundColor = '#ffffff'
            e.currentTarget.style.color = '#141414'
          } else if (variant === 'ghost') {
            e.currentTarget.style.backgroundColor = 'rgba(229, 9, 20, 0.1)'
          }
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled) {
          e.currentTarget.style.transform = 'translateY(0)'
          e.currentTarget.style.boxShadow = variant === 'ghost' ? 'none' : '0 4px 6px rgba(0, 0, 0, 0.1)'
          Object.assign(e.currentTarget.style, variants[variant])
        }
      }}
    >
      {children}
    </button>
  )
}

export default Button