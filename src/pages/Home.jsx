import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BouquetCard from "../components/BouquetCard";
import CountdownUnlock from "../components/CountdownUnlock";
import bouquets from "../data/bouquets";

const Home = () => (
  <>
    <Header />
    <main>
      <section className="hero bouquet-hero">
        <div className="hero-content">
          <p className="eyebrow eyebrow-light">The Christmas flower edit · 2026</p>
          <h1>Make it a<br /><em>floral</em> Christmas.</h1>
          <p className="hero-copy">
            Gather the season in a hand-tied bouquet. Thoughtful winter blooms,
            fragrant evergreens and all the magic of Christmas, made to give.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="button">Explore the bouquets <span aria-hidden="true">↗</span></Link>
            <Link to="/about" className="button button-outline">Meet our little studio</Link>
          </div>
          <div className="hero-note">Seasonal flowers, gathered with a little extra Christmas magic.</div>
        </div>
      </section>

      <CountdownUnlock />

      <section className="section section-white">
        <div className="section-inner">
          <div className="section-heading">
            <div>
              <p className="eyebrow">From our winter flower table</p>
              <h2>Christmas bouquets</h2>
            </div>
            <p>Evergreen textures, winter whites and a little festive red. Find the flowers that feel like your kind of Christmas.</p>
          </div>
          <div className="bouquet-grid">
            {bouquets.slice(0, 3).map((bouquet, index) => (
              <BouquetCard key={bouquet.name} bouquet={bouquet} index={index} />
            ))}
          </div>
          <Link to="/shop" className="text-link">View the full Christmas collection <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="section section-cream">
        <div className="section-inner floral-story">
          <div className="floral-story-image">
            <img
              src="https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=1200&q=85"
              alt="A carefully gathered bouquet of seasonal flowers"
              loading="lazy"
            />
            <span className="photo-stamp">Gathered<br />with love</span>
          </div>
          <div className="floral-story-copy">
            <p className="eyebrow">A little more meaning in every stem</p>
            <h2>Flowers for the moments that bring us together.</h2>
            <p>
              We make seasonal bouquets for Christmas tables, thoughtful
              visits and all the little moments worth celebrating. Each design
              brings together beautiful blooms and the greenery of the season.
            </p>
            <Link to="/about" className="text-link">A little about our studio <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="season-banner">
        <div className="season-banner-inner">
          <p className="eyebrow eyebrow-light">Wrapped in winter wonder</p>
          <h2>Bring home a little Christmas bloom.</h2>
          <Link to="/shop" className="button">Browse the collection <span aria-hidden="true">→</span></Link>
          <span className="season-banner-sparkle" aria-hidden="true">✦</span>
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default Home;
