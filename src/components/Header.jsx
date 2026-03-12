import { NavLink, Link } from "react-router-dom";
import { FaRegBookmark } from "react-icons/fa6";
import useSavedProperties from "../hooks/useSavedProperties";

export default function Header() {
  const { savedIds } = useSavedProperties();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          <span>Harbor</span> &amp; <span>Haven</span>
        </Link>
        <nav className="nav-links">
          <NavLink to="/search">Search</NavLink>
          <NavLink to="/map">Map View</NavLink>
          <NavLink to="/renters">Renters</NavLink>
          <NavLink to="/homeowners">Homeowners</NavLink>
        </nav>
        <Link to="/saved" className="saved-link">
          <FaRegBookmark />
          <span>Saved</span>
          <span className="saved-count">{savedIds.length}</span>
        </Link>
      </div>
    </header>
  );
}
