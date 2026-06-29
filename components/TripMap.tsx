import React, { useEffect, useRef } from 'react';
import * as L from 'leaflet';
import { DayPlan } from '../types';

interface TripMapProps {
  dayPlan: DayPlan;
  highlightedId?: string | null;
  onMarkerClick?: (id: string) => void;
}

const TripMap: React.FC<TripMapProps> = ({ dayPlan, highlightedId, onMarkerClick }) => {
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  // Clean up map on unmount
  useEffect(() => {
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        layerGroupRef.current = null;
      }
    };
  }, []);

  // Handle Highlighting
  useEffect(() => {
    if (highlightedId && markersRef.current[highlightedId]) {
      const marker = markersRef.current[highlightedId];
      marker.openPopup();
    } else {
      mapRef.current?.closePopup();
    }
  }, [highlightedId]);

  // Update Map Content
  useEffect(() => {
    if (!containerRef.current) return;

    // Initialize Map only once
    if (!mapRef.current) {
      mapRef.current = L.map(containerRef.current).setView([0, 0], 13);

      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19
      }).addTo(mapRef.current);

      // Create a LayerGroup to hold day-specific items (markers, polylines)
      // This allows us to clear just these items without removing the tile layer
      layerGroupRef.current = L.layerGroup().addTo(mapRef.current);
    }

    // Clear previous day's items
    if (layerGroupRef.current) {
      layerGroupRef.current.clearLayers();
    }

    // Reset refs
    markersRef.current = {};
    const bounds = L.latLngBounds([]);
    const routePoints: L.LatLngExpression[] = [];

    // Helper to create custom markers
    const createCustomMarker = (id: string, lat: number, lng: number, color: string, iconHtml: string, popupText: string) => {
        const icon = L.divIcon({
            className: 'custom-div-icon',
            html: `<div style="background-color: ${color}; width: 30px; height: 30px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; color: white;">${iconHtml}</div>`,
            iconSize: [30, 30],
            iconAnchor: [15, 30],
            popupAnchor: [0, -30]
        });

        if (layerGroupRef.current) {
            const marker = L.marker([lat, lng], { icon }).addTo(layerGroupRef.current);
            marker.bindPopup(`<div class="font-sans"><strong>${popupText}</strong></div>`);
            
            marker.on('click', () => {
                if (onMarkerClick) onMarkerClick(id);
            });

            markersRef.current[id] = marker;
            bounds.extend([lat, lng]);
        }
    };

    // 1. Plot Hotel (Start Point)
    if (dayPlan.hotel && dayPlan.hotel.coordinates) {
        createCustomMarker(
            'hotel',
            dayPlan.hotel.coordinates.lat,
            dayPlan.hotel.coordinates.lng,
            '#7c3aed', // violet-600
            `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>`,
            `Hotel: ${dayPlan.hotel.name}`
        );
        routePoints.push([dayPlan.hotel.coordinates.lat, dayPlan.hotel.coordinates.lng]);
    }

    // 2. Plot Activities (Sequence)
    dayPlan.activities.forEach((activity, index) => {
        createCustomMarker(
            `activity-${index}`,
            activity.coordinates.lat, 
            activity.coordinates.lng, 
            '#4f46e5', // indigo-600
            `<span style="font-size: 14px; font-weight: bold;">${index + 1}</span>`, 
            `${activity.name}<br><span class="text-xs text-slate-500">${activity.time}</span>`
        );
        routePoints.push([activity.coordinates.lat, activity.coordinates.lng]);
    });

    // 3. Plot Restaurants (Independent points)
    dayPlan.restaurants.forEach((rest, index) => {
        createCustomMarker(
            `restaurant-${index}`,
            rest.coordinates.lat,
            rest.coordinates.lng,
            '#f59e0b', // amber-500
            `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/></svg>`,
            `Eat: ${rest.name} (${rest.cuisine})`
        );
    });

    // 4. Draw Route Line
    if (routePoints.length > 1 && layerGroupRef.current) {
        L.polyline(routePoints, {
            color: '#6366f1', // indigo-500
            weight: 3,
            opacity: 0.6,
            dashArray: '5, 10',
            lineCap: 'round',
            lineJoin: 'round'
        }).addTo(layerGroupRef.current);
    }

    // Fit map to bounds if we have points
    if (bounds.isValid() && mapRef.current) {
      mapRef.current.fitBounds(bounds, { padding: [50, 50] });
    }

  }, [dayPlan, onMarkerClick]); 

  return (
    <div className="absolute inset-0 w-full h-full bg-slate-100">
      <div ref={containerRef} className="w-full h-full" />
    </div>
  );
};

export default TripMap;