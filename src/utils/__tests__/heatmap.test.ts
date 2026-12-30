import { describe, expect, it, vi } from 'vitest';

vi.mock('leaflet', () => ({
  default: {
    Layer: class {},
  },
}));

import { CivicIssue } from '../../types/issue';
import { getHeatmapPoints, getIssueIntensity } from '../heatmap';

const makeIssue = (severity: CivicIssue['severity'], upvotes: number): CivicIssue => ({
  id: `issue-${severity}-${upvotes}`,
  title: 'Test issue',
  description: 'Test',
  category: 'pothole',
  status: 'reported',
  ward: 'S Ward (Powai)',
  landmark: 'Main Gate',
  lat: 19.126,
  lng: 72.912,
  upvotes,
  createdAt: '2026-01-01T00:00:00.000Z',
  reporter: '@tester',
  severity,
});

describe('getIssueIntensity', () => {
  it('returns bounded intensity in [0, 1]', () => {
    const criticalTop = getIssueIntensity(makeIssue('critical', 100), 100);
    const lowZero = getIssueIntensity(makeIssue('low', 0), 100);

    expect(criticalTop).toBeCloseTo(1, 5);
    expect(lowZero).toBeCloseTo(0.25 * 0.65, 5);
  });

  it('handles maxUpvotes = 0 without NaN', () => {
    const intensity = getIssueIntensity(makeIssue('medium', 0), 0);
    expect(Number.isNaN(intensity)).toBe(false);
    expect(intensity).toBeCloseTo(0.5 * 0.65, 5);
  });
});

describe('getHeatmapPoints', () => {
  it('maps issues to [lat, lng, intensity] tuples', () => {
    const points = getHeatmapPoints([
      makeIssue('critical', 50),
      makeIssue('low', 5),
    ]);

    expect(points).toHaveLength(2);
    expect(points[0][0]).toBe(19.126);
    expect(points[0][1]).toBe(72.912);
    expect(points[0][2]).toBeGreaterThan(points[1][2]);
  });

  it('returns empty array for empty input', () => {
    expect(getHeatmapPoints([])).toEqual([]);
  });
});
