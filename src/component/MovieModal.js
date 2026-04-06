import React, { useState, useEffect } from "react";
import "../styles.css";

export default function MovieModal({ movieId, onClose }) {
  const [movieDetails, setMovieDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${movieId}?api_key=2394655a5261c037661bc424db5f7395`,
        );
        const data = await response.json();
        setMovieDetails(data);
      } catch (error) {
        console.error("Error fetching movie details:", error);
      } finally {
        setLoading(false);
      }
    };

    if (movieId) {
      fetchMovieDetails();
    }
  }, [movieId]);

  const getBackdropUrl = (backdropPath) => {
    if (!backdropPath)
      return "https://via.placeholder.com/1280x720?text=No+Backdrop";
    return `https://image.tmdb.org/t/p/w1280${backdropPath}`;
  };

  const getPosterUrl = (posterPath) => {
    if (!posterPath)
      return "https://via.placeholder.com/300x450?text=No+Poster";
    return `https://image.tmdb.org/t/p/w500${posterPath}`;
  };

  const formatRuntime = (minutes) => {
    if (!minutes) return "N/A";
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="modal-overlay">
        <div className="modal-content">
          <div className="modal-loading">Loading movie details...</div>
        </div>
      </div>
    );
  }

  if (!movieDetails) {
    return (
      <div className="modal-overlay">
        <div className="modal-content">
          <div className="modal-error">Failed to load movie details</div>
          <button className="modal-close" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ×
        </button>

        <div className="modal-backdrop">
          <img
            src={getBackdropUrl(movieDetails.backdrop_path)}
            alt={movieDetails.title}
          />
          <div className="modal-backdrop-overlay"></div>
        </div>

        <div className="modal-body">
          <div className="modal-poster">
            <img
              src={getPosterUrl(movieDetails.poster_path)}
              alt={movieDetails.title}
            />
          </div>

          <div className="modal-info">
            <h2 className="modal-title">{movieDetails.title}</h2>
            {movieDetails.tagline && (
              <p className="modal-tagline">{movieDetails.tagline}</p>
            )}

            <div className="modal-meta">
              <span className="modal-rating">
                ⭐ {movieDetails.vote_average.toFixed(1)}
              </span>
              <span className="modal-year">
                {formatDate(movieDetails.release_date)}
              </span>
              <span className="modal-runtime">
                {formatRuntime(movieDetails.runtime)}
              </span>
            </div>

            <div className="modal-genres">
              {movieDetails.genres?.map((genre) => (
                <span key={genre.id} className="genre-tag">
                  {genre.name}
                </span>
              ))}
            </div>

            <div className="modal-overview">
              <h3>Overview</h3>
              <p>{movieDetails.overview}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
