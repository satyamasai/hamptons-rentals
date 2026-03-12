import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Search from "./pages/Search";
import MapSearch from "./pages/MapSearch";
import PropertyDetails from "./pages/PropertyDetails";
import Saved from "./pages/Saved";
import Renters from "./pages/Renters";
import Homeowners from "./pages/Homeowners";

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/map" element={<MapSearch />} />
          <Route path="/property/:id" element={<PropertyDetails />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/renters" element={<Renters />} />
          <Route path="/homeowners" element={<Homeowners />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
