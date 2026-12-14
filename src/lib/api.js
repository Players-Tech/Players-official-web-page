export function apiUrl(path) {
  const baseUrl = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${baseUrl}${normalizedPath}`;
}
