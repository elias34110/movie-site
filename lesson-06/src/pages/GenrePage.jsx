import { Link, useParams } from "react-router";
import MovieList from "../components/MovieList.jsx";
import GenresNav from "../components/GenresNav.jsx";
import RandomMovieButton from "../components/RandomMovieButton.jsx";

function GenrePage({ movies }) {
  const { genre } = useParams();
  const genreMovies = movies.filter(movie => movie.genre === genre);
  if (genreMovies.length === 0) return <section className="not-found"><p className="not-found__code">404</p><h1 className="not-found__title">הז׳אנר לא נמצא</h1><Link className="btn btn--active" to="/genres">לכל הז׳אנרים</Link></section>;
  return <><GenresNav movies={movies} /><section className="genre-page"><div className="page__intro"><h1>{genre}</h1><p>כל הסרטים בז׳אנר הזה.</p></div><MovieList title={genreMovies.length === 1 ? "סרט אחד בז׳אנר הזה" : `הסרטים בז׳אנר ${genre}`} movies={genreMovies} /><div className="toolbar"><RandomMovieButton movies={genreMovies} /></div></section></>;
}

export default GenrePage;
