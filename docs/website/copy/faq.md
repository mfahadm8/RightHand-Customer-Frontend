# FAQ copy: reasoning (builder copy:faq)

File: `src/content/site/v2/faq.ts` (`homeFaq`, `howItWorksFaq`, `onboardingFaq`). Sources: product-facts.md sections 2, 4, 6 and 8; copy-process.md 6.7.

## Rules applied (copy-process 6.7)

- Each question is a real dealer objection from product-facts section 6, in his voice, under 10 words.
- Each answer starts with a direct answer (Yes / No / Not yet / the price) and runs 28-32 words.
- Admit limits: "Nobody can honestly promise no risk", "Not yet, voice notes are coming soon".
- No question repeats across pages. The FAQ section renders every item and emits FAQ JSON-LD, so duplicates would also duplicate structured data.
- Banned words avoided: "zero risk", "final price", "24/7", "templates", "QR", "coexistence", "48h" (written "in the last 2 days").

## Why twelve, split four per page

The brief asked for twelve objections. CI's FAQ uses five; four per page keeps each list short and places each question where the reader meets it:

| Page | Reader's question at that point | Items |
|---|---|---|
| Home | "Can I trust this with my number and my buyers?" | Unconfirmed rate; ban risk; will buyers know it's a bot; cost and who pays WhatsApp |
| How it works | "What does it actually do in a chat?" | I reply myself; Urdu / Roman Urdu; dealer groups; voice notes |
| Onboarding | "What does starting cost me in time, money and control?" | Setup time; credit card; cancel; chats and data |

## Fact check per answer

| Question | Fact (product-facts) |
|---|---|
| Unconfirmed rate | 2.2: only a demand confirmed in the last 2 days, never "final"; other amounts blocked, "owner se confirm"; 2.4: 10-minute Undo |
| Ban risk | 2.11: replies only to people who messaged first, no broadcasts, proactive only from RightHand's number to him; "never can't get banned" |
| Bot | 2.1: introduces itself as the business's assistant, says plainly it is automated, never claims human; 2.10: hands over on "insaan se baat" |
| Cost | 4: PKR 15,000 solo, 25,000 office, first month 5,000; 2.11: all Meta and AWS costs are Varcaz's |
| Reply myself | 2.1: waits the reply delay (6 min default), sends nothing if he writes, chat his until 7 quiet days |
| Language | 2.1: English, Roman Urdu, Urdu script; tone from his typed replies, never facts or prices |
| Groups | 3: groups, Status, messaging owners or co-brokers are out of scope. The answer states the limit; it does not market groups |
| Voice notes | 3 safe wording; 2.10: media with no text goes to the dealer; 2.8: stock updates typed or forwarded |
| Setup time | 2.12: tap link, Facebook login, confirm; 5 step 4: stock drafted, nothing quotable until confirmed. No duration stated (see open item) |
| Credit card | 4: no credit card; payment "arranged at setup" until JazzCash/Easypaisa is confirmed |
| Cancel | 2.11 off switch; 6: disconnect any time, cancel with one WhatsApp message; 4: no lock-in |
| Data | 2.12 past chats imported for stock, tone and old clients; 2.9 buyer wants kept up to 60 days. "Personal details stripped" left out (section 3, check before using) |

## Left out on purpose

- Old clients, keeping the number, bargaining and munshi taps: home.ts `homeFaqCopy` proposes them, but home sections already answer them; keeping them out of `homeFaq` follows "answers do not repeat earlier sections".
- Any setup duration (2.5 hours visit vs phone-only) until Fahad picks the onboarding lead message.
