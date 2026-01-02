import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const location = useLocation()

  const isActive = (path) => {
    return location.pathname === path ? 'active' : ''
  }

  const styles = {
    navbar: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      background: 'linear-gradient(to bottom, rgba(20, 20, 20, 0.95), rgba(20, 20, 20, 0.9))',
      backdropFilter: 'blur(10px)',
      zIndex: 1000,
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.3)',
      padding: '1rem 0'
    },
    container: {
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '0 20px'
    },
    navbarContent: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    navbarBrand: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#ffffff',
      textDecoration: 'none',
      transition: 'all 0.3s ease'
    },
    logoIcon: {
      fontSize: '2rem'
    },
    logoText: {
      background: 'linear-gradient(90deg, #e50914, #ff6b6b)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text'
    },
    navbarMenu: {
      display: 'flex',
      listStyle: 'none',
      gap: '2rem',
      margin: 0,
      padding: 0
    },
    navLink: {
      color: '#ffffff',
      textDecoration: 'none',
      fontSize: '1.1rem',
      fontWeight: 500,
      padding: '0.5rem 1rem',
      borderRadius: '8px',
      transition: 'all 0.3s ease',
      position: 'relative'
    },
    navLinkActive: {
      color: '#e50914',
      backgroundColor: 'rgba(229, 9, 20, 0.15)'
    }
  }

  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        <div style={styles.navbarContent}>
          <Link to="/" style={styles.navbarBrand}>
            <span style={styles.logoIcon}>🎬</span>
            <span style={styles.logoText}>Movie Explorer</span>
          </Link>
          
          <ul style={styles.navbarMenu}>
            <li>
              <Link 
                to="/" 
                style={{
                  ...styles.navLink,
                  ...(isActive('/') && styles.navLinkActive)
                }}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                to="/movies" 
                style={{
                  ...styles.navLink,
                  ...(isActive('/movies') && styles.navLinkActive)
                }}
              >
                Movies
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar