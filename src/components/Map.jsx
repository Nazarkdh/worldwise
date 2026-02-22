import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import styles from "./Map.module.css";
import Button from "../components/Button";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  useMapEvents,
} from "react-leaflet";
import { useEffect, useState } from "react";
import { useCitiesContext } from "../contexts/CitiesContext";
import { useGeolocation } from "../hooks/useGeoloaction";
import { useURLPosition } from "../hooks/useUrlPosition";
function Map() {
  const [positionMap, setPositionMap] = useState([40, 0]);

  const { cities } = useCitiesContext();
  const [isPositionLoading, geoPosition, getGeoPosition] = useGeolocation();
  const [mapLat, mapLng] = useURLPosition();

  useGeolocation();
  useEffect(
    function () {
      if (mapLat && mapLng) setPositionMap([mapLat, mapLng]);
    },
    [mapLat, mapLng],
  );

  useEffect(
    function () {
      if (geoPosition) setPositionMap([geoPosition.lat, geoPosition.lng]);
    },
    [geoPosition],
  );

  return (
    <div className={styles.mapContainer}>
      <MapContainer center={positionMap} zoom={6} className={styles.map}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
        />
        {cities.map((city) => (
          <Marker
            position={[city.position.lat, city.position.lng]}
            key={city.id}
          >
            <Popup>
              <span>{city.emoji}</span>
              <span>{city.cityName}</span>
            </Popup>
          </Marker>
        ))}
        {geoPosition && <Marker position={positionMap} />}
        <ChangeCenter position={positionMap} zoom={8} />
        <DetectClicks />
      </MapContainer>
      {!geoPosition && (
        <Button type={"position"} onclick={getGeoPosition}>
          {isPositionLoading ? "...loading" : "Get your position"}
        </Button>
      )}
    </div>
  );
}

function ChangeCenter({ position, zoom }) {
  const map = useMap();
  map.setView(position, zoom);
  return null;
}

function DetectClicks() {
  const navigate = useNavigate();
  useMapEvents({
    click: (e) => {
      navigate(`form?lat=${e.latlng.lat}&lng=${e.latlng.lng}`);
    },
  });
}

export default Map;
