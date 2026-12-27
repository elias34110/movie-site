import { NavLink } from "react-router";

function GenresNav({ movies }) {
  const genres = [...new Set(movies.map(movie => movie.genre))];
  return <nav className="genres-nav">{genres.map(genre => <NavLink className="btn" key={genre} to={`/genres/${genre}`}>{genre}</NavLink>)}</nav>;
}

export default GenresNav;
