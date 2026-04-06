import React, { useState, useEffect } from "react";
import "../styles.css";
import MovieCard from "./MovieCard";
import MovieModal from "./MovieModal";

export default function MoviesGrid({
  movies,
  watchlist,
  toggleWatchlist,
  loading,
  hasMore,
  loadMore,
}) {
  const [search, setsearch] = useState("");
  const [genre, setgenre] = useState("All Genres");
  const [rating, setrating] = useState("All");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const handlesearch = (e) => {
    setsearch(e.target.value);
  };
  const handlegenre = (e) => {
    setgenre(e.target.value);
  };
  const handlerating = (e) => {
    setrating(e.target.value);
  };

  const handleMovieClick = (movieId) => {
    setSelectedMovie(movieId);
  };

  const closeModal = () => {
    setSelectedMovie(null);
  };

  // Debounced search function
  useEffect(() => {
    const searchMovies = async () => {
      if (search.trim() === "") {
        setSearchResults([]);
        setIsSearching(false);
        return;
      }

      setIsSearching(true);
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/search/movie?api_key=2394655a5261c037661bc424db5f7395&query=${encodeURIComponent(search)}`,
        );
        const data = await response.json();
        const formattedResults = data.results.map((movie) => ({
          id: movie.id,
          title: movie.title,
          image: movie.poster_path,
          genre: movie.genre_ids[0],
          rating: movie.vote_average.toFixed(1),
          overview: movie.overview,
          release_date: movie.release_date,
          backdrop_path: movie.backdrop_path,
        }));
        setSearchResults(formattedResults);
      } catch (error) {
        console.error("Error searching movies:", error);
        setSearchResults([]);
      } finally {
        setIsSearching(false);
      }
    };

    const timeoutId = setTimeout(searchMovies, 500);
    return () => clearTimeout(timeoutId);
  }, [search]);

  const matchgenres = (movie, genre) => {
    return (
      genre === "All Genres" ||
      movie.genre.toLowerCase() === genre.toLowerCase()
    );
  };

  const matchesSearchTerm = (movie, search) => {
    return movie.title.toLowerCase().includes(search.toLowerCase());
  };
  const matchesrating = (movie, rating) => {
    const movieRating = parseFloat(movie.rating);
    switch (rating) {
      case "All":
        return true;
      case "Good":
        return movieRating >= 8;
      case "Ok":
        return movieRating >= 5 && movieRating < 8;
      case "Bad":
        return movieRating < 5;
      default:
        return false;
    }
  };

  const filterMovies = movies.filter(
    (movie) =>
      matchgenres(movie, genre) &&
      matchesrating(movie, rating) &&
      matchesSearchTerm(movie, search),
  );

  // Use search results if actively searching, otherwise use filtered movies
  const displayMovies = search.trim() !== "" ? searchResults : filterMovies;

  return (
    <div>
      {loading && movies.length === 0 ? (
        <div className="loading">Loading movies...</div>
      ) : (
        <>
          <input
            type="text"
            placeholder="Search movies....."
            className="search-input"
            value={search}
            onChange={handlesearch}
          />
          <div className="filter-bar">
            <div className="filter-slot">
              <label>Genre</label>
              <select
                className="filter-dropdown"
                value={genre}
                onChange={handlegenre}
              >
                <option>All Genres</option>
                <option>Action</option>
                <option>Adventure</option>
                <option>Animation</option>
                <option>Comedy</option>
                <option>Crime</option>
                <option>Documentary</option>
                <option>Drama</option>
                <option>Family</option>
                <option>Fantasy</option>
                <option>History</option>
                <option>Horror</option>
                <option>Music</option>
                <option>Mystery</option>
                <option>Romance</option>
                <option>Science Fiction</option>
                <option>Thriller</option>
                <option>War</option>
                <option>Western</option>
              </select>
            </div>
            <div className="filter-slot">
              <label>Rating</label>
              <select
                className="filter-dropdown"
                value={rating}
                onChange={handlerating}
              >
                <option>All</option>
                <option>Good</option>
                <option>Ok</option>
                <option>Bad</option>
              </select>
            </div>
          </div>

          <div className="movies-grid">
            {isSearching ? (
              <div className="loading">Searching movies...</div>
            ) : displayMovies.length === 0 ? (
              <div className="no-results">
                {search.trim() !== ""
                  ? "No movies found for your search."
                  : "No movies match your filters."}
              </div>
            ) : (
              displayMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  toggleWatchlist={toggleWatchlist}
                  isWatchlisted={watchlist.includes(movie.id)}
                  onMovieClick={handleMovieClick}
                ></MovieCard>
              ))
            )}
          </div>

          {!isSearching && displayMovies.length > 0 && hasMore && (
            <div className="load-more-container">
              <button className="load-more-btn" onClick={loadMore}>
                Load More Movies
              </button>
            </div>
          )}
        </>
      )}

      {selectedMovie && (
        <MovieModal movieId={selectedMovie} onClose={closeModal} />
      )}
    </div>
  );
}
