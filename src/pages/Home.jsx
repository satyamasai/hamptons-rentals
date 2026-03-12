import { Link } from "react-router-dom";
import HeroSearchBar from "../components/HeroSearchBar";
import PropertyGrid from "../components/PropertyGrid";
import properties from "../data/properties";
import useSavedProperties from "../hooks/useSavedProperties";

const locations = [
  {
    name: "Southampton",
    description: "Iconic estates and oceanfront elegance.",
  },
  {
    name: "Montauk",
    description: "Surf culture with luxury seclusion.",
  },
  {
    name: "Sag Harbor",
    description: "Historic harbor charm meets modern design.",
  },
  {
    name: "East Hampton",
    description: "Timeless shingle homes and pristine beaches.",
  },
];

export default function Home() {
  const { savedIds, toggleSaved } = useSavedProperties();
  const featured = properties.slice(0, 6);

  return (
    <div className="page">
      <HeroSearchBar />
      <section className="container section">
        <div className="section-header">
          <h2>Featured Listings</h2>
          <Link to="/search" className="text-link">
            View all listings
          </Link>
        </div>
        <PropertyGrid
          properties={featured}
          savedIds={savedIds}
          onToggleSaved={toggleSaved}
        />
      </section>
      <section className="container section">
        <div className="section-header">
          <h2>Popular Hamptons Locations</h2>
          <p>Curated neighborhoods with distinctive coastal character.</p>
        </div>
        <div className="location-grid">
          {locations.map((item) => (
            <div key={item.name} className="location-card">
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <Link to="/search" className="text-link">
                Explore homes
              </Link>
            </div>
          ))}
        </div>
      </section>
      <section className="cta-section">
        <div className="container cta-content">
          <div>
            <h2>List your luxury property with confidence.</h2>
            <p>
              Our white-glove marketing and vetted renter network deliver
              exceptional seasonal performance.
            </p>
          </div>
          <Link to="/homeowners" className="primary">
            Partner with us
          </Link>
        </div>
      </section>
    </div>
  );
}
