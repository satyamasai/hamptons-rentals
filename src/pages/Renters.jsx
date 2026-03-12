import { Link } from "react-router-dom";

export default function Renters() {
  return (
    <div className="page renters-page">
      <section className="hero-strip">
        <div className="container">
          <p className="eyebrow">For Renters</p>
          <h1>Luxury escapes with concierge-level ease.</h1>
          <p>
            Every home is vetted by our local team and curated for elevated
            comfort, privacy, and location.
          </p>
          <Link to="/search" className="primary">
            Start your search
          </Link>
        </div>
      </section>
      <section className="container section split-grid">
        <div>
          <h2>Luxury vacation homes</h2>
          <p>
            Choose from waterfront estates, modern beach houses, and secluded
            villas designed for discerning travelers.
          </p>
        </div>
        <div>
          <h2>Flexible rentals</h2>
          <p>
            Weekly and seasonal stays with tailored itineraries, from private
            chefs to yacht charters.
          </p>
        </div>
        <div>
          <h2>Verified listings</h2>
          <p>
            Every property is inspected, photographed, and maintained by our
            hospitality team.
          </p>
        </div>
        <div>
          <h2>Easy booking</h2>
          <p>
            Transparent pricing, instant concierge support, and secure payment
            processing.
          </p>
        </div>
      </section>
      <section className="cta-section">
        <div className="container cta-content">
          <div>
            <h2>Reserve your Hamptons season in minutes.</h2>
            <p>Our team will design a bespoke stay around your calendar.</p>
          </div>
          <Link to="/search" className="primary">
            Explore homes
          </Link>
        </div>
      </section>
    </div>
  );
}
