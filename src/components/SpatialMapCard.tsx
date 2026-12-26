import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { CivicIssue } from '../types/issue';
import { Radio, AlertTriangle } from 'lucide-react';

interface SpatialMapCardProps {
  issues: CivicIssue[];
  selectedIssueId: string | null;
  onSelectIssue: (issue: CivicIssue) => void;
  isPickingLocation: boolean;
  onPickLocation: (lat: number, lng: number) => void;
  pickedLocation?: { lat: number; lng: number } | null;
}

const CATEGORY_COLORS: Record<string, string> = {
  pothole: '#f59e0b',     // Amber
  waterlogging: '#06b6d4', // Cyan
  streetlight: '#eab308',  // Yellow
  drainage: '#a855f7',     // Violet
  garbage: '#10b981'       // Emerald
};

export const SpatialMapCard: React.FC<SpatialMapCardProps> = ({
  issues,
  selectedIssueId,
  onSelectIssue,
  isPickingLocation,
  onPickLocation,
  pickedLocation
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const pickedMarkerRef = useRef<L.Marker | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return;

    const mumbaiCoords: [number, number] = [19.1136, 72.9062];
    const map = L.map(mapContainerRef.current, {
      center: mumbaiCoords,
      zoom: 12,
      zoomControl: false
    });

    // CARTO dark tiles
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(map);

    L.control.zoom({ position: 'topright' }).addTo(map);

    const layerGroup = L.layerGroup().addTo(map);
    markersLayerRef.current = layerGroup;
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update map click handler
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    map.off('click');
    map.on('click', (e: L.LeafletMouseEvent) => {
      if (isPickingLocation) {
        onPickLocation(e.latlng.lat, e.latlng.lng);
      }
    });

    if (isPickingLocation) {
      map.getContainer().style.cursor = 'crosshair';
    } else {
      map.getContainer().style.cursor = '';
    }
  }, [isPickingLocation, onPickLocation]);

  // Handle picked location marker preview
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (pickedMarkerRef.current) {
      pickedMarkerRef.current.remove();
      pickedMarkerRef.current = null;
    }

    if (pickedLocation) {
      const pulseIcon = L.divIcon({
        className: 'custom-pulse-marker',
        html: `<div style="background-color: #06b6d4; width: 22px; height: 22px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 20px #06b6d4; animation: pulse 1.5s infinite;"></div>`,
        iconSize: [22, 22],
        iconAnchor: [11, 11]
      });

      const marker = L.marker([pickedLocation.lat, pickedLocation.lng], { icon: pulseIcon }).addTo(map);
      marker.bindPopup(`<div style="color: #0f172a; font-weight: 600;">Picked New Issue Location</div>`).openPopup();
      pickedMarkerRef.current = marker;
      map.setView([pickedLocation.lat, pickedLocation.lng], 15, { animate: true });
    }
  }, [pickedLocation]);

  // Render markers
  useEffect(() => {
    const layerGroup = markersLayerRef.current;
    const map = mapInstanceRef.current;
    if (!layerGroup || !map) return;

    layerGroup.clearLayers();

    issues.forEach((issue) => {
      const isSelected = issue.id === selectedIssueId;
      const color = CATEGORY_COLORS[issue.category] || '#06b6d4';
      const radius = Math.max(8, Math.min(20, 8 + issue.upvotes / 3));

      const circleMarker = L.circleMarker([issue.lat, issue.lng], {
        radius: isSelected ? radius + 5 : radius,
        fillColor: color,
        color: isSelected ? '#ffffff' : color,
        weight: isSelected ? 3 : 1.5,
        opacity: 1,
        fillOpacity: isSelected ? 0.95 : 0.8
      });

      const popupContent = `
        <div style="font-family: inherit; min-width: 210px; padding: 4px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
            <span style="font-size: 10px; text-transform: uppercase; font-weight: 700; color: ${color};">${issue.category}</span>
            <span style="font-size: 10px; padding: 2px 6px; border-radius: 9999px; background: rgba(255,255,255,0.1); color: #cbd5e1;">${issue.status}</span>
          </div>
          <h4 style="font-size: 13px; font-weight: 600; color: #f8fafc; margin: 0 0 4px 0;">${issue.title}</h4>
          <p style="font-size: 11px; color: #94a3b8; margin: 0 0 6px 0;">📍 ${issue.ward}</p>
          <div style="display: flex; justify-content: space-between; font-size: 11px; border-top: 1px solid rgba(255,255,255,0.1); pt: 4px;">
            <span style="color: #38bdf8; font-weight: 600;">▲ ${issue.upvotes} upvotes</span>
            <span style="color: #64748b;">Click to inspect</span>
          </div>
        </div>
      `;

      circleMarker.bindTooltip(
        `<div style="background: rgba(15, 23, 42, 0.95); color: #f8fafc; padding: 5px 10px; border-radius: 8px; font-size: 11px; border: 1px solid rgba(6, 182, 212, 0.4); font-weight: 600; box-shadow: 0 4px 12px rgba(0,0,0,0.5);">
          📍 ${issue.title} • ${issue.upvotes} upvotes • ${issue.status}
        </div>`,
        { direction: 'top', offset: [0, -6] }
      );

      circleMarker.bindPopup(popupContent);

      circleMarker.on('click', () => {
        onSelectIssue(issue);
        map.setView([issue.lat, issue.lng], Math.max(map.getZoom(), 14), { animate: true });
      });

      layerGroup.addLayer(circleMarker);
    });
  }, [issues, selectedIssueId, onSelectIssue]);

  return (
    <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 rounded-2xl shadow-2xl flex flex-col overflow-hidden h-[620px]">
      {/* Map Header */}
      <div className="px-5 py-3.5 border-b border-slate-800/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-slate-950/40">
        <div>
          <h2 className="text-sm font-extrabold text-slate-100 flex items-center gap-2">
            <Radio className="w-4 h-4 text-cyan-400 animate-pulse" /> Mumbai Live Spatial Map & Incident Hotspots
          </h2>
          <p className="text-[11px] text-slate-400">Real-time vector GIS cartography & clustered issue vectors</p>
        </div>

        {/* Header Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          <span className="px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded-lg text-[11px] font-medium whitespace-nowrap">
            🕳️ Potholes (182)
          </span>
          <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-lg text-[11px] font-medium whitespace-nowrap">
            🌊 Waterlogging (94)
          </span>
          <span className="px-3 py-1 bg-yellow-500/10 text-yellow-400 border border-yellow-500/30 rounded-lg text-[11px] font-medium whitespace-nowrap">
            💡 Streetlights (56)
          </span>
          <span className="px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/30 rounded-lg text-[11px] font-medium whitespace-nowrap">
            🌧️ Drainage (42)
          </span>
        </div>
      </div>

      {/* Leaflet Map Canvas */}
      <div className="relative flex-1 w-full bg-slate-950">
        <div ref={mapContainerRef} className="w-full h-full z-10" />

        {isPickingLocation && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-35 bg-cyan-600/90 backdrop-blur-md text-white px-5 py-2.5 rounded-full shadow-2xl border border-cyan-300/50 text-xs font-bold flex items-center gap-2 animate-pulse">
            <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping"></span>
            Click anywhere on the Mumbai map to place your report pin
          </div>
        )}
      </div>

      {/* Bottom Live Ticker Strip */}
      <div className="px-4 py-2.5 bg-slate-950 border-t border-slate-800 text-[11px] text-slate-400 flex items-center gap-3">
        <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 font-bold uppercase tracking-wider text-[9px] border border-cyan-500/30 shrink-0">
          Live Ticker
        </span>
        <span className="truncate text-slate-300">
          • Recent: Waterlogging reported at Kurla LBS Marg (3 min ago) • Pothole verified near Bhandup Station West by SWoC reviewer.
        </span>
      </div>
    </div>
  );
};
