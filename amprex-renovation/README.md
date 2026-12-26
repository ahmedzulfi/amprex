# AMPREX renovation marketing website

Static pages generated from `site/content.js` and the shared layout in `site/build.js`. Edit those sources and run `node site/build.js` to regenerate the checked-in HTML, sitemap and robots file. Shared styles and the responsive WebP hero are in `assets/site/`. The site can be served without a frontend build step.

The homepage explains the offer. The Pilot page contains scope, eligibility and conditional offer terms. About explains who the agency works with and introduces founder Aseer Khan. The Resources menu links to the renovation blog and the Alpamayo case study. Contact collects pilot enquiries. Old generic articles, services and unrelated case studies have been retired. The original testimonial wording is stored in site/recommendations.json. The legacy performance-marketing URL redirects to The Pilot.

The modern home images are design concepts, not photographs of client work.

## Deployment
Use a separate Vercel project with this repository at its root. Choose Other, leave the output directory at the project root and keep the Node function at /api/contact. The HTML is already built. Set SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS and CONTACT_EMAIL in Vercel for production. Use the variable names in .env.example and keep all credentials out of Git. Confirm delivery to the agency inbox on the new deployment before moving either domain. Keep the previous project and its settings intact for rollback.

## Form tracking

The shared `assets/tracking.js` initializes Pixel `1100681762872290` once per document. A delivered contact enquiry sends the standard `Lead` event. A newsletter subscription sends the custom `NewsletterSignup` event, so newsletter signups do not count as contact leads. Validation errors, honeypot submissions and SMTP failures do not send conversions.

The API must have working SMTP credentials. Missing SMTP configuration returns an error instead of reporting a successful submission. Contact email links use `hello.amprex@gmail.com`; template telephone links now point to that email because no business phone number was supplied.

### Optional Conversions API

Server tracking is disabled by default. To enable it, configure these server-only Vercel environment variables after reviewing the website's consent and privacy requirements:

- `META_CAPI_ENABLED=true`
- `META_CAPI_ACCESS_TOKEN`: the token for this dataset; never commit it or put it in browser code.
- `META_GRAPH_API_VERSION`: a supported Graph API version from Meta's current setup instructions.
- `META_TEST_EVENT_CODE`: optional code from Events Manager for verification; remove it after testing.

Browser and server conversions share the same event name and ID for deduplication. Server events include hashed email/phone and available browser identifiers. Source URLs exclude query strings. A CAPI outage does not turn a delivered email into a failed enquiry.

After deployment, use Events Manager Test Events to verify one contact `Lead`, a separate newsletter event, and browser/server deduplication if CAPI is enabled. Local simulations do not prove delivery to Gmail or Meta in production.

## Google Analytics 4

AMPREX Website uses measurement ID `G-3GP7PB10WQ` (web stream `16222242465`) owned by `hello.amprex@gmail.com`. All generated pages load `assets/ga4.js` through their existing shared tracking script.

Google Analytics loads only after the visitor chooses **Allow analytics**. **Reject analytics** keeps it disabled. The fixed **Analytics preferences** button allows withdrawal; choices expire after 180 days. These controls apply to GA4 only; the existing Meta integration is separate. Google advertising consent stays denied, Google Signals and ad personalization are disabled, and optional account data sharing is disabled.

One automatic `page_view` records each full document load. Stream history-based page views, automatic form interactions and site search are disabled to avoid duplicate views and counting attempted submissions as delivered leads. Scrolls, outbound links, video engagement and file downloads remain enabled. Successfully delivered contact forms send `generate_lead`; newsletter delivery sends `newsletter_signup`, each deduplicated by submission ID. No names, emails, phone numbers, messages or submission IDs are sent to GA4. Page URLs keep only campaign UTM parameters; referrers omit queries and fragments. Never put personal data in UTM values or page paths.

After merging and deployment, accept analytics on the public site and check GA4 **Realtime** for `page_view`. Test one successful contact submission and verify `generate_lead`; failed submissions must not produce it. Use **Reports > Acquisition > Traffic acquisition** for session source/medium and **Demographic details** for country. Reports begin after deployment and consent; historical visits are not backfilled. Tag blockers and denied consent can reduce measured visits.

Suggested campaign URL: `https://www.amprexhq.com/?utm_source=instagram&utm_medium=paid_social&utm_campaign=amprex_awareness&utm_content=ad_1`. Use distinct `utm_content` for each creative and the correct platform/source in each link.

## Local verification

Install the locked dependency with `npm ci` and run `node --test tests/*.test.js`. Start the local-only preview with `node tests/serve.js` and open http://127.0.0.1:4173/. Set `AMPREX_PREVIEW_PORT` to use a different port. The preview simulates delivery, captures Pixel calls locally and blocks external analytics requests. Use `fail@example.com` to simulate a delivery error. No mail or events are sent to production by the preview.
