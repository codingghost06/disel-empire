// Resolves a file in /public so it works on a sub-folder host like GitHub Pages.
export function asset(path) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}
