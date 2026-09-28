"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useRef } from "react";
import { Circle, MapContainer, Marker, TileLayer, useMap } from "react-leaflet";
import { site } from "@/lib/site";

const METRES_PER_MILE = 1609.34;
const START_ZOOM = 6;
const END_ZOOM = 8;
const MOBILE_END_ZOOM = 7.5;
const RADIUS_DURATION_MS = 1600;
const TOWN_STAGGER_MS = 110;

const homeIcon = L.divIcon({
  className: "",
  html: '<span class="map-home"><span class="map-home-ring"></span><span class="map-home-ring map-home-ring--late"></span><span class="map-home-dot"></span><span class="map-home-label">Helsby</span></span>',
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

function townIcon(name: string, index: number, label: "left" | "right") {
  const side = label === "left" ? " map-town-label--left" : "";
  return L.divIcon({
    className: "",
    html: `<span class="map-town" style="animation-delay:${900 + index * TOWN_STAGGER_MS}ms"><span class="map-town-dot"></span><span class="map-town-label${side}">${name}</span></span>`,
    iconSize: [8, 8],
    iconAnchor: [4, 4],
  });
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

function RevealController({ circleRef }: { circleRef: React.RefObject<L.Circle | null> }) {
  const map = useMap();
  const { center, radiusMiles } = site.coverage;

  useEffect(() => {
    const fullRadius = radiusMiles * METRES_PER_MILE;
    const container = map.getContainer();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const endZoom = container.clientWidth < 480 ? MOBILE_END_ZOOM : END_ZOOM;
    let frame = 0;

    const reveal = () => {
      container.classList.add("is-revealed");
      if (reduceMotion) {
        map.setView(center, endZoom, { animate: false });
        circleRef.current?.setRadius(fullRadius);
        return;
      }
      map.flyTo(center, endZoom, { duration: 1.4 });
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / RADIUS_DURATION_MS, 1);
        circleRef.current?.setRadius(fullRadius * easeOutCubic(progress));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          observer.disconnect();
          reveal();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(container);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [map, center, radiusMiles, circleRef]);

  return null;
}

export default function CoverageMapInner() {
  const { center, places } = site.coverage;
  const circleRef = useRef<L.Circle | null>(null);

  return (
    <MapContainer
      center={center}
      zoom={START_ZOOM}
      minZoom={5}
      maxZoom={12}
      zoomSnap={0.5}
      scrollWheelZoom={false}
      attributionControl
      className="coverage-map size-full bg-surface"
    >
      <TileLayer
        attribution="Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors"
        url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}"
      />
      <Circle
        ref={circleRef}
        center={center}
        radius={0}
        pathOptions={{ color: "#f5f5f5", weight: 1.25, fillColor: "#f5f5f5", fillOpacity: 0.08, dashArray: "4 6" }}
      />
      {places.map((place, i) => (
        <Marker key={place.name} position={place.position} icon={townIcon(place.name, i, place.label)} interactive={false} keyboard={false} />
      ))}
      <Marker position={center} icon={homeIcon} interactive={false} keyboard={false} />
      <RevealController circleRef={circleRef} />
    </MapContainer>
  );
}
