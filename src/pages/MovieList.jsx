import { useState, useEffect } from 'react'
import { movieAPI } from '../services/api'
import Card from '../components/Card'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import SearchBar from '../components/SearchBar'
import Button from '../components/Button'
import './MovieList.css'

function MovieList() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [category, setCategory] = useState('popular')
  const [searchQuery, setSearchQuery] = useState('')
  const [genres, setGenres] = useState([])
  const [selectedGenre, setSelectedGenre] = useState('')

  useEffect(() => {
    fetchGenres()
  }, [])

  useEffect(() => {
    fetchMovies()
  }, [page, category, searchQuery, selectedGenre])

  const fetchGenres = async () => {
    try {
      const genreList = await movieAPI.getGenres()
      setGenres(genreList)
    } catch (err) {
      console.error('Failed to fetch genres:', err)
    }
  }

  const fetchMovies = async () => {
    try {
      setLoading(true)
      setError(null)
      
      let data
      
      if (searchQuery) {
        data = await movieAPI.searchMovies(searchQuery, page)
      } else if (selectedGenre) {
        data = await movieAPI.discoverByGenre(selectedGenre, page)
      } else {
        switch (category) {
          case 'top_rated':
            data = await movieAPI.getTopRatedMovies(page)
            break
          case 'now_playing':
            data = await movieAPI.getNowPlayingMovies(page)
            break
          case 'upcoming':
            data = await movieAPI.getUpcomingMovies(page)
            break
          default:
            data = await movieAPI.getPopularMovies(page)
        }
      }
      
      setMovies(data.results || [])
      setTotalPages(data.total_pages || 0)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (query) => {
    setSearchQuery(query)
    setPage(1)
    setSelectedGenre('')
  }

  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory)
    setPage(1)
    setSearchQuery('')
    setSelectedGenre('')
  }

  const handleGenreChange = (e) => {
    setSelectedGenre(e.target.value)
    setPage(1)
    setSearchQuery('')
  }

  const handleNextPage = () => {
    if (page < totalPages) {
      setPage(page + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handlePrevPage = () => {
    if (page > 1) {
      setPage(page - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <div className="movie-list-page page-enter">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">
            {searchQuery ? `Search Results for "${searchQuery}"` : 
             selectedGenre ? `${genres.find(g => g.id === parseInt(selectedGenre))?.name} Movies` :
             category === 'popular' ? 'Popular Movies' :
             category === 'top_rated' ? 'Top Rated Movies' :
             category === 'now_playing' ? 'Now Playing' :
             'Upcoming Movies'}
          </h1>
        </div>

        <div className="search-section">
          <SearchBar onSearch={handleSearch} />
        </div>

        <div className="filter-section">
          <div className="category-buttons">
            <Button
              variant={category === 'popular' && !searchQuery && !selectedGenre ? 'primary' : 'secondary'}
              onClick={() => handleCategoryChange('popular')}
            >
              Popular
            </Button>
            <Button
              variant={category === 'top_rated' && !searchQuery && !selectedGenre ? 'primary' : 'secondary'}
              onClick={() => handleCategoryChange('top_rated')}
            >
              Top Rated
            </Button>
            <Button
              variant={category === 'now_playing' && !searchQuery && !selectedGenre ? 'primary' : 'secondary'}
              onClick={() => handleCategoryChange('now_playing')}
            >
              Now Playing
            </Button>
            <Button
              variant={category === 'upcoming' && !searchQuery && !selectedGenre ? 'primary' : 'secondary'}
              onClick={() => handleCategoryChange('upcoming')}
            >
              Upcoming
            </Button>
          </div>

          <select 
            value={selectedGenre} 
            onChange={handleGenreChange}
            className="genre-select"
          >
            <option value="">All Genres</option>
            {genres.map(genre => (
              <option key={genre.id} value={genre.id}>
                {genre.name}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <Loader size="large" text="Loading amazing movies..." />
        ) : error ? (
          <ErrorMessage 
            message={error} 
            onRetry={fetchMovies}
          />
        ) : movies.length === 0 ? (
          <div className="empty-state">
            <h3>No movies found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        ) : (
          <>
            <div className="movies-grid">
              {movies.map(movie => (
                <Card key={movie.id} movie={movie} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="pagination">
                <Button
                  onClick={handlePrevPage}
                  disabled={page === 1}
                  variant="secondary"
                >
                  ← Previous
                </Button>
                <span>
                  Page {page} of {totalPages}
                </span>
                <Button
                  onClick={handleNextPage}
                  disabled={page === totalPages}
                  variant="secondary"
                >
                  Next →
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default MovieList