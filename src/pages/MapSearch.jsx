import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import MapView from "../components/MapView";
import properties from "../data/properties";
import useSavedProperties from "../hooks/useSavedProperties";
import filterProperties from "../utils/filterProperties";
import { formatCurrency } from "../utils/formatters";

const defaultFilters = {
  location: "All",
  type: "All",
  bedrooms: 2,
  bathrooms: 2,
  minPrice: 8000,
  maxPrice: 26000,
  amenities: [],
};

export default function MapSearch() {
  const [filters] = useState(defaultFilters);
  const [activeId, setActiveId] = useState(null);
  const { savedIds, toggleSaved } = useSavedProperties();

  const filtered = useMemo(
    () => filterProperties(properties, filters),
    [filters]
  );

  return (
    <div className="page map-page">
      <div className="map-layout">
        <section className="map-list">
          <div className="map-list-header">
            <h2>Map Search</h2>
            <p>{filtered.length} luxury stays</p>
          </div>
          <div className="map-listings">
            {filtered.map((property) => (
              <article
                key={property.id}
                className={
                  activeId === property.id
                    ? "map-card active"
                    : "map-card"
                }
                onMouseEnter={() => setActiveId(property.id)}
              >
                <img src={property.images[0]} alt={property.title} />
                <div>
                  <div className="map-card-header">
                    <h3>{property.title}</h3>
                    <button
                      className="save-btn"
                      onClick={() => toggleSaved(property.id)}
                    >
                      {savedIds.includes(property.id) ? "Saved" : "Save"}
                    </button>
                  </div>
                  <p>
                    {property.location} · {property.bedrooms} bd ·
                    {property.bathrooms} ba
                  </p>
                  <div className="map-card-footer">
                    <span>{formatCurrency(property.price)} / week</span>
                    <Link to={`/property/${property.id}`} className="text-link">
                      View details
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="map-panel">
          <MapView
            properties={filtered}
            activeId={activeId}
            onSelect={setActiveId}
          />
        </section>
      </div>
    </div>
  );
}
