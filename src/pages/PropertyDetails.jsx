import { useParams, Link } from "react-router-dom";
import PropertyGallery from "../components/PropertyGallery";
import ReviewSection from "../components/ReviewSection";
import properties from "../data/properties";
import useSavedProperties from "../hooks/useSavedProperties";
import { formatCurrency } from "../utils/formatters";

export default function PropertyDetails() {
  const { id } = useParams();
  const property = properties.find((item) => item.id === id);
  const { savedIds, toggleSaved } = useSavedProperties();

  if (!property) {
    return (
      <div className="container page">
        <h2>Property not found</h2>
        <Link to="/search" className="text-link">
          Return to search
        </Link>
      </div>
    );
  }

  return (
    <div className="page property-page">
      <PropertyGallery images={property.images} />
      <div className="container property-details">
        <div className="property-main">
          <div className="property-header">
            <div>
              <p className="eyebrow">{property.location}</p>
              <h1>{property.title}</h1>
              <p>
                {property.bedrooms} bedrooms · {property.bathrooms} bathrooms ·
                {property.sqft.toLocaleString()} sq ft
              </p>
            </div>
            <button
              className="primary outline"
              onClick={() => toggleSaved(property.id)}
            >
              {savedIds.includes(property.id) ? "Saved" : "Save"}
            </button>
          </div>
          <p className="property-description">{property.description}</p>
          <div className="property-amenities">
            <h3>Amenities</h3>
            <ul>
              {property.amenities.map((amenity) => (
                <li key={amenity}>{amenity}</li>
              ))}
            </ul>
          </div>
          <div className="property-host">
            <h3>Hosted by {property.host.name}</h3>
            <p>{property.host.title}</p>
            <p>
              {property.reviews} curated reviews with a {property.rating} rating.
            </p>
          </div>
          <ReviewSection />
        </div>
        <aside className="property-sidebar">
          <div className="booking-card">
            <div>
              <p>Weekly rate</p>
              <h2>{formatCurrency(property.price)}</h2>
            </div>
            <div className="booking-grid">
              <div>
                <label>Check in</label>
                <input type="text" placeholder="Aug 12" />
              </div>
              <div>
                <label>Check out</label>
                <input type="text" placeholder="Aug 19" />
              </div>
            </div>
            <button className="primary">Book now</button>
            <p className="fine-print">
              Availability calendar is for demo purposes only.
            </p>
          </div>
          <div className="detail-card">
            <h3>Property Details</h3>
            <ul>
              <li>{property.bedrooms} Bedrooms</li>
              <li>{property.bathrooms} Bathrooms</li>
              <li>{property.sqft.toLocaleString()} Sq Ft</li>
              <li>{property.type}</li>
              <li>{property.location}, NY</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
