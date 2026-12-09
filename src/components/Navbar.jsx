import { NavLink } from "react-router";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <span className="logo">Table&amp;Co</span>
        <nav>
          <NavLink to="/" end>Restaurants</NavLink>
          <NavLink to="/ajouter">Ajouter</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </div>
    </header>
  );
}