import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { movieAPI, getBackdropUrl, getPosterUrl, getProfileUrl } from '../services/api'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import Button from '../components/Button'
import Card from '../components/Card'
import './MovieDetail.css'

function MovieDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchMovieDetails()
  }, [id])

  const fetchMovieDetails = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await movieAPI.getMovieDetails(id)
      setMovie(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <Loader size="large" text="Loading movie details..." />
  }

  if (error) {
    return (
      <div className="container">
        <ErrorMessage 
          message={error} 
          onRetry={fetchMovieDetails}
        />
      </div>
    )
  }

  if (!movie) {
    return null
  }

  const formatRuntime = (minutes) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${hours}h ${mins}m`
  }

  const formatMoney = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <div className="movie-detail-page page-enter">
      <div 
        className="backdrop"
        style={{
          backgroundImage: `url(${getBackdropUrl(movie.backdrop_path)})`
        }}
      >
        <div className="backdrop-overlay"></div>
      </div>

      <div className="container">
        <Button
          variant="ghost"
          onClick={() => navigate('/movies')}
          className="back-button"
        >
          ← Back to Movies
        </Button>

        <div className="movie-header">
          <div className="movie-poster">
            <img
              src={getPosterUrl(movie.poster_path)}
              alt={movie.title}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/500x750/333/fff?text=No+Image'
              }}
            />
          </div>

          <div className="movie-info">
            <h1 className="movie-title">{movie.title}</h1>
            
            {movie.tagline && (
              <p className="movie-tagline">"{movie.tagline}"</p>
            )}

            <div className="movie-meta">
              <span className="rating">
                ⭐ {movie.vote_average.toFixed(1)} / 10
              </span>
              <span className="votes">
                ({movie.vote_count.toLocaleString()} votes)
              </span>
              <span className="release-date">
                {new Date(movie.release_date).getFullYear()}
              </span>
              <span className="runtime">
                {formatRuntime(movie.runtime)}
              </span>
            </div>

            <div className="genres">
              {movie.genres.map(genre => (
                <span key={genre.id} className="genre-tag">
                  {genre.name}
                </span>
              ))}
            </div>

            <div className="movie-overview">
              <h2>Overview</h2>
              <p>{movie.overview}</p>
            </div>

            <div className="movie-stats">
              {movie.budget > 0 && (
                <div className="stat">
                  <span className="stat-label">Budget</span>
                  <span className="stat-value">{formatMoney(movie.budget)}</span>
                </div>
              )}
              {movie.revenue > 0 && (
                <div className="stat">
                  <span className="stat-label">Revenue</span>
                  <span className="stat-value">{formatMoney(movie.revenue)}</span>
                </div>
              )}
              <div className="stat">
                <span className="stat-label">Status</span>
                <span className="stat-value">{movie.status}</span>
              </div>
              {movie.original_language && (
                <div className="stat">
                  <span className="stat-label">Language</span>
                  <span className="stat-value">{movie.original_language.toUpperCase()}</span>
                </div>
              )}
            </div>

            {movie.homepage && (
              <Button
                variant="primary"
                size="large"
                onClick={() => window.open(movie.homepage, '_blank')}
              >
                🌐 Official Website
              </Button>
            )}
          </div>
        </div>

        {movie.credits && movie.credits.cast && movie.credits.cast.length > 0 && (
          <section className="cast-section">
            <h2>Top Cast</h2>
            <div className="cast-grid">
              {movie.credits.cast.slice(0, 8).map(person => (
                <div key={person.id} className="cast-card">
                  <img
                    src={getProfileUrl(person.profile_path)}
                    alt={person.name}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/185x278/333/fff?text=No+Image'
                    }}
                  />
                  <div className="cast-info">
                    <h4>{person.name}</h4>
                    <p>{person.character}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {movie.similar && movie.similar.results && movie.similar.results.length > 0 && (
          <section className="similar-section">
            <h2>Similar Movies</h2>
            <div className="similar-grid">
              {movie.similar.results.slice(0, 6).map(similarMovie => (
                <Card key={similarMovie.id} movie={similarMovie} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

export default MovieDetail