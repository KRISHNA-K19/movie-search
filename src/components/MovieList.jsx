import React from "react";

const MovieList = ({ movies, favorites, setFavorites, setSelectedMovie }) => {
  const toggleFavorite = (movie) => {
    if (favorites.some((f) => f.imdbID === movie.imdbID)) {
      setFavorites(favorites.filter((f) => f.imdbID !== movie.imdbID));
    } else {
      setFavorites([...favorites, movie]);
    }
  };

  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <div key={movie.imdbID} className="movie-card">
          <img
            src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/150x225?text=No+Image"}
            alt={movie.Title}
            onClick={() => setSelectedMovie(movie)}
          />
          <h4>{movie.Title}</h4>
          <p>{movie.Year}</p>
          <button onClick={() => toggleFavorite(movie)}>
            {favorites.some((f) => f.imdbID === movie.imdbID)
              ? "💔 Remove"
              : "❤️ Favorite"}
          </button>
        </div>
      ))}
    </div>
  );
};

export default MovieList;
