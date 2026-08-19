"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

interface ISSMapProps {
  latitude: number;
  longitude: number;
}

export default function ISSMap({ latitude, longitude }: ISSMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const circleRef = useRef<L.Circle | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current, {
      center: [latitude, longitude],
      zoom: 3,
      zoomControl: false,
      attributionControl: true,
      minZoom: 2,
      maxZoom: 12,
      worldCopyJump: true,
    });

    L.control.zoom({ position: "bottomright" }).addTo(map);

    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: "abcd",
        maxZoom: 20,
      }
    ).addTo(map);

    const issIcon = L.divIcon({
      className: "iss-marker",
      html: `
        <div class="relative">
          <div class="absolute inset-0 w-8 h-8 rounded-full bg-blue-500/30 animate-ping"></div>
          <div class="relative w-8 h-8 flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" class="w-6 h-6 drop-shadow-lg" style="filter: drop-shadow(0 0 8px rgba(59, 130, 246, 0.8));">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="#60a5fa" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>
      `,
      iconSize: [32, 32],
      iconAnchor: [16, 16],
    });

    const marker = L.marker([latitude, longitude], { icon: issIcon }).addTo(map);

    const circle = L.circle([latitude, longitude], {
      radius: 500000,
      color: "#3b82f6",
      fillColor: "#3b82f6",
      fillOpacity: 0.1,
      weight: 1,
      dashArray: "5, 10",
    }).addTo(map);

    mapInstanceRef.current = map;
    markerRef.current = marker;
    circleRef.current = circle;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!mapInstanceRef.current || !markerRef.current || !circleRef.current)
      return;

    const newPos: L.LatLngExpression = [latitude, longitude];
    markerRef.current.setLatLng(newPos);
    circleRef.current.setLatLng(newPos);
    mapInstanceRef.current.panTo(newPos, { animate: true, duration: 1 });
  }, [latitude, longitude]);

  return (
    <div className="relative w-full h-full">
      <div ref={mapRef} className="w-full h-full z-0" />
    </div>
  );
}
