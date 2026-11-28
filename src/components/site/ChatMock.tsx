import { mockText } from "@/content/site/common.en";
import type { ChatMessage, ChatMockContent } from "@/content/site/types";
import { cn } from "@/utils/cn";
import type { ReactNode } from "react";
import { IllustrativeTag } from "./Chip";
import RichText from "./RichText";

/** Reply-button chips under a message, as WhatsApp shows them. Display only. */
export const MockButtons = ({ labels }: { labels: string[] }) => (
  <ul className="mt-2 flex flex-wrap gap-1.5" aria-label={mockText.replyButtons}>
    {labels.map((label) => (
      <li
        key={label}
        className="rounded-full border border-secondary-500/50 bg-white px-3 py-1 text-[12px] font-medium text-secondary-700"
      >
        {label}
      </li>
    ))}
  </ul>
);

const Bubble = ({ message }: { message: ChatMessage }) => (
  <li className={cn("flex", message.side === "out" ? "justify-end" : "justify-start")}>
    <div
      className={cn(
        "max-w-[85%] rounded-lg px-3 py-2 text-[14px] leading-[1.45] text-neutral-900 shadow-sm",
        message.side === "out" ? "rounded-tr-sm bg-secondary-100" : "rounded-tl-sm bg-white",
      )}
    >
      <p>
        <RichText text={message.text} />
      </p>
      {message.buttons && <MockButtons labels={message.buttons} />}
      {message.time && <p className="mt-1 text-end text-[11px] text-neutral-500">{message.time}</p>}
    </div>
  </li>
);

interface MockFrameProps {
  label: string;
  caption?: string;
  tone?: "light" | "dark";
  className?: string;
  children: ReactNode;
}

/** Phone-chat frame shared by the chat and control-card mocks: header label, Illustrative tag, caption. */
export const MockFrame = ({ label, caption, tone = "light", className, children }: MockFrameProps) => (
  <figure className={cn("min-w-0", className)}>
    <div className="overflow-hidden rounded-xl border border-black/5 bg-neutral-100 shadow-md">
      <div className="flex items-center justify-between gap-3 bg-neutral-800 px-4 py-2.5">
        <span className="truncate text-[13px] font-medium text-white">{label}</span>
        <IllustrativeTag className="shrink-0 border-white/20 bg-white/10" />
      </div>
      <div className="p-3 sm:p-4">{children}</div>
    </div>
    {caption && (
      <figcaption className={cn("mt-3 text-[14px] leading-[1.5]", tone === "dark" ? "text-white/75" : "text-neutral-500")}>
        <RichText text={caption} />
      </figcaption>
    )}
  </figure>
);

interface ChatMockProps {
  content: ChatMockContent;
  tone?: "light" | "dark";
  className?: string;
  children?: ReactNode;
}

/** WhatsApp-style chat, CSS only, always tagged "Illustrative". */
export const ChatMock = ({ content, tone, className, children }: ChatMockProps) => (
  <MockFrame label={content.label} caption={content.caption} tone={tone} className={className}>
    <ul className="space-y-2">
      {content.messages.map((message, i) => (
        <Bubble key={i} message={message} />
      ))}
    </ul>
    {children}
  </MockFrame>
);

export default ChatMock;
