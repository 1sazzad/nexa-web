// lib/api/config.ts

export const NEXA_API_BASE_URL = process.env.NEXT_PUBLIC_NEXA_API_BASE_URL || 'http://127.0.0.1:8000';

// helper to build full API URL for content endpoints
export function contentUrl(path: string) {
  return `${NEXA_API_BASE_URL.replace(/\/$/, '')}${path.startsWith('/') ? '' : '/'}${path}`;
}
