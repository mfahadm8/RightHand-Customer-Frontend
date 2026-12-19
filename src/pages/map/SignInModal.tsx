/** Spec 0064: after this month's free searches and shares, sign in to go on (one-tap Google, back to this page).
 * Closing it does not unlock Search or Share. */
import { Modal } from "@/components/shared/Modal";
import { signInUrl } from "@/config/site";
import type { Translate } from "@/i18n/i18n";

export default function SignInModal({ t, onClose }: { t: Translate; onClose: () => void }) {
  return (
    <Modal isOpen onClose={onClose} title={t("map.signInTitle")} size="sm">
      <div className="space-y-3" data-testid="signin-modal">
        <p className="text-sm">{t("map.signInBody")}</p>
        <a href={signInUrl()} data-testid="signin-google" className="flex min-h-12 w-full items-center justify-center rounded-xl bg-neutral-900 px-4 text-sm font-bold text-white">
          {t("map.signInGo")}
        </a>
      </div>
    </Modal>
  );
}
