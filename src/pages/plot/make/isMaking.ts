/** `#make` (or `#make&d=…`) opens the share pictures. Its own file, so a page that only checks the
 * hash does not ship the picture rules in `scene.ts`. */
export const isMaking = (hash: string) => /^#make(&|$)/.test(hash);
