// Strings load on demand in the app (src/i18n/i18n.ts); tests render with English ready.
import { loadStrings } from "@/i18n/i18n";

await loadStrings("en");
