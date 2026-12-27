import { useState } from "react";
import { Route, Routes } from "react-router";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import MovieList from "./components/MovieList.jsx";
import SearchBar from "./components/SearchBar.jsx";
import AddMovieForm from "./components/AddMovieForm.jsx";
import RandomMovieButton from "./components/RandomMovieButton.jsx";
import ActorsPage from "./pages/ActorsPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import GenresPage from "./pages/GenresPage.jsx";
import GenrePage from "./pages/GenrePage.jsx";
import MoviePage from "./pages/MoviePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import { movies } from "./data/movies.js";

function HomePage({ movieList, onAdd }) {
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("all");
  const [sortBy, setSortBy] = useState("rating");
  const text = query.trim().toLowerCase();
  const topRated = movieList.filter(movie => movie.rating >= 8.7);
  let shownMovies = movieList;
  if (onlyAvailable) shownMovies = shownMovies.filter(movie => movie.available);
  if (genre !== "all") shownMovies = shownMovies.filter(movie => movie.genre === genre);
  if (text) shownMovies = shownMovies.filter(movie => movie.title.toLowerCase().includes(text));
  shownMovies = [...shownMovies].sort((a, b) => {
    if (sortBy === "year") return b.year - a.year;
    if (sortBy === "title") return a.title.localeCompare(b.title);
    return b.rating - a.rating;
  });
  const isFiltered = onlyAvailable || genre !== "all" || text !== "";
  const resetFilters = () => { setOnlyAvailable(false); setQuery(""); setGenre("all"); };

  return (
    <>
      <section className="page__intro"><h1>קטלוג</h1><p>סרטים שכדאי לראות — הישנים הטובים והחדשים.</p><RandomMovieButton movies={movieList} /></section>
      <MovieList title="הכי מדורגים" movies={topRated} />
      <div className="toolbar">
        <SearchBar query={query} onQueryChange={setQuery} genre={genre} onGenreChange={setGenre} sortBy={sortBy} onSortChange={setSortBy} />
        <button className={onlyAvailable ? "btn btn--active" : "btn"} onClick={() => setOnlyAvailable(!onlyAvailable)}>רק זמינים לצפייה</button>
        {isFiltered && <button className="btn" onClick={resetFilters}>ניקוי</button>}
      </div>
      <MovieList title={`כל הסרטים (${shownMovies.length})`} movies={shownMovies} />
      <AddMovieForm onAdd={onAdd} />
    </>
  );
}

function App() {
  const [movieList, setMovieList] = useState(movies);
  const addMovie = movie => setMovieList(currentMovies => [...currentMovies, movie]);
  return (
    <><Header /><main className="page container"><Routes>
      <Route path="/" element={<HomePage movieList={movieList} onAdd={addMovie} />} />
      <Route path="/genres" element={<GenresPage movies={movieList} />} />
      <Route path="/genres/:genre" element={<GenrePage movies={movieList} />} />
      <Route path="/movies/:movieId" element={<MoviePage movies={movieList} />} />
      <Route path="/actors" element={<ActorsPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes></main><Footer /></>
  );
}

export default App;
