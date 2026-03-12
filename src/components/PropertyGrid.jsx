import PropertyCard from "./PropertyCard";

export default function PropertyGrid({ properties, savedIds, onToggleSaved }) {
  return (
    <div className="property-grid">
      {properties.map((property) => (
        <PropertyCard
          key={property.id}
          property={property}
          isSaved={savedIds.includes(property.id)}
          onToggleSaved={onToggleSaved}
        />
      ))}
    </div>
  );
}
