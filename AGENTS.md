# AGENTS.md: rules every agent and person follows in this repo

Read and follow [CLAUDE.md](CLAUDE.md) first: it holds every rule for this repo, including **Do not overengineer** and **Stay free**. This file adds the free-tier limits in detail (Fahad, 7-8 Dec 2026). Where it is stricter, it wins.

## 1. Free tier only, no paid AWS resource without Fahad's OK

AWS account `393764322626`, region `ap-southeast-2` (profile `callsinsight`). Production runs for paying businesses at a price of at most USD 15 a month each, so idle cost must be zero and every resource must stay inside AWS's always-free limits.

- **Never create anything that bills on its own, even USD 1**, without Fahad's written OK in the thread. If a change would leave the free tier, stop and ask, with the monthly cost.
- **Allowed, within these limits:**

  | Service | Stay under |
  |---|---|
  | CloudWatch alarms | 10 per account (all stages together); alarm on account-wide metrics, not one per Lambda |
  | CloudWatch custom metrics (incl. log metric filters) | 10 |
  | CloudWatch dashboards | 3 (prefer none) |
  | CloudWatch Logs | 5 GB ingested a month; retention 7 days dev, 30 days prod |
  | AWS Budgets | 2 budgets (action-enabled budgets included) |
  | Lambda | 1M requests and 400,000 GB-seconds a month; no provisioned concurrency |
  | API Gateway HTTP API | throttle every route (prod: 5 req/s, burst 20) |
  | DynamoDB | on-demand, 25 GB; no GSIs without the data-model review |
  | SQS / SNS | 1M requests a month; SNS e-mail only (no SMS) |
  | EventBridge Scheduler | 14M invocations a month |
  | S3 | private buckets, no versioning in dev, lifecycle where data expires |
  | CloudFront | 1 TB and 10M requests a month |
  | Cognito | Lite tier, TOTP (never SMS MFA) |
  | SSM Parameter Store | standard parameters only (no advanced, no Secrets Manager) |
  | Bedrock | pay per token only, behind the budget's automatic deny action |

- **Never, without an ADR and Fahad's OK:** NAT gateway, EC2, ECS/Fargate, ALB, RDS, OpenSearch, ElastiCache, WAF, Shield Advanced, customer-managed KMS keys, Secrets Manager, Route 53 hosted zones, X-Ray, detailed monitoring, provisioned concurrency, SMS, Transcribe (voice is off).
- **Dev and prod are never deployed together in this account** (a third budget and a second alarm set would leave the free tier).
- **Domains are not on AWS.** No Route 53. Use the default execute-api and cloudfront.net addresses; a custom name is a CNAME at Fahad's DNS provider.
- **Third-party free tiers are welcome** where they replace a paid AWS service (for example Deepgram credit for transcription), but adding a vendor needs Fahad's OK.

## 2. Guards that must stay in place

- The account budget (USD 20) counts spend **before credits** and e-mails Fahad; at USD 18 it attaches a deny-Bedrock policy to every Lambda role that calls a model. Any new Lambda that calls Bedrock goes into that list (a test enforces it).
- Infra tests assert the alarm count (at most 10) and the throttles. Keep them passing; do not raise limits to make a test pass.
- The monthly reply cap per business (`monthly_free_replies`, 950) stays on.
- Every change that touches `infra/` states its monthly cost at idle and at expected use in the PR.

## 3. How we work (summary of CLAUDE.md)

- Production quality: this serves paying businesses, not a demo.
- Do not overengineer: the fewest lines; nothing enabled in production until Fahad understands it.
- Nothing hidden: anything the backend stores or does has an admin screen; problems raise alerts.
- No keyword lists or if-else parsing for language; a model-based interface instead.
- No secrets, phone numbers or customer data in code, chat or files.
