## Goal
Get `tonyssweetshop.ca` (purchased at Squarespace) live as the website AND wire up the contact form to actually deliver messages to `tonyssweetshop@gmail.com`.

## What you'll do at Squarespace (DNS records)
You'll add these records in Squarespace Domains → tonyssweetshop.ca → DNS Settings. I'll give you the exact values once we start; below is the shape so you know what's coming.

**For the website (root + www):**
- A record — Host: `@`, Value: `185.158.133.1`
- A record — Host: `www`, Value: `185.158.133.1`
- TXT record — Host: `_lovable`, Value: (verification string Lovable shows you)

**For email sending (subdomain `notify.tonyssweetshop.ca`):**
- 2× NS records — Host: `notify`, Values: `ns3.lovable.cloud` and `ns4.lovable.cloud`
  (Lovable then manages SPF / DKIM / MX inside that subdomain automatically.)

## What I'll do in the app

1. **Connect the custom domain** — open Project Settings → Domains, add `tonyssweetshop.ca` and `www.tonyssweetshop.ca`. Lovable will display the exact A + TXT values for you to paste into Squarespace.
2. **Set up the email sender domain** — trigger the email setup dialog for `notify.tonyssweetshop.ca`. Lovable will display the NS records for you to paste into Squarespace.
3. **Set up email infrastructure** — provisions the queue, send function, suppression list, and cron worker (one click on my end, nothing for you to do).
4. **Create the contact-form email template** — a clean "New contact form message" email containing the sender's name, email, subject, and message, with `reply-to` set to the sender so you can hit Reply in Gmail and respond directly.
5. **Wire up `src/pages/Contact.tsx`** — replace the mock `setTimeout` with a real call to the send function. Keep the existing success toast + form-reset behavior; add an error toast on failure.

## Timeline
- DNS propagation: minutes to a few hours typically; up to 72h worst case.
- Until the email subdomain verifies, the contact form will queue messages and deliver them automatically once DNS goes through — nothing breaks in the meantime.
- The website domain goes live once the A records propagate and SSL provisions (automatic).

## Nothing changes visually
Same Contact page, same form, same success toast — just real delivery behind it. Site looks identical at the new domain.
