import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Contact = () => (
  <>
    <Header />
    <main>
      <section className="page-hero">
        <div className="section-inner">
          <p className="eyebrow eyebrow-light">A note from you would make our day</p>
          <h1>Say hello, share a story.</h1>
          <p>Have a favorite tradition, a Christmas memory or a little thought about the season? We would love to hear it.</p>
        </div>
      </section>
      <section className="section section-cream">
        <div className="section-inner contact-layout">
          <div className="contact-copy">
            <p className="eyebrow">A little correspondence</p>
            <h2>There is always room for one more story.</h2>
            <p>
              Christmas means something different to everyone. Send us a note
              about a tradition you treasure, a memory you carry, or simply
              what makes this time of year feel special to you.
            </p>
            <p>
              This is a little frontend-only holiday project, so there is no
              message form or mailing list behind the page. You can still get
              in touch by email.
            </p>
            <Link to="/about" className="text-link">Read a little Christmas history <span aria-hidden="true">→</span></Link>
          </div>
          <aside className="contact-card">
            <h3>Send a little note</h3>
            <p>We would be delighted to read your Christmas story.</p>
            <div className="contact-detail">
              <span>Email</span>
              <a href="mailto:hello@christmasandco.example">hello@christmasandco.example</a>
            </div>
            <div className="contact-detail">
              <span>Good things to share</span>
              <strong>Traditions · Memories · Seasonal cheer</strong>
            </div>
          </aside>
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default Contact;
