import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const careSteps = [
  ["01", "Trim the stems", "Snip the ends at an angle with clean scissors before placing your bouquet in water."],
  ["02", "Find a fresh vase", "Fill a clean vase with cool water and keep leaves above the waterline."],
  ["03", "Keep blooms cosy", "Choose a cool spot away from direct heat, radiators and bright afternoon sun."],
  ["04", "Refresh and enjoy", "Change the water every couple of days and remove any fading stems as you go."],
];

const Cart = () => (
  <>
    <Header />
    <main>
      <section className="page-hero">
        <div className="section-inner">
          <p className="eyebrow eyebrow-light">A little love for your flowers</p>
          <h1>Keep the Christmas blooms lovely.</h1>
          <p>A few simple steps help your hand-tied bouquet stay fresh and bright throughout the festive season.</p>
        </div>
      </section>

      <section className="section section-white">
        <div className="section-inner">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A fresh start</p>
              <h2>Unwrap. Arrange. Enjoy.</h2>
            </div>
            <p>Let the stems settle into their new home, then enjoy a little piece of the winter garden.</p>
          </div>
          <div className="care-layout">
            <div className="care-list">
              {careSteps.map(([number, title, copy], index) => (
                <article className="care-step" key={number} style={{ "--card-index": index }}>
                  <span>{number}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="care-photo">
              <img
                src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1000&q=85"
                alt="Fresh flowers gathered in a vase"
                loading="lazy"
              />
              <span className="care-photo-note">A little water, a little love.</span>
            </div>
          </div>
          <Link to="/shop" className="text-link">Back to the Christmas bouquets <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default Cart;
