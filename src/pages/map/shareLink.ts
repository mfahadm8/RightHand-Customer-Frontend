/** Spec 0064: the link Share gives. Signed in, the dealer's own (backend spec 0062, listed in Plots I shared);
 * otherwise, or if the API says no, the plot's plain page. Since backend spec 0067 both show the plot's own
 * picture in WhatsApp and open the map on the plot; a Gold dealer's also carries their name. */
import { API_BASE_URL, refreshUrl } from "@/config/site";
import { accessToken, signedIn } from "./login";
import { plotShareLink, warm } from "./plotShare";

/** The dealer's own link while signed in; the plot's plain link otherwise or if the API says no. */
export async function shareLink(society: string, code: string): Promise<string> {
  const token = accessToken();
  if (signedIn() && !token) {
    window.location.assign(refreshUrl()); // an hour-old login: the portal renews it and comes back here
    return new Promise<string>(() => undefined);
  }
  if (token) {
    try {
      const res = await fetch(`${API_BASE_URL.replace(/\/+$/, "")}/admin/society/${society}/plots/${encodeURIComponent(code)}/share`, {
        method: "POST", headers: { authorization: `Bearer ${token}` },
      });
      const url = res.ok ? ((await res.json()) as { url?: unknown }).url : null;
      if (typeof url === "string" && url.startsWith("https://")) return warm(url).then(() => url);
    } catch { /* the plain link below still shares */ }
  }
  return plotShareLink(society, code, API_BASE_URL);
}
