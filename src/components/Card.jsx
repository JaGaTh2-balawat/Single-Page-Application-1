import { useNavigate } from 'react-router-dom'
import { getPosterUrl } from '../services/api'

function Card({ movie }) {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate(`/movie/${movie.id}`)
  }

  const getRatingColor = (rating) => {
    if (rating >= 7.5) return '#4caf50'
    if (rating >= 6) return '#ffc107'
    return '#f44336'
  }

  const styles = {
    card: {
      backgroundColor: '#2a2a2a',
      borderRadius: '8px',
      overflow: 'hidden',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    },
    cardImageWrapper: {
      position: 'relative',
      width: '100%',
      paddingTop: '150%',
      overflow: 'hidden',
      backgroundColor: '#1a1a1a'
    },
    cardImage: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      transition: 'all 0.3s ease'
    },
    cardOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'linear-gradient(to top, rgba(0, 0, 0, 0.9), transparent)',
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'center',
      padding: '1.5rem',
      opacity: 0,
      transition: 'all 0.3s ease'
    },
    cardPlayBtn: {
      backgroundColor: '#e50914',
      color: '#ffffff',
      border: 'none',
      padding: '0.75rem 1.5rem',
      borderRadius: '8px',
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      fontSize: '1rem'
    },
    cardContent: {
      padding: '1rem',
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem'
    },
    cardTitle: {
      fontSize: '1.1rem',
      fontWeight: 600,
      color: '#ffffff',
      margin: 0,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      display: '-webkit-box',
      WebkitLineClamp: 2,
      lineClamp: 2,
      WebkitBoxOrient: 'vertical',
      lineHeight: 1.4,
      minHeight: '2.8rem'
    },
    cardMeta: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      flexWrap: 'wrap'
    },
    cardRating: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.25rem',
      padding: '0.25rem 0.75rem',
      color: '#ffffff',
      borderRadius: '20px',
      fontSize: '0.875rem',
      fontWeight: 600
    },
    cardYear: {
      color: '#999',
      fontSize: '0.875rem',
      fontWeight: 500
    },
    cardDescription: {
      color: '#ccc',
      fontSize: '0.875rem',
      lineHeight: 1.5,
      margin: 0,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      display: '-webkit-box',
      WebkitLineClamp: 3,
      lineClamp: 3,
      WebkitBoxOrient: 'vertical'
    }
  }

  return (
    <div 
      style={styles.card} 
      onClick={handleClick}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-8px)'
        e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.2)'
        const overlay = e.currentTarget.querySelector('.card-overlay')
        if (overlay) overlay.style.opacity = '1'
        const image = e.currentTarget.querySelector('.card-image')
        if (image) image.style.transform = 'scale(1.1)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)'
        const overlay = e.currentTarget.querySelector('.card-overlay')
        if (overlay) overlay.style.opacity = '0'
        const image = e.currentTarget.querySelector('.card-image')
        if (image) image.style.transform = 'scale(1)'
      }}
    >
      <div style={styles.cardImageWrapper}>
        <img
          className="card-image"
          src={getPosterUrl(movie.poster_path)}
          alt={movie.title}
          style={styles.cardImage}
          loading="lazy"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/500x750/333/fff?text=No+Image'
          }}
        />
        <div className="card-overlay" style={styles.cardOverlay}>
          <button style={styles.cardPlayBtn}>▶ View Details</button>
        </div>
      </div>
      
      <div style={styles.cardContent}>
        <h3 style={styles.cardTitle} title={movie.title}>
          {movie.title}
        </h3>
        
        <div style={styles.cardMeta}>
          <span 
            style={{
              ...styles.cardRating,
              backgroundColor: getRatingColor(movie.vote_average)
            }}
          >
            ⭐ {movie.vote_average.toFixed(1)}
          </span>
          <span style={styles.cardYear}>
            {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
          </span>
        </div>
        
        {movie.overview && (
          <p style={styles.cardDescription}>
            {movie.overview.slice(0, 100)}...
          </p>
        )}
      </div>
    </div>
  )
}

export default Card