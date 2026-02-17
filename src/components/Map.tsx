import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import "../styles/Map.css";

import mapPin from "../../public/MapPin.png";

const customIcon = L.icon({
  iconUrl: mapPin as string,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

const IDEACT_POS: [number, number] = [41.3189, 19.8253];

type MapProps = {
  height?: number | string;
  zoom?: number;
};

function Recenter({
  center,
  zoom,
}: {
  center: [number, number];
  zoom: number;
}) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom, { animate: false });
    setTimeout(() => map.invalidateSize(), 0);
  }, [center, zoom, map]);
  return null;
}

export default function Map({ height = 380, zoom = 17 }: MapProps) {
  const heightValue = typeof height === "number" ? `${height}px` : height;

  return (
    <div className="map-root" style={{ height: heightValue }}>
      <MapContainer
        center={IDEACT_POS}
        zoom={zoom}
        scrollWheelZoom={false}
        className="map-container-inner"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
        />

        <Marker position={IDEACT_POS} icon={customIcon}>
          <Popup>
            <div className="map-popup-content">
              <strong className="map-popup-title">IDEACT LAB</strong>
              <br />
              <span className="map-popup-address">
                Rr. e Elbasanit, P.89, Ap.22
                <br />
                Tiranë, Albania
              </span>
              <br />
              <a href="mailto:info@ideactlab.org" className="map-popup-link">
                info@ideactlab.org
              </a>
              <br />
              <a
                href={`https://www.google.com/maps?q=${IDEACT_POS[0]},${IDEACT_POS[1]}`}
                target="_blank"
                rel="noreferrer"
                className="map-popup-link-external"
              >
                Hap në Google Maps
              </a>
            </div>
          </Popup>
        </Marker>

        <Recenter center={IDEACT_POS} zoom={zoom} />
      </MapContainer>
    </div>
  );
}
