import axios from 'axios'

// TMDB API Configuration
const API_KEY = '8265bd1679663a7ea12ac168da84d2e8' // Public demo key
const BASE_URL = 'https://api.themoviedb.org/3'
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p'

// Create axios instance with default config
const api = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
})

// API Service Methods
export const movieAPI = {
  // Get popular movies with pagination
  getPopularMovies: async (page = 1) => {
    try {
      const response = await api.get('/movie/popular', {
        params: { page }
      })
      return response.data
    } catch (error) {
      throw new Error('Failed to fetch popular movies: ' + error.message)
    }
  },

  // Get top rated movies
  getTopRatedMovies: async (page = 1) => {
    try {
      const response = await api.get('/movie/top_rated', {
        params: { page }
      })
      return response.data
    } catch (error) {
      throw new Error('Failed to fetch top rated movies: ' + error.message)
    }
  },

  // Get now playing movies
  getNowPlayingMovies: async (page = 1) => {
    try {
      const response = await api.get('/movie/now_playing', {
        params: { page }
      })
      return response.data
    } catch (error) {
      throw new Error('Failed to fetch now playing movies: ' + error.message)
    }
  },

  // Get upcoming movies
  getUpcomingMovies: async (page = 1) => {
    try {
      const response = await api.get('/movie/upcoming', {
        params: { page }
      })
      return response.data
    } catch (error) {
      throw new Error('Failed to fetch upcoming movies: ' + error.message)
    }
  },

  // Get movie details by ID
  getMovieDetails: async (movieId) => {
    try {
      const response = await api.get(`/movie/${movieId}`, {
        params: {
          append_to_response: 'credits,videos,similar'
        }
      })
      return response.data
    } catch (error) {
      throw new Error('Failed to fetch movie details: ' + error.message)
    }
  },

  // Search movies by query
  searchMovies: async (query, page = 1) => {
    try {
      if (!query.trim()) {
        return { results: [], total_pages: 0, total_results: 0 }
      }
      const response = await api.get('/search/movie', {
        params: { query, page }
      })
      return response.data
    } catch (error) {
      throw new Error('Failed to search movies: ' + error.message)
    }
  },

  // Get movie genres
  getGenres: async () => {
    try {
      const response = await api.get('/genre/movie/list')
      return response.data.genres
    } catch (error) {
      throw new Error('Failed to fetch genres: ' + error.message)
    }
  },

  // Discover movies by genre
  discoverByGenre: async (genreId, page = 1) => {
    try {
      const response = await api.get('/discover/movie', {
        params: {
          with_genres: genreId,
          page,
          sort_by: 'popularity.desc'
        }
      })
      return response.data
    } catch (error) {
      throw new Error('Failed to discover movies: ' + error.message)
    }
  }
}

// Image URL helpers
export const getImageUrl = (path, size = 'w500') => {
  if (!path) return '/placeholder.jpg'
  return `${IMAGE_BASE_URL}/${size}${path}`
}

export const getPosterUrl = (path) => getImageUrl(path, 'w500')
export const getBackdropUrl = (path) => getImageUrl(path, 'w1280')
export const getProfileUrl = (path) => getImageUrl(path, 'w185')

export default api