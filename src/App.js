import React, { useState, useEffect } from "react";
import Header from "./component/Header";
import Footer from "./component/Footer";
import MoviesGrid from "./component/MoviesGrid";
import Watchlist from "./component/Watchlist";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { movieService } from "./services/movieService";

function App() {
  const [movies, setMovies] = useState([]);
  const [watchlist, setwatchlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        const popularMovies = await movieService.getPopularMovies(currentPage);
        if (currentPage === 1) {
          setMovies(popularMovies);
        } else {
          setMovies((prev) => [...prev, ...popularMovies]);
        }
        // TMDB returns 20 movies per page, if we get less, we're at the end
        setHasMore(popularMovies.length === 20);
      } catch (error) {
        console.error("Failed to load movies:", error);
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, [currentPage]);

  const loadMore = () => {
    setCurrentPage((prev) => prev + 1);
  };

  const toggleWatchlist = (movieId) => {
    setwatchlist((prev) =>
      prev.includes(movieId)
        ? prev.filter((id) => id !== movieId)
        : [...prev, movieId],
    );
  };
  return (
    <Router>
      <div className="App">
        <div className="container">
          <Header></Header>
          {loading ? (
            <div className="loading">Loading movies...</div>
          ) : (
            <Routes>
              <Route
                path="/"
                element={
                  <MoviesGrid
                    movies={movies}
                    watchlist={watchlist}
                    toggleWatchlist={toggleWatchlist}
                    loading={loading}
                    hasMore={hasMore}
                    loadMore={loadMore}
                  />
                }
              ></Route>
              <Route
                path="/watchlist"
                element={
                  <Watchlist
                    movies={movies}
                    watchlist={watchlist}
                    toggleWatchlist={toggleWatchlist}
                  />
                }
              ></Route>
            </Routes>
          )}
        </div>
        <Footer></Footer>
      </div>
    </Router>
  );
}

export default App;
