/** Spec 0053: the QR code's modules. The library (qrcode-generator, MIT, about 7 KB gzipped)
 * loads here only, when a dealer taps Save picture; never in the page's first chunk. */
export async function qrMatrix(text: string): Promise<boolean[][]> {
  const { default: qrcode } = await import("qrcode-generator");
  const code = qrcode(0, "M");
  code.addData(text);
  code.make();
  const n = code.getModuleCount();
  return Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => code.isDark(r, c)));
}
