import { describe, expect, it } from 'vitest';
import { CivicIssue } from '../../types/issue';
import { buildIssuePopupHtml, buildIssueTooltipHtml, escapeHtml } from '../sanitize';

const makeIssue = (overrides: Partial<CivicIssue> = {}): CivicIssue => ({
  id: 'issue-test-1',
  title: 'Pothole near <script>alert(1)</script> Station',
  description: 'Test description',
  category: 'pothole',
  status: 'reported',
  ward: 'S Ward & <img src=x onerror=alert(1)>',
  landmark: 'Gate "A" & \'B\'',
  lat: 19.1136,
  lng: 72.9062,
  upvotes: 12,
  createdAt: '2026-01-01T00:00:00.000Z',
  reporter: '@tester',
  severity: 'high',
  ...overrides,
});

describe('escapeHtml', () => {
  it('escapes all HTML special characters', () => {
    expect(escapeHtml(`<script>alert("xss" & 'test')</script>`)).toBe(
      '&lt;script&gt;alert(&quot;xss&quot; &amp; &#39;test&#39;)&lt;/script&gt;'
    );
  });

  it('handles nullish and numeric values safely', () => {
    expect(escapeHtml(undefined)).toBe('');
    expect(escapeHtml(null)).toBe('');
    expect(escapeHtml(42)).toBe('42');
  });
});

describe('buildIssuePopupHtml', () => {
  it('escapes untrusted issue fields inside popup HTML', () => {
    const html = buildIssuePopupHtml(makeIssue(), '#f59e0b');

    expect(html).not.toContain('<script>');
    expect(html).not.toContain('<img src=x');
    expect(html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
    expect(html).toContain('&lt;img src=x onerror=alert(1)&gt;');
    expect(html).toContain('Gate &quot;A&quot; &amp; &#39;B&#39;');
    expect(html).toContain('▲ 12 upvotes');
  });
});

describe('buildIssueTooltipHtml', () => {
  it('escapes untrusted title in tooltip HTML', () => {
    const html = buildIssueTooltipHtml(makeIssue());

    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
    expect(html).toContain('12 ▲ • HIGH');
  });
});
