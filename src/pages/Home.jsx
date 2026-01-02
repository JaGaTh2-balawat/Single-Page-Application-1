import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import './Home.css'

function Home() {
  const navigate = useNavigate()

  const features = [
    {
      icon: '🎬',
      title: 'Discover Movies',
      description: 'Browse thousands of movies from TMDB\'s extensive database'
    },
    {
      icon: '⭐',
      title: 'Top Rated',
      description: 'Find the highest rated movies according to user reviews'
    },
    {
      icon: '🔍',
      title: 'Search & Filter',
      description: 'Search for your favorite movies and filter by genre'
    },
    {
      icon: '📱',
      title: 'Responsive Design',
      description: 'Enjoy seamless experience across all devices'
    }
  ]

  return (
    <div className="home-page page-enter">
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Welcome to <span className="highlight">Movie Explorer</span>
            </h1>
            <p className="hero-subtitle">
              Discover, explore, and find detailed information about thousands of movies. 
              Your ultimate movie database powered by TMDB.
            </p>
            <div className="hero-buttons">
              <Button 
                variant="primary" 
                size="large"
                onClick={() => navigate('/movies')}
              >
                🎬 Explore Movies
              </Button>
              <Button 
                variant="outline" 
                size="large"
                onClick={() => window.scrollTo({ top: document.querySelector('.features-section').offsetTop, behavior: 'smooth' })}
              >
                Learn More
              </Button>
            </div>
          </div>
          
          <div className="hero-image">
            <div className="floating-card card-1">🎥</div>
            <div className="floating-card card-2">🍿</div>
            <div className="floating-card card-3">🎭</div>
            <div className="hero-circle"></div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Movie Explorer?</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Start Exploring?</h2>
            <p className="cta-text">
              Join thousands of movie enthusiasts and discover your next favorite film today.
            </p>
            <Button 
              variant="primary" 
              size="large"
              onClick={() => navigate('/movies')}
            >
              Get Started Now →
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home