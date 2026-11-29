/**
 * Home chat mockups (HomeChatPanel configs). Buyer and reply lines are Roman Urdu chat text; every behaviour shown is
 * in docs/website/product-facts.md: night reply about 15 s after the buyer (2.1), day wait 6 min by default, 1 to 15
 * (2.1), assistant intro (2.1), demand only if confirmed in the last 2 days, with when it was confirmed and
 * "token se pehle tak" (2.2), otherwise the honest "confirm karke yahin batata hoon" line with no figure (2.2).
 * Names, units and times are invented for the illustration.
 */
import { HomeChatPanel } from "./HomeChatPanel";

/** WhatItDoes outcome card: "Replies when you're busy". */
export const NightReplyPanel = () => (
  <HomeChatPanel
    icon="moon"
    title="While you're busy"
    sub="Replies go out on your own number"
    label="Illustrative: at 11:40 pm a buyer asks about a DHA 6 plot and RightHand replies about 15 seconds later as the dealer's assistant. At 2:15 pm another buyer asks a demand; the dealer is busy, so after his 6-minute wait RightHand quotes the demand he confirmed that morning."
    rows={[
      {
        initials: "AR",
        name: "Ali",
        time: "11:40 pm",
        message: "DHA Phase 6, 10 marla plot abhi available hai?",
        reply: {
          text: "Ji, main Imran Estate ka assistant hoon. Owner se confirm karke yahin batata hoon.",
          meta: "RightHand · about 15 s later",
        },
      },
      {
        initials: "SK",
        name: "Sana",
        time: "2:15 pm",
        message: "Bahria Town 5 marla ki demand kya hai?",
        reply: {
          text: "Demand PKR 85 lakh hai, confirmed aaj 10:05 am. Token se pehle tak.",
          meta: "RightHand · 2:21 pm, after your 6 min",
        },
      },
    ]}
  />
);

/** Proof section, card 2: every quote carries when it was confirmed; no recent tap, no figure. */
export const QuoteStampPanel = () => (
  <HomeChatPanel
    icon="shield"
    title="Two buyers, two answers"
    sub="Only demand confirmed in the last 2 days goes out"
    label="Illustrative: one buyer asks about a unit confirmed today and gets the demand with the time it was confirmed. Another asks about a unit not confirmed in 2 days and hears it is being confirmed, with no figure, while the dealer gets a one-tap check."
    rows={[
      {
        initials: "UM",
        name: "Usman",
        time: "9:10 pm",
        message: "#12 DHA 6, 10 marla ka rate?",
        reply: {
          text: "Demand PKR 1.5 crore hai, confirmed aaj 6:10 pm. Token se pehle tak.",
          meta: "Confirmed today · sent",
        },
      },
      {
        initials: "HZ",
        name: "Hamza",
        time: "9:12 pm",
        message: "Bahria 8 marla wala abhi hai?",
        reply: {
          text: "Ji, main owner se confirm karke yahin batata hoon.",
          meta: "Not confirmed in 2 days · no figure",
          held: true,
        },
      },
    ]}
    strip={{ label: "Your phone", text: "Buyer waiting: #19 Bahria 8 marla still PKR 1.1 crore? Haan · Rate badla · Bik gaya" }}
  />
);
