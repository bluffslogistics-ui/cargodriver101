# CargoDriver101

Public marketing and sales site for CargoDriver101, a training company with self-paced courses for people who want to become cargo van drivers or owner-operators.

The site is meant for cargodriver101.com later. DNS is handled separately.

## Pages

- `/` home
- `/courses` course overview
- `/products/companies-list`
- `/products/quick-start`
- `/products/pricing-profit`
- `/products/hipaa-osha`
- `/products/full-system`
- `/jobs` third-party cargo van and courier openings
- `/jobs/[id]` listing detail
- `/post-a-job` paid 30-day listing form
- `/admin/jobs` listing review, protected by the admin token
- `/about`
- `/contact`
- `/terms`
- `/privacy`
- `/refund`
- `/thank-you`
- `/access`
- `/get-back-into-my-course`
- `/learn/[course]` student pages, opened after a verified purchase

## Checkout

Buy buttons stay in a coming-soon state until `STRIPE_SECRET_KEY` is set on the published app. Checkout uses Stripe Checkout with a one-time payment per product. Job listings use the same checkout and cost $10 for 30 days. Job listing fees are not refundable.

After payment, `/thank-you` verifies the Checkout Session, opens the purchased course, and shows a permanent signed access link tied to that Stripe session. The link does not expire. The Full System also opens the companies list, Quick Start, Pricing and Profit, and HIPAA + OSHA Bloodborne Pathogens Training in English and Spanish. Buying a lower-priced product does not create a credit toward a higher-priced product. `/get-back-into-my-course` emails that link after checking paid Stripe checkout sessions for the purchase email. The recovery page never displays the link. Access-link email uses `RESEND_API_KEY`. Webhook fulfillment uses `STRIPE_WEBHOOK_SECRET` at `/api/stripe/webhook`.

## Course files

Lessons, quizzes, and downloads live in `content/<course-slug>/`. Each lesson is a markdown file listed in `course.json`. The Full System reuses the Quick Start modules as modules 1–5 and the Pricing and Profit modules as modules 7–11. HIPAA + OSHA Bloodborne Pathogens Training lives in `content/hipaa-osha/en/` and `content/hipaa-osha/es/`. Until the finished files arrive, those folders hold clearly marked placeholders, and checkout for that $39 product stays closed. Do not put paid course files in `public/`.

## Job board

Seed listings are third-party openings with source links. They expire 30 days after they are posted. Paid listings stay pending until an admin approves them. Admin access uses `CARGODRIVER101_ADMIN_TOKEN`.

## Copy rules

Call CargoDriver101 a training company. Courses end with a completion message. Do not mention a completion award. Do not promise work, loads, contracts, or income. Job listings come from third parties. CargoDriver101 does not hire drivers or guarantee work.
