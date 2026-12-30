import { describe, expect, it } from 'vitest';
import { CivicIssue } from '../../types/issue';
import { calculateDistanceMeters, checkProximityDuplicate } from '../proximity';

const baseIssue: CivicIssue = {
  id: 'issue-1',
  title: 'Crater Pothole',
  description: 'Deep pothole',
  category: 'pothole',
  status: 'reported',
  ward: 'S Ward (Bhandup)',
  landmark: 'Station Road',
  lat: 19.1417,
  lng: 72.9348,
  upvotes: 10,
  createdAt: '2026-01-01T00:00:00.000Z',
  reporter: '@tester',
  severity: 'high',
};

describe('calculateDistanceMeters', () => {
  it('returns 0 for identical coordinates', () => {
    expect(calculateDistanceMeters(19.1417, 72.9348, 19.1417, 72.9348)).toBe(0);
  });

  it('computes realistic distance between nearby Mumbai coordinates', () => {
    // ~111m per 0.001 deg latitude
    const dist = calculateDistanceMeters(19.1417, 72.9348, 19.1427, 72.9348);
    expect(dist).toBeGreaterThan(100);
    expect(dist).toBeLessThan(125);
  });
});

describe('checkProximityDuplicate', () => {
  it('detects a same-category issue within 150 meters', () => {
    const result = checkProximityDuplicate(19.1422, 72.9348, 'pothole', [baseIssue], 150);
    expect(result.hasNearby).toBe(true);
    expect(result.nearestIssue?.id).toBe('issue-1');
    expect(result.distanceMeters).toBeDefined();
  });

  it('ignores issues of a different category even at the exact same location', () => {
    const result = checkProximityDuplicate(19.1417, 72.9348, 'waterlogging', [baseIssue], 150);
    expect(result.hasNearby).toBe(false);
    expect(result.nearestIssue).toBeUndefined();
  });

  it('returns hasNearby false when outside threshold or list is empty', () => {
    expect(checkProximityDuplicate(19.0726, 72.8856, 'pothole', [baseIssue], 150)).toEqual({
      hasNearby: false,
    });
    expect(checkProximityDuplicate(19.1417, 72.9348, 'pothole', [], 150)).toEqual({
      hasNearby: false,
    });
  });
});
