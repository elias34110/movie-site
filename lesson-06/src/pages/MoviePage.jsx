import { Link, useParams } from "react-router";
import { actors } from "../data/actors.js";
import MovieNav from "../components/MovieNav.jsx";
import "./MoviePage.css";

function MoviePage({ movies }) {
  const { movieId } = useParams();
  const movieIndex = movies.findIndex(movie => String(movie.id) === movieId);
  const movie = movies[movieIndex];
  if (!movie) return <section className="not-found"><p className="not-found__code">404</p><h1 className="not-found__title">הסרט לא נמצא</h1><Link className="btn btn--active" to="/">לקטלוג</Link></section>;
  const cast = actors.filter(actor => actor.movieIds.includes(movie.id));
  const previousMovie = movies[movieIndex - 1];
  const nextMovie = movies[movieIndex + 1];
  return (
    <article className="movie-page">
      <img className="movie-page__poster" src={movie.poster} alt={movie.title} />
      <div className="movie-page__info">
        <MovieNav movies={movies} currentId={movie.id} />
        <h1 className="movie-page__title">{movie.title}</h1>
        <p className="movie-page__meta">{movie.year} · {movie.duration} דק׳ · {movie.genre}</p>
        <p className="movie-page__rating">★ {movie.rating}</p>
        <p className={movie.available ? "movie-page__status movie-page__status--on" : "movie-page__status"}>{movie.available ? "זמין לצפייה" : "לא זמין כרגע"}</p>
        <h2 className="movie-page__subtitle">שחקנים</h2>
        {cast.length === 0 ? <p className="movie-page__empty">אין מידע על השחקנים.</p> : <ul className="movie-page__cast">{cast.map(actor => <li className="movie-page__actor" key={actor.id}><img src={actor.photo} alt={actor.name} /><span>{actor.name}</span></li>)}</ul>}
        <div className="movie-page__navigation">
          {previousMovie ? <Link className="btn" to={`/movies/${previousMovie.id}`}>הקודם</Link> : <span />}
          <Link className="btn" to="/">חזרה לקטלוג</Link>
          {nextMovie ? <Link className="btn" to={`/movies/${nextMovie.id}`}>הבא</Link> : <span />}
        </div>
      </div>
    </article>
  );
}

export default MoviePage;
