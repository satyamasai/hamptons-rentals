import PropertyGrid from "../components/PropertyGrid";
import properties from "../data/properties";
import useSavedProperties from "../hooks/useSavedProperties";

export default function Saved() {
  const { savedIds, toggleSaved } = useSavedProperties();
  const saved = properties.filter((property) => savedIds.includes(property.id));

  return (
    <div className="page container">
      <div className="section-header">
        <h2>Saved Properties</h2>
        <p>{saved.length} favorites</p>
      </div>
      {saved.length === 0 ? (
        <div className="empty-state">
          <h3>No saved homes yet</h3>
          <p>Tap the bookmark on any listing to create your collection.</p>
        </div>
      ) : (
        <PropertyGrid
          properties={saved}
          savedIds={savedIds}
          onToggleSaved={toggleSaved}
        />
      )}
    </div>
  );
}
