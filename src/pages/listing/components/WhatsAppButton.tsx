import { MessageCircle } from "lucide-react";

interface WhatsAppButtonProps {
  href: string;
  label: string;
  onTap: () => void;
}

/**
 * The page's one primary action. A link (not a button) so it works with long-press and
 * without JavaScript handlers; classes are the copied Calls Insight Button "primary", size "lg".
 */
const WhatsAppButton = ({ href, label, onTap }: WhatsAppButtonProps) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    onClick={onTap}
    data-testid="whatsapp-button"
    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-neutral-800 px-6 text-sm font-regular tracking-[-0.14px] text-white transition-all duration-200 hover:bg-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-800"
  >
    <MessageCircle aria-hidden="true" className="h-4 w-4 shrink-0 text-white" />
    {label}
  </a>
);

export default WhatsAppButton;
