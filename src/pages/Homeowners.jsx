export default function Homeowners() {
  return (
    <div className="page homeowners-page">
      <section className="hero-strip alt">
        <div className="container">
          <p className="eyebrow">For Homeowners</p>
          <h1>White-glove management for exceptional properties.</h1>
          <p>
            Our marketing, pricing intelligence, and service teams maximize your
            seasonal revenue without the operational lift.
          </p>
        </div>
      </section>
      <section className="container section split-grid">
        <div>
          <h2>Why list with us</h2>
          <p>
            We curate a discreet network of trusted renters, global marketing
            partnerships, and premium editorial placements.
          </p>
        </div>
        <div>
          <h2>Revenue potential</h2>
          <p>
            Dynamic pricing guidance, seasonal forecasting, and luxury add-ons
            help unlock higher weekly rates.
          </p>
        </div>
        <div>
          <h2>Property management services</h2>
          <p>
            In-house design, housekeeping, and maintenance teams protect every
            detail of your investment.
          </p>
        </div>
        <div>
          <h2>Easy onboarding</h2>
          <p>
            From onboarding inspections to photography and listing copy, we
            launch within two weeks.
          </p>
        </div>
      </section>
      <section className="container section">
        <div className="form-card">
          <h2>Request a private consultation</h2>
          <form className="contact-form">
            <label>
              Full name
              <input type="text" placeholder="Avery Reynolds" />
            </label>
            <label>
              Email address
              <input type="email" placeholder="avery@email.com" />
            </label>
            <label>
              Property location
              <input type="text" placeholder="Sag Harbor" />
            </label>
            <label>
              Tell us about your home
              <textarea rows="4" placeholder="Bedrooms, amenities, desired dates" />
            </label>
            <button className="primary" type="submit">
              Submit inquiry
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
