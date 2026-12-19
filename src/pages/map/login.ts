/** Spec 0064: the portal keeps its Cognito login in cookies on righthand.pk; the map reads them to know who is
 * signed in and to make a signed-in dealer's own link. Nothing is stored here; signing in and out is the portal's. */
import { cognitoClientIds } from "@/config/site";

function cookie(name: string): string | null {
  for (const part of document.cookie ? document.cookie.split("; ") : []) {
    const i = part.indexOf("=");
    if (i > 0 && decodeURIComponent(part.slice(0, i)) === name) return decodeURIComponent(part.slice(i + 1));
  }
  return null;
}

/** The signed-in client and user, from the portal's `LastAuthUser` cookie, else null. */
function session(): { key: string; user: string } | null {
  for (const id of cognitoClientIds()) {
    const key = `CognitoIdentityServiceProvider.${id}`;
    const user = cookie(`${key}.LastAuthUser`);
    if (user) return { key, user };
  }
  return null;
}

export const signedIn = () => session() !== null;

/** The access token while it has a minute left, else null (the portal refreshes it: `refreshUrl`). */
export function accessToken(now = Date.now()): string | null {
  const s = session();
  const token = s && cookie(`${s.key}.${s.user}.accessToken`);
  if (!token) return null;
  try {
    const { exp } = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))) as { exp?: number };
    return typeof exp === "number" && exp * 1000 > now + 60_000 ? token : null;
  } catch {
    return null;
  }
}
