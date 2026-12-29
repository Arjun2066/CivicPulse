import L from 'leaflet';
import { CivicIssue } from '../types/issue';

export type HeatmapPoint = [latitude: number, longitude: number, intensity: number];

const SEVERITY_WEIGHT: Record<CivicIssue['severity'], number> = {
  critical: 1,
  high: 0.75,
  medium: 0.5,
  low: 0.25
};

/** Give severity most of the weight while letting community votes influence hotspots. */
export function getIssueIntensity(issue: CivicIssue, maxUpvotes: number): number {
  const voteWeight = maxUpvotes > 0
    ? Math.log1p(Math.max(0, issue.upvotes)) / Math.log1p(maxUpvotes)
    : 0;

  return Math.min(1, Math.max(0, SEVERITY_WEIGHT[issue.severity] * 0.65 + voteWeight * 0.35));
}

export function getHeatmapPoints(issues: CivicIssue[]): HeatmapPoint[] {
  const maxUpvotes = issues.reduce((max, issue) => Math.max(max, issue.upvotes), 0);
  return issues.map(issue => [issue.lat, issue.lng, getIssueIntensity(issue, maxUpvotes)]);
}

/** A small canvas-backed Leaflet layer for weighted, dependency-free heat rendering. */
export class WeightedHeatmapLayer extends L.Layer {
  private mapInstance: L.Map | null = null;
  private canvas: HTMLCanvasElement | null = null;
  private points: HeatmapPoint[] = [];
  private canvasOrigin: L.Point | null = null;

  setPoints(points: HeatmapPoint[]): this {
    this.points = points;
    this.redraw();
    return this;
  }

  onAdd(map: L.Map): this {
    this.mapInstance = map;
    this.canvas = L.DomUtil.create('canvas', 'civic-heatmap-layer');
    this.canvas.style.pointerEvents = 'none';
    map.getPanes().overlayPane.appendChild(this.canvas);
    map.on('moveend zoomend resize', this.reset, this);
    this.reset();
    return this;
  }

  onRemove(map: L.Map): this {
    map.off('moveend zoomend resize', this.reset, this);
    this.canvas?.remove();
    this.canvas = null;
    this.canvasOrigin = null;
    this.mapInstance = null;
    return this;
  }

  private reset = (): void => {
    const map = this.mapInstance;
    const canvas = this.canvas;
    if (!map || !canvas) return;

    const size = map.getSize();
    const topLeft = map.containerPointToLayerPoint([0, 0]);
    this.canvasOrigin = topLeft;
    L.DomUtil.setPosition(canvas, topLeft);
    canvas.width = size.x;
    canvas.height = size.y;
    canvas.style.width = `${size.x}px`;
    canvas.style.height = `${size.y}px`;
    this.redraw();
  };

  private redraw = (): void => {
    const map = this.mapInstance;
    const canvas = this.canvas;
    const context = canvas?.getContext('2d');
    const origin = this.canvasOrigin;
    if (!map || !canvas || !context || !origin) return;

    context.clearRect(0, 0, canvas.width, canvas.height);
    context.globalCompositeOperation = 'lighter';

    for (const [lat, lng, intensity] of this.points) {
      const point = map.latLngToLayerPoint([lat, lng]).subtract(origin);
      if (point.x < -60 || point.y < -60 || point.x > canvas.width + 60 || point.y > canvas.height + 60) continue;

      const radius = 24 + intensity * 20;
      const gradient = context.createRadialGradient(point.x, point.y, 0, point.x, point.y, radius);
      gradient.addColorStop(0, `rgba(34, 211, 238, ${0.28 + intensity * 0.42})`);
      gradient.addColorStop(0.55, `rgba(139, 92, 246, ${0.18 + intensity * 0.28})`);
      gradient.addColorStop(1, 'rgba(244, 63, 94, 0)');

      context.fillStyle = gradient;
      context.beginPath();
      context.arc(point.x, point.y, radius, 0, Math.PI * 2);
      context.fill();
    }

    context.globalCompositeOperation = 'source-over';
  };
}
