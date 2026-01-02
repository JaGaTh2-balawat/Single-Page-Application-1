import { useState } from 'react'

function SearchBar({ onSearch, placeholder = 'Search movies...' }) {
  const [query, setQuery] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      onSearch(query.trim())
    }
  }

  const handleClear = () => {
    setQuery('')
    onSearch('')
  }

  const styles = {
    searchBar: {
      display: 'flex',
      gap: '0.75rem',
      width: '100%',
      maxWidth: '800px',
      margin: '0 auto'
    },
    searchInputWrapper: {
      position: 'relative',
      flex: 1,
      display: 'flex',
      alignItems: 'center'
    },
    searchIcon: {
      position: 'absolute',
      left: '1rem',
      fontSize: '1.25rem',
      color: '#999',
      pointerEvents: 'none'
    },
    searchInput: {
      width: '100%',
      padding: '1rem 3rem',
      backgroundColor: '#2a2a2a',
      color: '#ffffff',
      border: '2px solid transparent',
      borderRadius: '8px',
      fontSize: '1rem',
      transition: 'all 0.3s ease',
      fontFamily: 'inherit'
    },
    searchClear: {
      position: 'absolute',
      right: '1rem',
      background: 'none',
      border: 'none',
      color: '#999',
      fontSize: '1.25rem',
      cursor: 'pointer',
      padding: '0.25rem',
      width: '30px',
      height: '30px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '50%',
      transition: 'all 0.3s ease'
    },
    searchSubmit: {
      padding: '1rem 2rem',
      backgroundColor: '#e50914',
      color: '#ffffff',
      border: 'none',
      borderRadius: '8px',
      fontSize: '1rem',
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      whiteSpace: 'nowrap',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
    }
  }

  return (
    <form style={styles.searchBar} onSubmit={handleSubmit}>
      <div style={styles.searchInputWrapper}>
        <span style={styles.searchIcon}>🔍</span>
        <input
          type="text"
          style={styles.searchInput}
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={(e) => {
            e.target.style.outline = 'none'
            e.target.style.borderColor = '#e50914'
            e.target.style.backgroundColor = '#333'
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'transparent'
            e.target.style.backgroundColor = '#2a2a2a'
          }}
        />
        {query && (
          <button
            type="button"
            style={styles.searchClear}
            onClick={handleClear}
            aria-label="Clear search"
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#ffffff'
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#999'
              e.currentTarget.style.backgroundColor = 'transparent'
            }}
          >
            ✕
          </button>
        )}
      </div>
      <button 
        type="submit" 
        style={styles.searchSubmit}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#b20710'
          e.currentTarget.style.transform = 'translateY(-2px)'
          e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.2)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#e50914'
          e.currentTarget.style.transform = 'translateY(0)'
          e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)'
        }}
      >
        Search
      </button>
    </form>
  )
}

export default SearchBar