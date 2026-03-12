export default function filterProperties(properties, filters) {
  return properties.filter((property) => {
    const matchesLocation =
      filters.location === "All" || property.location === filters.location;
    const matchesType =
      filters.type === "All" || property.type === filters.type;
    const matchesBedrooms = property.bedrooms >= filters.bedrooms;
    const matchesBathrooms = property.bathrooms >= filters.bathrooms;
    const matchesPrice =
      property.price >= filters.minPrice && property.price <= filters.maxPrice;
    const matchesAmenities = filters.amenities.every((amenity) =>
      property.amenities.includes(amenity)
    );

    return (
      matchesLocation &&
      matchesType &&
      matchesBedrooms &&
      matchesBathrooms &&
      matchesPrice &&
      matchesAmenities
    );
  });
}
