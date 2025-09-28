import React, { useEffect, useState } from "react";

const MovieModal = ({ movie, onClose }) => {
  const [details, setDetails] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await fetch(`https://www.omdbapi.com/?i=${movie.imdbID}&apikey=YOUR_API_KEY`);
        const data = await res.json();
        setDetails(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchDetails();
  }, [movie]);

  if (!details) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>{details.Title}</h2>
        <img src={details.Poster !== "N/A" ? details.Poster : "https://via.placeholder.com/300x450?text=No+Image"} alt={details.Title} />
        <p>{details.Plot}</p>
        <p>IMDB Rating: ⭐ {details.imdbRating}</p>
        <p>Genre: {details.Genre}</p>
        <p>Released: {details.Released}</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default MovieModal;
