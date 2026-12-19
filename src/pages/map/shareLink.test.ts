import { afterEach, describe, expect, it, vi } from "vitest";
import { shareLink } from "./shareLink";

const jwt = `x.${btoa(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + 3600 })).replace(/=+$/, "")}.y`;
const K = "CognitoIdentityServiceProvider.c1";

afterEach(() => {
  for (const c of document.cookie.split("; ")) document.cookie = `${c.split("=")[0]}=; max-age=0`;
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("Share's link (spec 0064)", () => {
  it("signed in: the dealer's own link from the portal API, with the login's token", async () => {
    vi.stubEnv("VITE_COGNITO_CLIENT_ID", "c1");
    document.cookie = `${K}.LastAuthUser=d1`;
    document.cookie = `${K}.d1.accessToken=${jwt}`;
    const own = "https://link.righthand.pk/p/FH-C-14/abc/";
    const fetcher = vi.fn(async (url: string) => (url === own ? new Response("<html></html>") : new Response(JSON.stringify({ url: own }))));
    vi.stubGlobal("fetch", fetcher);
    expect(await shareLink("faisal-hills", "FH-C-14")).toBe(own);
    const [url, init] = fetcher.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toMatch(/\/admin\/society\/faisal-hills\/plots\/FH-C-14\/share$/);
    expect((init.headers as Record<string, string>).authorization).toBe(`Bearer ${jwt}`);
  });

  it("signed out: the plot's plain page, no token sent", async () => {
    const plain = "https://link.righthand.pk/plot/FH-C-14/";
    const fetcher = vi.fn(async (url: string) => (url === plain ? new Response("<html></html>") : new Response(JSON.stringify({ url: plain }))));
    vi.stubGlobal("fetch", fetcher);
    expect(await shareLink("faisal-hills", "FH-C-14")).toBe(plain);
    expect(fetcher.mock.calls[0][0]).toMatch(/\/public\/plots\/faisal-hills\/FH-C-14\/share$/);
  });
});
