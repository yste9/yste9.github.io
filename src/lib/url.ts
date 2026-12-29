/** Construit une URL interne compatible avec une éventuelle valeur de `base` (GitHub Pages en sous-dossier). */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
