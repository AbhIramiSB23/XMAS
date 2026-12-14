import { Link, NavLink } from "react-router-dom";

const Header = () => (
  <header className="site-header">
    <div className="header-inner">
      <Link to="/" className="brand" aria-label="Merry and Bloom, home">
        <span className="brand-mark" aria-hidden="true">✿</span>
        <span>Merry <span>& Bloom</span></span>
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/shop">Bouquets</NavLink>
        <NavLink to="/about">Our story</NavLink>
        <NavLink to="/cart">Flower care</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
      <Link to="/shop" className="header-cta">Christmas edit <span aria-hidden="true">↗</span></Link>
    </div>
  </header>
);

export default Header;
