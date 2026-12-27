import { Link, NavLink } from "react-router";
import "./Header.css";

function Header() {
  const linkClass = ({ isActive }) => isActive ? "header__link header__link--active" : "header__link";
  return (
    <header className="header"><div className="header__inner container">
      <NavLink className="header__logo" to="/"><span className="header__logo-mark">ג–¶</span>CinemaClub</NavLink>
      <nav className="header__nav">
        <NavLink className={linkClass} to="/">סרטים</NavLink>
        <NavLink className={linkClass} to="/actors">שחקנים</NavLink>
        <NavLink className={linkClass} to="/genres">ז׳אנרים</NavLink>
        <Link className="header__link" to="/">הרשימה שלי</Link>
        <NavLink className={linkClass} to="/about">אודות</NavLink>
      </nav>
    </div></header>
  );
}

export default Header;
