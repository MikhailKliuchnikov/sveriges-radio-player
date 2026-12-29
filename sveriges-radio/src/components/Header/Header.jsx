import { Link, NavLink, useLocation } from "react-router-dom";
import Icon from "../Icon/Icon";

export default function Header() {
  const { pathname } = useLocation();
  const onChannels = pathname === "/" || pathname.startsWith("/channels");

  return (
    <header className="app-header">
      <Link to="/" className="brand">
        <span className="brand-mark">
          <Icon name="play" />
        </span>
        <span className="brand-name">Radio player</span>
      </Link>
      <nav className="top-nav">
        <NavLink to="/" className={onChannels ? "active" : ""}>
          Channels
        </NavLink>
        <NavLink to="/programs">Programs</NavLink>
        <NavLink to="/favorites">Favorites</NavLink>
      </nav>
    </header>
  );
}
