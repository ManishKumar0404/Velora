export function publicUrl(path) {
  if (!path) {
    return path;
  }

  if (/^(https?:|data:|blob:)/.test(path)) {
    return path;
  }

  if (!path.startsWith('/')) {
    return path;
  }

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base;
  return `${normalizedBase}${path}`;
}