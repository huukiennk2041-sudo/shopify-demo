import type { Badge, ShopSetting } from './types';

const BACKEND_URL = import.meta.env.VITE_API_URL || '';
const API_BASE = `${BACKEND_URL}/api`;

function getUrlParams(): string {
  const params = new URLSearchParams(window.location.search);
  return params.get('urlParams') || params.get('shop') || '';
}

function buildQuery(): string {
  const urlParams = getUrlParams();
  return urlParams ? `?urlParams=${encodeURIComponent(urlParams)}` : '';
}

function buildBody<T extends Record<string, unknown>>(data: T): T & { urlParams: string } {
  return { ...data, urlParams: getUrlParams() };
}

// ── Badges ──

export async function fetchBadges(): Promise<Badge[]> {
  const res = await fetch(`${API_BASE}/badges${buildQuery()}`);
  if (!res.ok) throw new Error('Failed to fetch badges');
  return res.json();
}

export async function createBadge(data: {
  icon: string;
  title: string;
  description: string;
}): Promise<Badge> {
  const res = await fetch(`${API_BASE}/badges`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(buildBody(data)),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error((err as { message?: string }).message || 'Failed to create badge');
  }
  return res.json();
}

export async function updateBadge(
  id: number,
  data: { icon?: string; title?: string; description?: string },
): Promise<Badge> {
  const res = await fetch(`${API_BASE}/badges/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(buildBody(data)),
  });
  if (!res.ok) throw new Error('Failed to update badge');
  return res.json();
}

export async function deleteBadge(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/badges/${id}${buildQuery()}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete badge');
}

export async function reorderBadges(orderedIds: number[]): Promise<Badge[]> {
  const res = await fetch(`${API_BASE}/badges/reorder`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(buildBody({ orderedIds })),
  });
  if (!res.ok) throw new Error('Failed to reorder badges');
  return res.json();
}

// ── Settings ──

export async function fetchSettings(): Promise<ShopSetting> {
  const res = await fetch(`${API_BASE}/settings${buildQuery()}`);
  if (!res.ok) throw new Error('Failed to fetch settings');
  return res.json();
}

export async function updateSettings(sectionTitle: string): Promise<ShopSetting> {
  const res = await fetch(`${API_BASE}/settings`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(buildBody({ sectionTitle })),
  });
  if (!res.ok) throw new Error('Failed to update settings');
  return res.json();
}
