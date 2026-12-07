// Inlined into index.html at build time by vite.config.ts (spec 0015, 3G budget).
// On /l/<slug> it starts the listing request at once, in parallel with the app bundle;
// src/api/prefetch.ts hands the response to the page. __API_BASE__ is replaced with a
// JSON string literal. Keep it tiny and ES5: it runs before anything else.
(function () {
  var m = /^\/l\/([A-Za-z0-9-]{1,64})\/?$/.exec(location.pathname);
  if (!m || !window.fetch) return;
  var base = String(__API_BASE__).replace(/\/+$/, "");
  window.__listingPrefetch = {
    slug: m[1],
    response: fetch(base + "/public/listings/" + encodeURIComponent(m[1]), {
      headers: { Accept: "application/json" },
    }),
  };
  // A failed early request is retried by the page; keep it from logging as unhandled.
  window.__listingPrefetch.response.catch(function () {});
})();
