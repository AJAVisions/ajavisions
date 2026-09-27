"use client";

import "leaflet/dist/leaflet.css";
import { Circle, CircleMarker, MapContainer, TileLayer } from "react-leaflet";
import { site } from "@/lib/site";

const METRES_PER_MILE = 1609.34;

export default function CoverageMapInner() {
  const { center, radiusMiles } = site.coverage;

  return (
    <MapContainer
      center={center}
      zoom={7}
      minZoom={5}
      maxZoom={12}
      scrollWheelZoom={false}
      attributionControl
      className="size-full bg-surface"
    >
      <TileLayer
        attribution="Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors"
        url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}"
      />
      <TileLayer url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}" />
      <Circle
        center={center}
        radius={radiusMiles * METRES_PER_MILE}
        pathOptions={{ color: "#f5f5f5", weight: 1.5, fillColor: "#f5f5f5", fillOpacity: 0.12, dashArray: "6 6" }}
      />
      <CircleMarker
        center={center}
        radius={7}
        pathOptions={{ color: "#000000", weight: 2, fillColor: "#ffffff", fillOpacity: 1 }}
      />
    </MapContainer>
  );
}
