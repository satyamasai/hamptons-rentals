const LOCATIONS = [
  "All",
  "Southampton",
  "Montauk",
  "Sag Harbor",
  "East Hampton",
  "Bridgehampton",
  "Water Mill",
  "Sagaponack",
  "Wainscott",
  "Amagansett",
  "Shelter Island",
  "Westhampton",
  "Quogue",
  "Napeague",
  "North Sea",
  "Springs",
];

const TYPES = ["All", "Villa", "Estate", "House", "Beach House", "Farmhouse", "Lodge", "Manor", "Loft", "Cottage", "Retreat", "Compound"];

const AMENITIES = ["Pool", "Waterfront", "Pet Friendly", "WiFi", "Parking", "Gym", "Chef Kitchen", "Hot Tub", "Sauna", "Tennis Court", "Fireplace"];

export default function FilterSidebar({ filters, setFilters }) {
  const toggleAmenity = (amenity) => {
    setFilters((prev) => {
      const exists = prev.amenities.includes(amenity);
      return {
        ...prev,
        amenities: exists
          ? prev.amenities.filter((item) => item !== amenity)
          : [...prev.amenities, amenity],
      };
    });
  };

  return (
    <aside className="filter-sidebar">
      <h2>Refine Search</h2>
      <label>
        <span>Location</span>
        <select
          value={filters.location}
          onChange={(event) =>
            setFilters((prev) => ({ ...prev, location: event.target.value }))
          }
        >
          {LOCATIONS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span>Property Type</span>
        <select
          value={filters.type}
          onChange={(event) =>
            setFilters((prev) => ({ ...prev, type: event.target.value }))
          }
        >
          {TYPES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
      <div className="range-group">
        <div>
          <span>Min Price</span>
          <input
            type="range"
            min="6000"
            max="26000"
            step="500"
            value={filters.minPrice}
            onChange={(event) =>
              setFilters((prev) => ({
                ...prev,
                minPrice: Number(event.target.value),
              }))
            }
          />
          <div className="range-value">${filters.minPrice.toLocaleString()}</div>
        </div>
        <div>
          <span>Max Price</span>
          <input
            type="range"
            min="6000"
            max="26000"
            step="500"
            value={filters.maxPrice}
            onChange={(event) =>
              setFilters((prev) => ({
                ...prev,
                maxPrice: Number(event.target.value),
              }))
            }
          />
          <div className="range-value">${filters.maxPrice.toLocaleString()}</div>
        </div>
      </div>
      <label>
        <span>Bedrooms</span>
        <select
          value={filters.bedrooms}
          onChange={(event) =>
            setFilters((prev) => ({
              ...prev,
              bedrooms: Number(event.target.value),
            }))
          }
        >
          {[1, 2, 3, 4, 5, 6, 7].map((count) => (
            <option key={count} value={count}>
              {count}+ Beds
            </option>
          ))}
        </select>
      </label>
      <label>
        <span>Bathrooms</span>
        <select
          value={filters.bathrooms}
          onChange={(event) =>
            setFilters((prev) => ({
              ...prev,
              bathrooms: Number(event.target.value),
            }))
          }
        >
          {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => (
            <option key={count} value={count}>
              {count}+ Baths
            </option>
          ))}
        </select>
      </label>
      <div className="amenities">
        <span>Amenities</span>
        <div className="amenities-grid">
          {AMENITIES.map((amenity) => (
            <label key={amenity} className="checkbox">
              <input
                type="checkbox"
                checked={filters.amenities.includes(amenity)}
                onChange={() => toggleAmenity(amenity)}
              />
              {amenity}
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}
