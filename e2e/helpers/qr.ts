import type { Locator } from "@playwright/test";
import jsQR from "jsqr";

/** The QR a saved picture carries, decoded from its pixels (dev-only jsQR). */
export async function readQr(img: Locator) {
  const { w, h, b64 } = await img.evaluate(async (el: HTMLImageElement) => {
    await el.decode();
    const c = document.createElement("canvas");
    [c.width, c.height] = [el.naturalWidth, el.naturalHeight];
    const x = c.getContext("2d")!;
    x.drawImage(el, 0, 0);
    const px = x.getImageData(0, 0, c.width, c.height).data;
    let bin = "";
    for (let i = 0; i < px.length; i += 0x8000) bin += String.fromCharCode(...px.subarray(i, i + 0x8000));
    return { w: c.width, h: c.height, b64: btoa(bin) };
  });
  return jsQR(new Uint8ClampedArray(Buffer.from(b64, "base64")), w, h)?.data ?? null;
}
