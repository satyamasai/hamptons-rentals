const properties = [
  {
    id: "harbor-001",
    title: "Oceanfront Glass Villa",
    location: "Southampton",
    price: 22000,
    bedrooms: 6,
    bathrooms: 7,
    rating: 4.9,
    type: "Villa",
    sqft: 7200,
    description:
      "A sculptural beachfront retreat with floor-to-ceiling views, private dunes, and a sunset terrace built for entertaining.",
    amenities: ["Pool", "Waterfront", "WiFi", "Parking", "Chef Kitchen"],
    images: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?auto=format&fit=crop&w=1600&q=80"
    ],
    coordinates: { lat: 40.8846, lng: -72.3895 },
    host: { name: "Evelyn Hart", title: "Premier Host" },
    reviews: 32
  },
  {
    id: "harbor-002",
    title: "Dune Line Modern Estate",
    location: "East Hampton",
    price: 18500,
    bedrooms: 5,
    bathrooms: 6,
    rating: 4.8,
    type: "Estate",
    sqft: 6400,
    description:
      "Clean lines, warm woods, and a resort-style pool overlooking protected dunes and coastal gardens.",
    amenities: ["Pool", "Pet Friendly", "WiFi", "Parking", "Gym"],
    images: [
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80"
    ],
    coordinates: { lat: 40.9634, lng: -72.1848 },
    host: { name: "Miles Carter", title: "Estate Curator" },
    reviews: 21
  },
  {
    id: "harbor-003",
    title: "Sag Harbor Heritage Manor",
    location: "Sag Harbor",
    price: 14800,
    bedrooms: 5,
    bathrooms: 5,
    rating: 4.7,
    type: "Manor",
    sqft: 5200,
    description:
      "A restored historic manor with wraparound porches, a rose garden, and a private heated pool.",
    amenities: ["Pool", "WiFi", "Parking", "Fireplace", "Chef Kitchen"],
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1489171078254-c3365d6e359f?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80"
    ],
    coordinates: { lat: 40.9944, lng: -72.2929 },
    host: { name: "Camille Rhodes", title: "Historic Host" },
    reviews: 18
  },
  {
    id: "harbor-004",
    title: "Montauk Cliffside Retreat",
    location: "Montauk",
    price: 16500,
    bedrooms: 4,
    bathrooms: 4,
    rating: 4.8,
    type: "Retreat",
    sqft: 4100,
    description:
      "Perched above the Atlantic with panoramic decks, minimalist interiors, and a glass-front infinity spa.",
    amenities: ["Waterfront", "WiFi", "Parking", "Hot Tub"],
    images: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1600&q=80"
    ],
    coordinates: { lat: 41.0359, lng: -71.9545 },
    host: { name: "Oliver James", title: "Coastal Host" },
    reviews: 27
  },
  {
    id: "harbor-005",
    title: "Private Bay Point House",
    location: "Amagansett",
    price: 13200,
    bedrooms: 4,
    bathrooms: 4,
    rating: 4.6,
    type: "House",
    sqft: 3600,
    description:
      "Chic bayfront living with a private dock, firepit lounge, and airy open-plan interiors.",
    amenities: ["Waterfront", "Pet Friendly", "WiFi", "Parking"],
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1475855581690-80accde3ae2b?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1472220625704-91e1462799b2?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1600&q=80"
    ],
    coordinates: { lat: 40.9912, lng: -72.1439 },
    host: { name: "Avery Lang", title: "Bayfront Host" },
    reviews: 15
  },
  {
    id: "harbor-006",
    title: "Bridgehampton Courtyard Villa",
    location: "Bridgehampton",
    price: 21000,
    bedrooms: 7,
    bathrooms: 8,
    rating: 4.9,
    type: "Villa",
    sqft: 8400,
    description:
      "Mediterranean-inspired estate with a grand courtyard, lap pool, and designer-appointed suites.",
    amenities: ["Pool", "WiFi", "Parking", "Gym", "Chef Kitchen"],
    images: [
      "https://images.unsplash.com/photo-1464146072230-91cabc968266?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1489171078254-c3365d6e359f?auto=format&fit=crop&w=1600&q=80"
    ],
    coordinates: { lat: 40.9373, lng: -72.3006 },
    host: { name: "Scarlett Ray", title: "Luxury Host" },
    reviews: 29
  },
  {
    id: "harbor-007",
    title: "Shelter Island Modern Farm",
    location: "Shelter Island",
    price: 11800,
    bedrooms: 4,
    bathrooms: 4,
    rating: 4.5,
    type: "Farmhouse",
    sqft: 3400,
    description:
      "Minimal farmhouse aesthetic with orchard views, cedar sauna, and a serene pool terrace.",
    amenities: ["Pool", "WiFi", "Parking", "Sauna"],
    images: [
      "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1600&q=80"
    ],
    coordinates: { lat: 41.0684, lng: -72.3387 },
    host: { name: "Riley Brooks", title: "Island Host" },
    reviews: 12
  },
  {
    id: "harbor-008",
    title: "Wainscott Coastal Compound",
    location: "Wainscott",
    price: 19500,
    bedrooms: 6,
    bathrooms: 7,
    rating: 4.8,
    type: "Compound",
    sqft: 7600,
    description:
      "Two-structure compound with guest cottage, rolling lawns, and a spa-grade pool pavilion.",
    amenities: ["Pool", "Pet Friendly", "WiFi", "Parking", "Gym"],
    images: [
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80"
    ],
    coordinates: { lat: 40.9369, lng: -72.2553 },
    host: { name: "Noah Sterling", title: "Compound Host" },
    reviews: 19
  },
  {
    id: "harbor-009",
    title: "Georgica Beach House",
    location: "East Hampton",
    price: 24000,
    bedrooms: 7,
    bathrooms: 8,
    rating: 5.0,
    type: "Beach House",
    sqft: 8800,
    description:
      "Direct access to Georgica Beach with private cabanas, designer lounge spaces, and a full wellness studio.",
    amenities: ["Waterfront", "Pool", "WiFi", "Parking", "Gym"],
    images: [
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?auto=format&fit=crop&w=1600&q=80"
    ],
    coordinates: { lat: 40.9521, lng: -72.1937 },
    host: { name: "Sophie Lane", title: "Elite Host" },
    reviews: 41
  },
  {
    id: "harbor-010",
    title: "Napeague Dune House",
    location: "Napeague",
    price: 9800,
    bedrooms: 3,
    bathrooms: 3,
    rating: 4.4,
    type: "House",
    sqft: 2800,
    description:
      "A tranquil dune-side escape with open-concept living and expansive decks for stargazing.",
    amenities: ["Pet Friendly", "WiFi", "Parking", "Fireplace"],
    images: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1472220625704-91e1462799b2?auto=format&fit=crop&w=1600&q=80"
    ],
    coordinates: { lat: 40.9906, lng: -72.0855 },
    host: { name: "Lena Webb", title: "Dune Host" },
    reviews: 10
  },
  {
    id: "harbor-011",
    title: "Quogue Marsh Estate",
    location: "Quogue",
    price: 14200,
    bedrooms: 5,
    bathrooms: 6,
    rating: 4.6,
    type: "Estate",
    sqft: 5900,
    description:
      "Elegant estate overlooking the marshlands with a saltwater pool and refined interiors.",
    amenities: ["Pool", "WiFi", "Parking", "Chef Kitchen"],
    images: [
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1600&q=80"
    ],
    coordinates: { lat: 40.8279, lng: -72.5996 },
    host: { name: "Harper Stone", title: "Estate Host" },
    reviews: 14
  },
  {
    id: "harbor-012",
    title: "Westhampton Reserve",
    location: "Westhampton",
    price: 12600,
    bedrooms: 4,
    bathrooms: 5,
    rating: 4.5,
    type: "House",
    sqft: 4100,
    description:
      "Quiet reserve with curated art, a yoga lawn, and seamless indoor-outdoor living.",
    amenities: ["Pool", "WiFi", "Parking", "Pet Friendly"],
    images: [
      "https://images.unsplash.com/photo-1475855581690-80accde3ae2b?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1600&q=80"
    ],
    coordinates: { lat: 40.8242, lng: -72.6662 },
    host: { name: "Julian Park", title: "Reserve Host" },
    reviews: 16
  },
  {
    id: "harbor-013",
    title: "North Haven Coastal Loft",
    location: "Sag Harbor",
    price: 10800,
    bedrooms: 3,
    bathrooms: 3,
    rating: 4.4,
    type: "Loft",
    sqft: 2600,
    description:
      "Designer loft with a rooftop deck, private cinema room, and sweeping harbor vistas.",
    amenities: ["WiFi", "Parking", "Pet Friendly"],
    images: [
      "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1600&q=80"
    ],
    coordinates: { lat: 40.9978, lng: -72.2976 },
    host: { name: "Jordan Quinn", title: "Design Host" },
    reviews: 9
  },
  {
    id: "harbor-014",
    title: "Water Mill Orchard Estate",
    location: "Water Mill",
    price: 17800,
    bedrooms: 6,
    bathrooms: 7,
    rating: 4.8,
    type: "Estate",
    sqft: 7000,
    description:
      "Classic shingle-style estate on manicured grounds with orchard views and a tennis court.",
    amenities: ["Pool", "WiFi", "Parking", "Tennis Court"],
    images: [
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1475855581690-80accde3ae2b?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80"
    ],
    coordinates: { lat: 40.9184, lng: -72.3506 },
    host: { name: "Vivian Cole", title: "Estate Host" },
    reviews: 24
  },
  {
    id: "harbor-015",
    title: "Montauk Surf Lodge",
    location: "Montauk",
    price: 11600,
    bedrooms: 4,
    bathrooms: 3,
    rating: 4.5,
    type: "Lodge",
    sqft: 3100,
    description:
      "Relaxed luxury with surf-inspired interiors, a cedar hot tub, and a fireside lounge.",
    amenities: ["WiFi", "Parking", "Pet Friendly", "Hot Tub"],
    images: [
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1600&q=80"
    ],
    coordinates: { lat: 41.0476, lng: -71.9597 },
    host: { name: "Parker Lane", title: "Surf Host" },
    reviews: 13
  },
  {
    id: "harbor-016",
    title: "Southampton Rose House",
    location: "Southampton",
    price: 15400,
    bedrooms: 5,
    bathrooms: 5,
    rating: 4.7,
    type: "House",
    sqft: 5200,
    description:
      "Garden-lined estate with a European kitchen, pool house, and private cinema lounge.",
    amenities: ["Pool", "WiFi", "Parking", "Chef Kitchen"],
    images: [
      "https://images.unsplash.com/photo-1489171078254-c3365d6e359f?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1600&q=80"
    ],
    coordinates: { lat: 40.8847, lng: -72.3892 },
    host: { name: "Talia Reed", title: "Premier Host" },
    reviews: 22
  },
  {
    id: "harbor-017",
    title: "East Hampton Modern Farmhouse",
    location: "East Hampton",
    price: 16800,
    bedrooms: 5,
    bathrooms: 6,
    rating: 4.8,
    type: "Farmhouse",
    sqft: 6100,
    description:
      "Light-filled modern farmhouse with a wraparound porch and a resort style pool deck.",
    amenities: ["Pool", "WiFi", "Parking", "Pet Friendly"],
    images: [
      "https://images.unsplash.com/photo-1464146072230-91cabc968266?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1600&q=80"
    ],
    coordinates: { lat: 40.9739, lng: -72.1847 },
    host: { name: "Elliot Gray", title: "Farm Host" },
    reviews: 17
  },
  {
    id: "harbor-018",
    title: "Sagaponack Horizon Estate",
    location: "Sagaponack",
    price: 26000,
    bedrooms: 8,
    bathrooms: 9,
    rating: 5.0,
    type: "Estate",
    sqft: 9800,
    description:
      "Ultra-luxury estate with panoramic farm views, a guest wing, and a full wellness spa.",
    amenities: ["Pool", "WiFi", "Parking", "Gym", "Chef Kitchen"],
    images: [
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1489171078254-c3365d6e359f?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1600&q=80"
    ],
    coordinates: { lat: 40.9293, lng: -72.2785 },
    host: { name: "Amelia Fox", title: "Signature Host" },
    reviews: 37
  },
  {
    id: "harbor-019",
    title: "North Sea Marina House",
    location: "North Sea",
    price: 10200,
    bedrooms: 3,
    bathrooms: 3,
    rating: 4.3,
    type: "House",
    sqft: 2900,
    description:
      "Charming marina-side house with a floating dock, paddle boards, and sunset terraces.",
    amenities: ["Waterfront", "WiFi", "Parking"],
    images: [
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1475855581690-80accde3ae2b?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?auto=format&fit=crop&w=1600&q=80"
    ],
    coordinates: { lat: 40.9048, lng: -72.4286 },
    host: { name: "Isla Monroe", title: "Marina Host" },
    reviews: 8
  },
  {
    id: "harbor-020",
    title: "Springs Artist Retreat",
    location: "Springs",
    price: 9200,
    bedrooms: 3,
    bathrooms: 2,
    rating: 4.2,
    type: "Cottage",
    sqft: 2400,
    description:
      "An inspiring cedar cottage with skylights, a private studio, and a lush garden path.",
    amenities: ["WiFi", "Parking", "Pet Friendly"],
    images: [
      "https://images.unsplash.com/photo-1472220625704-91e1462799b2?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1600&q=80"
    ],
    coordinates: { lat: 41.0178, lng: -72.1719 },
    host: { name: "Nora Hayes", title: "Artist Host" },
    reviews: 7
  }
];

export default properties;
