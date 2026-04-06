import React from "react";
import "../styles.css";

export default function MovieCard({
  movie,
  isWatchlisted,
  toggleWatchlist,
  onMovieClick,
}) {
  const handleerror = (e) => {
    e.target.src = "https://via.placeholder.com/300x450?text=No+Image";
  };

  const getRating = (rating) => {
    const numRating = parseFloat(rating);
    if (numRating >= 8) return "rating-good";
    if (numRating >= 5 && numRating < 8) return "rating-ok";
    return "rating-bad";
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return "https://via.placeholder.com/300x450?text=No+Image";
    return `https://image.tmdb.org/t/p/w500${imagePath}`;
  };

  const handleCardClick = () => {
    if (onMovieClick) {
      onMovieClick(movie.id);
    }
  };

  return (
    <div key={movie.id} className="movie-card" onClick={handleCardClick}>
      <div className="movie-poster-container">
        <img
          src={getImageUrl(movie.image)}
          alt={movie.title}
          onError={handleerror}
          className="movie-poster"
        />
        <div className="movie-overlay">
          <span className="view-details">View Details</span>
        </div>
      </div>
      <div className="movie-card-info">
        <h3 className="movie-card-title">{movie.title}</h3>
        <div>
          <span className="movie-card-genre">{movie.genre || "N/A"}</span>
          <span className={`movie-card-rating ${getRating(movie.rating)}`}>
            {movie.rating}
          </span>
        </div>
        <label className="switch" onClick={(e) => e.stopPropagation()}>
          <input
            type="checkbox"
            checked={isWatchlisted}
            onChange={() => toggleWatchlist(movie.id)}
          ></input>
          <span className="slider">
            <span className="slider-label">
              {isWatchlisted ? "In Watchlist" : "Add to watchlist"}
            </span>
          </span>
        </label>
      </div>
    </div>
  );
}
