import { chatLabels } from "@/content/site/blocks.en";
import { mockText } from "@/content/site/common.en";
import type { ControlCardContent } from "@/content/site/types";
import { cn } from "@/utils/cn";
import { MockButtons, MockFrame } from "./ChatMock";
import RichText from "./RichText";

/** The card body: text lines with button chips and an optional Undo. */
export const ControlCard = ({ content }: { content: ControlCardContent }) => (
  <div className="space-y-3 rounded-lg rounded-tl-sm bg-white p-3 text-[14px] leading-[1.45] text-neutral-900 shadow-sm">
    {content.lines.map((line) => (
      <div key={line.text}>
        <p>
          <RichText text={line.text} />
        </p>
        {line.buttons && <MockButtons labels={line.buttons} />}
      </div>
    ))}
    {content.undo && (
      <p className="border-t border-neutral-100 pt-2 text-[12px] font-medium text-neutral-500">{mockText.undo}</p>
    )}
  </div>
);

interface ControlCardMockProps {
  content: ControlCardContent;
  label?: string;
  tone?: "light" | "dark";
  className?: string;
}

/** A card RightHand's own number sends to the dealer. Always tagged "Illustrative". */
export const ControlCardMock = ({ content, label = chatLabels.righthand, tone, className }: ControlCardMockProps) => (
  <MockFrame label={label} caption={content.caption} tone={tone} className={cn(className)}>
    <ControlCard content={content} />
  </MockFrame>
);

export default ControlCardMock;
