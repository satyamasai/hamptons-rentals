import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaMagnifyingGlass, FaLocationDot } from "react-icons/fa6";

const LOCATIONS = [
  "All",
  "Southampton",
  "Montauk",
  "Sag Harbor",
  "East Hampton",
  "Bridgehampton",
  "Water Mill",
  "Sagaponack",
];

export default function HeroSearchBar({ compact = false }) {
  const navigate = useNavigate();
  const [location, setLocation] = useState("All");
  const [bedrooms, setBedrooms] = useState(3);

  const subtitle = useMemo(
    () =>
      compact
        ? "Curated stays across the Hamptons."
        : "Discover architecturally stunning rentals and coastal estates across the Hamptons.",
    [compact]
  );

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate("/search", { state: { location, bedrooms } });
  };

  return (
    <section className={compact ? "hero-search compact" : "hero-search"}>
      <div className="hero-overlay" />
      <div className="container hero-content">
        <div className="hero-copy">
          <p className="eyebrow">Luxury Rentals</p>
          <h1>Hamptons living, perfectly tailored.</h1>
          <p className="subtext">{subtitle}</p>
        </div>
        <form className="search-card" onSubmit={handleSubmit}>
          <label>
            <span>Location</span>
            <div className="input-icon">
              <FaLocationDot />
              <select
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              >
                {LOCATIONS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </label>
          <label>
            <span>Bedrooms</span>
            <select
              value={bedrooms}
              onChange={(event) => setBedrooms(Number(event.target.value))}
            >
              {[1, 2, 3, 4, 5, 6].map((count) => (
                <option key={count} value={count}>
                  {count}+ Beds
                </option>
              ))}
            </select>
          </label>
          <button className="primary" type="submit">
            <FaMagnifyingGlass />
            Explore Homes
          </button>
        </form>
      </div>
    </section>
  );
}
