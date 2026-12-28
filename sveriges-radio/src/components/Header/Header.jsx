import { NavLink, useLocation } from "react-router-dom";

export default function Header() {
  const { pathname } = useLocation();
  const onChannels = pathname === "/" || pathname.startsWith("/channels");

  return (
    <header className="app-header">
      <nav className="top-nav">
        <NavLink to="/" className={onChannels ? "active" : ""}>
          Channels
        </NavLink>
        <NavLink to="/programs" className={({ isActive }) => (isActive ? "active" : "")}>
          Programs
        </NavLink>
        <NavLink to="/favorites" className={({ isActive }) => (isActive ? "active" : "")}>
          Favorites
        </NavLink>
      </nav>
    </header>
  );
}
