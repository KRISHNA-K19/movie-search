import React from 'react';

function MovieDetails({ movie, onClose }) {
  const poster =
    movie.Poster === 'N/A'
      ? 'https://via.placeholder.com/300x450?text=No+Image'
      : movie.Poster;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50 p-4">
      <div className="bg-gray-900 rounded-xl max-w-3xl w-full p-6 relative overflow-y-auto max-h-[90vh] text-white">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-300 hover:text-white text-2xl focus:outline-none"
        >
          ✖
        </button>
        <div className="flex flex-col md:flex-row gap-4">
          <img
            src={poster}
            alt={movie.Title}
            className="w-full md:w-1/3 h-auto rounded-lg object-cover"
          />
          <div className="flex-1">
            <h2 className="text-3xl font-bold">{movie.Title} ({movie.Year})</h2>
            <p className="mt-2"><strong>IMDb Rating:</strong> {movie.imdbRating}</p>
            <p><strong>Genre:</strong> {movie.Genre}</p>
            <p><strong>Director:</strong> {movie.Director}</p>
            <p className="mt-4">{movie.Plot}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
