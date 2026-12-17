// Microsoft Clarity (decisions 2026-12-17), inlined by vite.config.ts only when VITE_CLARITY_ID is a valid ID.
// It starts after window load and an idle moment, so it is never part of the JavaScript before a tap.
// Not where Clarity's terms need consent first (EEA, UK, Switzerland), judged by the phone's time zone.
(function () {
  var zone = "";
  try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
  if (/^Europe\/|^Atlantic\/(Reykjavik|Canary|Madeira|Azores)$/.test(zone)) return;
  addEventListener("load", function () {
    var go = function () {
      (function (c, l, a, r, i, t, y) {
        c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
        t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
        y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
      })(window, document, "clarity", "script", __CLARITY_ID__);
    };
    if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 5000 }); else setTimeout(go, 3000);
  });
})();
