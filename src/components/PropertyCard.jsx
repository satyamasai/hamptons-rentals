import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa6";
import { FaRegBookmark, FaBookmark } from "react-icons/fa";
import { formatCurrency } from "../utils/formatters";

export default function PropertyCard({ property, isSaved, onToggleSaved }) {
  return (
    <article className="property-card">
      <Link to={`/property/${property.id}`} className="card-image">
        <img src={property.images[0]} alt={property.title} loading="lazy" />
        <span className="card-tag">{property.type}</span>
      </Link>
      <div className="card-body">
        <div className="card-title-row">
          <div>
            <h3>{property.title}</h3>
            <p>{property.location}</p>
          </div>
          <button
            className="save-btn"
            onClick={() => onToggleSaved(property.id)}
            aria-label="Save property"
          >
            {isSaved ? <FaBookmark /> : <FaRegBookmark />}
          </button>
        </div>
        <div className="card-meta">
          <span>{property.bedrooms} bd</span>
          <span>{property.bathrooms} ba</span>
          <span>{property.sqft.toLocaleString()} sq ft</span>
        </div>
        <div className="card-footer">
          <div className="rating">
            <FaStar /> {property.rating}
          </div>
          <div className="price">
            {formatCurrency(property.price)} <span>/ week</span>
          </div>
        </div>
      </div>
    </article>
  );
}
