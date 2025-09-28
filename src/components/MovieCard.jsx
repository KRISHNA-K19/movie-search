import React from 'react';

function MovieCard({ movie, onSelect }) {
  const poster =
    movie.Poster === 'N/A'
      ? 'https://via.placeholder.com/300x450?text=No+Image'
      : movie.Poster;

  return (
    <button
      onClick={() => onSelect(movie.imdbID)}
      className="bg-gray-900 bg-opacity-80 rounded-lg shadow-lg overflow-hidden hover:shadow-xl hover:scale-105 transform transition focus:outline-none focus:ring-2 focus:ring-blue-400"
    >
      <img src={poster} alt={movie.Title} className="w-full h-64 md:h-72 object-cover" />
      <div className="p-3 text-center">
        <h3 className="font-semibold text-white">{movie.Title}</h3>
        <p className="text-gray-300">{movie.Year}</p>
      </div>
    </button>
  );
}

export default MovieCard;
