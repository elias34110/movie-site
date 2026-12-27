import { Link } from "react-router";

function GenresPage({ movies }) {
  const genres = [...new Set(movies.map(movie => movie.genre))];
  return <section className="genres-page"><div className="page__intro"><h1>ז׳אנרים</h1><p>בחרו ז׳אנר וראו את כל הסרטים שלו.</p></div><div className="genres-page__grid">{genres.map(genre => { const count = movies.filter(movie => movie.genre === genre).length; return <Link className="genre-card" key={genre} to={`/genres/${genre}`}><h2>{genre}</h2><span>{count === 1 ? "סרט אחד" : `${count} סרטים`}</span></Link>; })}</div></section>;
}

export default GenresPage;
