import Header from "../components/Header";
import Footer from "../components/Footer";
import BouquetCard from "../components/BouquetCard";
import bouquets from "../data/bouquets";

const Shop = () => (
  <>
    <Header />
    <main>
      <section className="page-hero">
        <div className="section-inner">
          <p className="eyebrow eyebrow-light">The merry & bloom winter edit</p>
          <h1>Christmas, in bloom.</h1>
          <p>Meet the hand-tied bouquets bringing winter flowers, festive foliage and a little joy to the season.</p>
        </div>
      </section>

      <section className="section section-cream">
        <div className="section-inner">
          <div className="collection-intro">
            <div>
              <p className="eyebrow">The holiday collection</p>
              <h2>Made for merry moments</h2>
            </div>
            <p>Every bouquet is a seasonal design, gathered with care and finished with a festive touch. Flower varieties may change with the season.</p>
          </div>
          <div className="bouquet-grid bouquet-grid-shop">
            {bouquets.map((bouquet, index) => (
              <BouquetCard key={bouquet.name} bouquet={bouquet} index={index} />
            ))}
          </div>
          <p className="collection-footnote">Seasonal designs shown for inspiration. Final stems may vary with availability.</p>
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default Shop;
