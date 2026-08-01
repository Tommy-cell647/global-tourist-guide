import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { Link } from "react-router-dom";
import L from "leaflet";

const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

export default function WorldMap({ countries }) {
  return (
    <MapContainer center={[18, 8]} zoom={2} scrollWheelZoom={false} className="shadow-soft">
      <TileLayer attribution="&copy; OpenStreetMap contributors" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {countries.map((country) => (
        <Marker key={country.id} position={country.coordinates} icon={markerIcon}>
          <Popup>
            <strong>{country.name}</strong>
            <br />
            {country.safetyLabel} · ${country.dailyBudget}/day
            <br />
            <Link to={`/countries/${country.id}`}>Open details</Link>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
