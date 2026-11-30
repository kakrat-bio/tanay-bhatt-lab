// 1. Send visitors and search engines from old addresses to the primary domain
//    with a permanent (301) redirect, keeping the path and query string.
//    Preview deployments (<hash>.tanaybhattlab.pages.dev) are left alone.
// 2. Keep repository-only files (guides, readme, function source) off the
//    public site: they get the normal 404 page.
const PRIMARY = "bhattresearch.org";
const REDIRECT_HOSTS = new Set(["tanaybhattlab.pages.dev", "www.bhattresearch.org"]);
const PRIVATE_PATH = /^\/(functions\/|\.git|[^/]+\.md$)/i;

export async function onRequest({ request, next, env }) {
  const url = new URL(request.url);
  if (REDIRECT_HOSTS.has(url.hostname)) {
    url.hostname = PRIMARY;
    url.protocol = "https:";
    url.port = "";
    return Response.redirect(url.toString(), 301);
  }
  if (PRIVATE_PATH.test(url.pathname)) {
    return env.ASSETS.fetch(new URL("/__not-found__", url));
  }
  return next();
}
