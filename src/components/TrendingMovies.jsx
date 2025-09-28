import React from 'react';

const trendingMovies = [
  {
    title: 'Shakthi Thirumagan',
    year: '2025',
    poster: 'https://upload.wikimedia.org/wikipedia/en/0/0e/Shakthi_Thirumagan_poster.jpg',
    imdbID: 'tt1234567',
  },
  {
    title: 'Maaveeran',
    year: '2023',
    poster: 'https://upload.wikimedia.org/wikipedia/en/5/5b/Maaveeran_poster.jpg',
    imdbID: 'tt2345678',
  },
  {
    title: 'Madharaasi',
    year: '2025',
    poster: 'https://upload.wikimedia.org/wikipedia/en/4/4e/Madharaasi_poster.jpg',
    imdbID: 'tt3456789',
  },
  // Add more movies as needed
];

const TrendingSection = () => {
  return (
    <section className="trending-section">
      <h2>🔥 Trending Tamil Movies</h2>
      <div className="movie-carousel">
        {trendingMovies.map((movie) => (
          <div key={movie.imdbID} className="movie-card">
            <img src={movie.poster} alt={movie.title} />
            <h4>{movie.title}</h4>
            <p>{movie.year}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrendingSection;
