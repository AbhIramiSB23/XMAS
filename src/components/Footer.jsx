import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="footer">
    <div className="footer-inner">
      <div className="footer-top">
        <div>
          <Link to="/" className="brand">
            <span className="brand-mark" aria-hidden="true">✿</span>
            <span>Merry <span>& Bloom</span></span>
          </Link>
          <p className="footer-copy">
            Hand-tied winter bouquets and festive flowers, gathered with love
            for all the moments that bring us together.
          </p>
        </div>
        <div>
          <h3>Explore</h3>
          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/shop">Christmas bouquets</Link>
            <Link to="/about">Our story</Link>
          </div>
        </div>
        <div>
          <h3>A little help</h3>
          <div className="footer-links">
            <Link to="/cart">Flower care</Link>
            <Link to="/contact">Contact the studio</Link>
            <span>Made for a merry little Christmas</span>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Merry & Bloom</span>
        <span>Seasonal flowers, thoughtfully gathered.</span>
      </div>
    </div>
  </footer>
);

export default Footer;
