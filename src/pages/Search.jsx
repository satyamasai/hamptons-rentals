import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import FilterSidebar from "../components/FilterSidebar";
import PropertyGrid from "../components/PropertyGrid";
import properties from "../data/properties";
import useSavedProperties from "../hooks/useSavedProperties";
import filterProperties from "../utils/filterProperties";

const defaultFilters = {
  location: "All",
  type: "All",
  bedrooms: 3,
  bathrooms: 2,
  minPrice: 9000,
  maxPrice: 22000,
  amenities: [],
};

export default function Search() {
  const { state } = useLocation();
  const [filters, setFilters] = useState(defaultFilters);
  const { savedIds, toggleSaved } = useSavedProperties();

  useEffect(() => {
    if (!state) return;
    setFilters((prev) => ({
      ...prev,
      location: state.location || prev.location,
      bedrooms: state.bedrooms || prev.bedrooms,
    }));
  }, [state]);

  const filtered = useMemo(
    () => filterProperties(properties, filters),
    [filters]
  );

  return (
    <div className="page search-page">
      <div className="container search-layout">
        <FilterSidebar filters={filters} setFilters={setFilters} />
        <section className="search-results">
          <div className="results-header">
            <div>
              <h2>Luxury Rentals</h2>
              <p>{filtered.length} properties available</p>
            </div>
            <button
              className="ghost"
              onClick={() => setFilters(defaultFilters)}
            >
              Reset filters
            </button>
          </div>
          {filtered.length === 0 ? (
            <div className="empty-state">
              <h3>No matches yet</h3>
              <p>Adjust your filters to explore more properties.</p>
            </div>
          ) : (
            <PropertyGrid
              properties={filtered}
              savedIds={savedIds}
              onToggleSaved={toggleSaved}
            />
          )}
        </section>
      </div>
    </div>
  );
}
