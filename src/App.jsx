import React, { useState, useEffect, useRef } from "react";
import "./index.css";

const API_KEY = "2618efbe"; // Replace with your OMDb API key

const App = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searchPage, setSearchPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const trendingRef = useRef(null);

  const trendingTitles = [
    "Master","Vikram","Soorarai Pottru","Kaithi",
    "Etharkkum Thunindhavan","Leo","Ponniyin Selvan",
    "Jailer","Varisu","Thunivu"
  ];

  // Fetch trending movies
  useEffect(() => {
    const fetchTrending = async () => {
      const movies = await Promise.all(
        trendingTitles.map(async (title) => {
          const res = await fetch(
            `https://www.omdbapi.com/?t=${encodeURIComponent(title)}&apikey=${API_KEY}`
          );
          const data = await res.json();
          return data.Response === "True" ? data : null;
        })
      );
      setTrendingMovies(movies.filter(Boolean));
    };
    fetchTrending();
  }, []);

  // Infinite loop auto-scroll
  useEffect(() => {
    let scrollAmount = 0;
    const interval = setInterval(() => {
      if (trendingRef.current) {
        trendingRef.current.scrollLeft += 1;
        scrollAmount += 1;
        if (scrollAmount >= trendingRef.current.scrollWidth / 2) {
          trendingRef.current.scrollLeft = 0;
          scrollAmount = 0;
        }
      }
    }, 20);
    return () => clearInterval(interval);
  }, [trendingMovies]);

  // Search functions
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery) return;
    setSearchResults([]);
    setSearchPage(1);
    await fetchSearchResults(1);
  };

  const fetchSearchResults = async (page) => {
    setLoading(true);
    const res = await fetch(
      `https://www.omdbapi.com/?s=${encodeURIComponent(searchQuery)}&type=movie&page=${page}&apikey=${API_KEY}`
    );
    const data = await res.json();
    if (data.Response === "True") {
      setSearchResults((prev) => [...prev, ...data.Search]);
      setTotalResults(parseInt(data.totalResults));
    }
    setLoading(false);
  };

  const loadMore = () => {
    const nextPage = searchPage + 1;
    setSearchPage(nextPage);
    fetchSearchResults(nextPage);
  };

  const handleSelectMovie = async (imdbID) => {
    setLoading(true);
    const res = await fetch(`https://www.omdbapi.com/?i=${imdbID}&apikey=${API_KEY}`);
    const data = await res.json();
    if (data.Response === "True") setSelectedMovie(data);
    setLoading(false);
  };

  return (
    <div className="app">
      {/* HERO */}
      <section className="hero-section">
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1>🎬 CineSphere</h1>
          <form className="search-bar" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search movies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit">🔍</button>
          </form>
        </div>
      </section>

      {/* TRENDING */}
      <section className="trending-section">
        <h2>🔥 Trending</h2>
        <div className="movie-carousel infinite" ref={trendingRef}>
          {trendingMovies.length === 0 && Array.from({length:5}).map((_,i)=>(
            <div key={i} className="movie-card skeleton">
              <div className="skeleton-img"></div>
              <div className="skeleton-text"></div>
              <div className="skeleton-text short"></div>
            </div>
          ))}
          {/* Duplicate movies to enable seamless infinite scroll */}
          {[...trendingMovies, ...trendingMovies].map((movie, idx) => (
            <div
              key={idx}
              className="movie-card"
              onClick={() => handleSelectMovie(movie.imdbID)}
            >
              <img
                src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/150x225?text=No+Image"}
                alt={movie.Title}
              />
              <h4>{movie.Title}</h4>
              <p>{movie.Year}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SEARCH RESULTS */}
      {searchResults.length > 0 && (
        <section className="search-results">
          <h2>Search Results</h2>
          <div className="movie-grid">
            {loading && searchResults.length === 0 && Array.from({length:8}).map((_,i)=>(
              <div key={i} className="movie-card skeleton">
                <div className="skeleton-img"></div>
                <div className="skeleton-text"></div>
                <div className="skeleton-text short"></div>
              </div>
            ))}
            {searchResults.map((movie) => (
              <div
                key={movie.imdbID}
                className="movie-card"
                onClick={() => handleSelectMovie(movie.imdbID)}
              >
                <img
                  src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/150x225?text=No+Image"}
                  alt={movie.Title}
                />
                <h4>{movie.Title}</h4>
                <p>{movie.Year}</p>
              </div>
            ))}
          </div>
          {searchResults.length < totalResults && (
            <div className="load-more">
              <button onClick={loadMore} disabled={loading}>
                {loading ? "Loading..." : "Load More"}
              </button>
            </div>
          )}
        </section>
      )}

      {/* MODAL */}
      {selectedMovie && (
        <div className="modal-overlay" onClick={() => setSelectedMovie(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            {loading ? (
              <p>Loading...</p>
            ) : (
              <>
                <h2>{selectedMovie.Title} ({selectedMovie.Year})</h2>
                <img
                  src={selectedMovie.Poster !== "N/A" ? selectedMovie.Poster : "https://via.placeholder.com/300x450?text=No+Image"}
                  alt={selectedMovie.Title}
                />
                <p>{selectedMovie.Plot}</p>
                <p><strong>Genre:</strong> {selectedMovie.Genre}</p>
                <p><strong>Director:</strong> {selectedMovie.Director}</p>
                <p><strong>Actors:</strong> {selectedMovie.Actors}</p>
                <p><strong>IMDb Rating:</strong> ⭐ {selectedMovie.imdbRating}</p>
                <button onClick={() => setSelectedMovie(null)}>Close</button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
