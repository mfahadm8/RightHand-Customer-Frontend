import { afterEach, describe, expect, it, vi } from "vitest";
import { accessToken, signedIn } from "./login";

const jwt = (exp: number) => `x.${btoa(JSON.stringify({ exp })).replace(/=+$/, "")}.y`;
const set = (name: string, value: string) => { document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`; };
const K = "CognitoIdentityServiceProvider.g1";

afterEach(() => {
  for (const c of document.cookie.split("; ")) document.cookie = `${c.split("=")[0]}=; max-age=0`;
  vi.unstubAllEnvs();
});

describe("the portal's login, read on the map (spec 0064)", () => {
  it("signed in on the Google client: the user and a fresh token; an expiring one is not used", () => {
    vi.stubEnv("VITE_COGNITO_GOOGLE_CLIENT_ID", "g1");
    expect(signedIn()).toBe(false);
    set(`${K}.LastAuthUser`, "google_123");
    const now = Date.now();
    set(`${K}.google_123.accessToken`, jwt(Math.floor(now / 1000) + 3600));
    expect(signedIn()).toBe(true);
    expect(accessToken(now)).toMatch(/^x\./);
    set(`${K}.google_123.accessToken`, jwt(Math.floor(now / 1000) + 30));
    expect(accessToken(now)).toBeNull();
  });

  it("no client ids built in: never signed in", () => {
    set(`${K}.LastAuthUser`, "google_123");
    expect(signedIn()).toBe(false);
  });
});
