// Same-origin proxy for xtrackr (first-party analytics). The snippet posts to /x/e on
// this domain; this function forwards the request to the xtrackr server and returns its
// answer, including the first-party Set-Cookie. Only the content type, cookie and user
// agent are forwarded. No client IP is passed on.
const UPSTREAM = "https://xtrackr.microapps.space";
const PATHS = new Set(["e", "i", "x.js"]);

export async function onRequest({ request, params }) {
  const path = [].concat(params.path || []).join("/");
  if (!PATHS.has(path)) return new Response("Not found", { status: 404 });
  const headers = new Headers();
  for (const name of ["content-type", "cookie", "user-agent"]) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  const hasBody = request.method !== "GET" && request.method !== "HEAD";
  const upstream = await fetch(`${UPSTREAM}/${path}`, {
    method: request.method,
    headers,
    body: hasBody ? await request.arrayBuffer() : undefined,
  });
  return new Response(upstream.body, { status: upstream.status, headers: upstream.headers });
}
