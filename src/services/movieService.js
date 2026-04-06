const API_KEY = "2394655a5261c037661bc424db5f7395";
const BASE_URL = "https://api.themoviedb.org/3";

// Genre ID to name mapping
const GENRE_MAP = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Science Fiction",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
};

export const movieService = {
  // Get popular movies
  getPopularMovies: async (page = 1) => {
    try {
      const response = await fetch(
        `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`,
      );
      const data = await response.json();
      return data.results.map((movie) => ({
        id: movie.id,
        title: movie.title,
        image: movie.poster_path,
        genre: GENRE_MAP[movie.genre_ids[0]] || "Unknown",
        rating: movie.vote_average.toFixed(1),
        overview: movie.overview,
        release_date: movie.release_date,
        backdrop_path: movie.backdrop_path,
      }));
    } catch (error) {
      console.error("Error fetching popular movies:", error);
      return [];
    }
  },

  // Search movies
  searchMovies: async (query, page = 1) => {
    try {
      const response = await fetch(
        `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${page}`,
      );
      const data = await response.json();
      return data.results.map((movie) => ({
        id: movie.id,
        title: movie.title,
        image: movie.poster_path,
        genre: GENRE_MAP[movie.genre_ids[0]] || "Unknown",
        rating: movie.vote_average.toFixed(1),
        overview: movie.overview,
        release_date: movie.release_date,
        backdrop_path: movie.backdrop_path,
      }));
    } catch (error) {
      console.error("Error searching movies:", error);
      return [];
    }
  },

  // Get movie details
  getMovieDetails: async (movieId) => {
    try {
      const response = await fetch(
        `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}`,
      );
      const data = await response.json();
      return {
        id: data.id,
        title: data.title,
        image: data.poster_path,
        backdrop_path: data.backdrop_path,
        genre: data.genres.map((g) => g.name).join(", "),
        rating: data.vote_average.toFixed(1),
        overview: data.overview,
        release_date: data.release_date,
        runtime: data.runtime,
        tagline: data.tagline,
      };
    } catch (error) {
      console.error("Error fetching movie details:", error);
      return null;
    }
  },

  getGenres: async () => {
    try {
      const response = await fetch(
        `${BASE_URL}/genre/movie/list?api_key=${API_KEY}`,
      );
      const data = await response.json();
      const genreMap = {};
      data.genres.forEach((genre) => {
        genreMap[genre.id] = genre.name;
      });
      return genreMap;
    } catch (error) {
      console.error("Error fetching genres:", error);
      return {};
    }
  },
};
