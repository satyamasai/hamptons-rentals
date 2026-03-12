import { useEffect, useMemo, useRef } from "react";
import mapboxgl from "mapbox-gl";
import { formatCurrency } from "../utils/formatters";

export default function MapView({ properties, activeId, onSelect }) {
  const mapContainer = useRef(null);
  const mapRef = useRef(null);
  const token = import.meta.env.VITE_MAPBOX_TOKEN;

  const bounds = useMemo(() => {
    const lats = properties.map((property) => property.coordinates.lat);
    const lngs = properties.map((property) => property.coordinates.lng);
    return {
      minLat: Math.min(...lats),
      maxLat: Math.max(...lats),
      minLng: Math.min(...lngs),
      maxLng: Math.max(...lngs),
    };
  }, [properties]);

  useEffect(() => {
    if (!token || !mapContainer.current) return;

    mapboxgl.accessToken = token;

    if (mapRef.current) {
      mapRef.current.remove();
    }

    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/light-v11",
      center: [-72.35, 40.94],
      zoom: 9.2,
    });

    mapRef.current = map;

    properties.forEach((property) => {
      const marker = document.createElement("button");
      marker.className = "map-marker";
      marker.innerText = "$" + Math.round(property.price / 1000) + "k";

      marker.addEventListener("click", () => onSelect(property.id));

      const popup = new mapboxgl.Popup({ offset: 16 }).setHTML(
        `<div class="map-popup">
          <img src="${property.images[0]}" alt="${property.title}" />
          <div>
            <h4>${property.title}</h4>
            <p>${property.location} · ${property.bedrooms} bd · ${property.bathrooms} ba</p>
            <strong>${formatCurrency(property.price)} / week</strong>
          </div>
        </div>`
      );

      new mapboxgl.Marker(marker)
        .setLngLat([property.coordinates.lng, property.coordinates.lat])
        .setPopup(popup)
        .addTo(map);
    });

    return () => map.remove();
  }, [properties, token, onSelect]);

  if (!token) {
    return (
      <div className="map-fallback">
        <div className="map-fallback-inner" ref={mapContainer}>
          {properties.map((property, index) => {
            const x =
              ((property.coordinates.lng - bounds.minLng) /
                (bounds.maxLng - bounds.minLng)) *
              100;
            const y =
              (1 -
                (property.coordinates.lat - bounds.minLat) /
                  (bounds.maxLat - bounds.minLat)) *
              100;

            return (
              <button
                key={property.id}
                className={
                  activeId === property.id
                    ? "map-marker active"
                    : "map-marker"
                }
                style={{ left: `${x}%`, top: `${y}%` }}
                onClick={() => onSelect(property.id)}
                title={property.title}
              >
                ${Math.round(property.price / 1000)}k
              </button>
            );
          })}
          <div className="map-overlay">
            <p>
              Add a Mapbox token in <code>.env</code> as
              <code>VITE_MAPBOX_TOKEN</code> to enable the live map.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return <div ref={mapContainer} className="map-view" />;
}
