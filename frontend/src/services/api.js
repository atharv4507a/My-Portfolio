import axios from 'axios';

const normalizeApiBase = (raw) => {
  if (!raw) return '/api';
  const trimmed = raw.replace(/\/+$/, '');
  if (trimmed.endsWith('/api')) return trimmed;
  return `${trimmed}/api`;
};

export const API_BASE = normalizeApiBase(import.meta.env.VITE_API_URL);

const deriveAssetOrigin = () => {
  if (import.meta.env.VITE_ASSET_ORIGIN) {
    return import.meta.env.VITE_ASSET_ORIGIN.replace(/\/+$/, '');
  }
  if (API_BASE.startsWith('http://') || API_BASE.startsWith('https://')) {
    return new URL(API_BASE).origin;
  }
  return '';
};

const ASSET_ORIGIN = deriveAssetOrigin();

const api = axios.create({
  baseURL: API_BASE,
  timeout: 15000,
});

export const resolveAssetUrl = (url) => {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  return `${ASSET_ORIGIN}${url}`;
};

export default api;
