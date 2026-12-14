import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const values = [
  ["Seasonal", "We take our cues from the season, choosing fresh blooms and foliage that feel just right for winter."],
  ["Thoughtful", "Every stem is placed by hand, and every finishing touch is chosen to make giving feel special."],
  ["Joyful", "We believe flowers make ordinary days brighter and Christmas gatherings feel even warmer."],
];

const About = () => (
  <>
    <Header />
    <main>
      <section className="page-hero">
        <div className="section-inner">
          <p className="eyebrow eyebrow-light">A little flower studio with a festive heart</p>
          <h1>Gathered by hand. Given with love.</h1>
          <p>Merry & Bloom is a seasonal floral studio celebrating winter flowers, thoughtful details and the joy of giving something beautiful.</p>
        </div>
      </section>

      <section className="section section-white">
        <div className="section-inner floral-story about-story">
          <div className="floral-story-copy">
            <p className="eyebrow">Our little story</p>
            <h2>Christmas feels brighter with flowers.</h2>
            <p>
              Our studio began with a simple idea: bring the beauty of a winter
              garden into the moments people share. We gather expressive blooms,
              fragrant evergreens and natural textures into bouquets made for
              the season.
            </p>
            <p>
              From a host's table to a doorstep surprise, each arrangement is
              designed to feel personal, generous and unmistakably Christmassy.
            </p>
            <Link to="/shop" className="text-link">Explore our winter bouquets <span aria-hidden="true">→</span></Link>
          </div>
          <div className="floral-story-image">
            <img
              src="https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=1200&q=85"
              alt="A seasonal bouquet arranged by hand"
              loading="lazy"
            />
            <span className="photo-stamp">A little<br />winter joy</span>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="section-inner">
          <div className="section-heading section-heading-centered">
            <div>
              <p className="eyebrow">The merry & bloom way</p>
              <h2>Our stems of thought</h2>
            </div>
            <p>Seasonal, thoughtful and full of heart: the little things we bring to every bouquet.</p>
          </div>
          <div className="value-grid">
            {values.map(([title, copy], index) => (
              <article className="value-card" key={title} style={{ "--card-index": index }}>
                <span className="value-sparkle" aria-hidden="true">✦</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default About;
