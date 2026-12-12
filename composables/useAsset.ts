/**
 * Prefix a root-relative public asset path (e.g. "/images/x.svg") with the
 * app base URL, so assets still resolve when the site is served from a
 * sub-folder such as GitHub Pages ("/pangasinan-heritage/").
 * External URLs and data URIs are returned unchanged.
 */
export function useAsset() {
  const base = useRuntimeConfig().app.baseURL || '/'
  return (path: string) =>
    path.startsWith('/') && !path.startsWith('//')
      ? base.replace(/\/$/, '') + path
      : path
}