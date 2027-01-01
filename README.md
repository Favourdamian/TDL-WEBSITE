# The Damian Label (TDL)

Website, booking system and owner portal for **The Damian Label**, a hair and nail studio on Ago Palace Way, Lagos, Nigeria.

| Part | Built with |
| --- | --- |
| Website | React 18, Vite, Tailwind CSS |
| Server functions | Vercel Functions (`api/`) |
| Database and owner login | Supabase |
| Online payments | Paystack |
| Booking emails | EmailJS |

## Features

**For customers**

- Service pricelist with per-finger nail design add-ons
- Three-step booking: service, date and time, then payment
- ₦5,000 deposit or full payment, through Paystack (a processing fee is added to the customer's total) or bank transfer
- Printable receipt, Google Calendar link and WhatsApp summary
- Custom order form with up to 6 reference photos, sent through WhatsApp
- Before/after comparisons, work gallery, FAQ and aftercare guide

**For the owner**

- See new orders as they arrive, then confirm or decline payments
- Record cash or transfer balances and mark services completed
- View daily, weekly and monthly sales
- Set working days, block dates or pause bookings
- Change the bank details customers see, and control email alerts

To open the owner portal, add `?admin` or `#owner` to the website address, press **Ctrl + Shift + O**, or tap the TDL logo quickly 3 times.

## Run it locally

You need Node.js 22 or newer.

```bash
npm install
cp .env.example .env    # then fill in your keys
npm run dev             # http://localhost:3000
```

The website opens without keys, but booking and the owner portal need them.

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the website and the server functions |
| `npm run check-setup` | Checks your `.env` keys and database, and says what to fix |
| `npm test` | Runs the backend tests (no keys or internet needed) |
| `npm run build` | Builds the production site into `dist/` |
| `npm run preview` | Shows the built site, without the server functions |

## Set up the backend

Do steps 1–4 before putting this version online. Booking does not work without them.

### 1. Create the database

Create a project at [supabase.com](https://supabase.com). Open **SQL Editor**, paste all of [`supabase/migrations/20261230000000_init.sql`](supabase/migrations/20261230000000_init.sql) and run it once.

### 2. Create the owner login

1. In **Authentication > Users**, add a user with your email and a password of at least 12 characters. Mark the email as confirmed.
2. In the SQL Editor, run this with your email:

   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'YOUR-EMAIL';
   ```

3. In the Authentication settings, turn off new user sign-ups.

### 3. Add the keys

In Vercel, open **Project > Settings > Environment Variables** and add these:

| Name | Where to find it | Secret? |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | Supabase project settings | No |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase API keys | No |
| `SUPABASE_SECRET_KEY` | Supabase API keys | **Yes** |
| `PAYSTACK_SECRET_KEY` | Paystack API settings | **Yes** |
| `EMAILJS_SERVICE_ID` | EmailJS email services | No |
| `EMAILJS_TEMPLATE_ID` | EmailJS templates (customer receipt) | No |
| `EMAILJS_OWNER_TEMPLATE_ID` | EmailJS templates (owner alert, optional) | No |
| `EMAILJS_PUBLIC_KEY` | EmailJS account | No |
| `EMAILJS_PRIVATE_KEY` | EmailJS account | **Yes** |
| `GOOGLE_SHEET_KEY` | Make up any random text of 32+ characters (optional, for the Google Sheet) | **Yes** |

Put the same values in your local `.env` file and run `npm run check-setup`. It tells you what is missing without changing anything.

Without the Paystack key, customers can only choose bank transfer. Without the EmailJS keys, bookings still work but no emails are sent.

### 4. Deploy

The server functions run in Dublin (`regions` in `vercel.json`) because the database is in Ireland. If you move the database, change this too.

Deploy again after adding or changing a key. Vercel only applies changes on the next deployment.

### 5. Connect Paystack

1. In the Paystack dashboard, set the webhook URL to `https://YOUR-DOMAIN/api/paystack-webhook`.
2. Make a payment using your test key (`sk_test_...`) and check that the order appears in the owner portal.
3. Replace the test key with your live key and deploy again.

### 6. Connect email

1. Create an EmailJS template from [`email-template.html`](email-template.html).
2. In the template, set **To Email** to `{{to_email}}`, **Reply To** to `{{reply_to}}` and **Subject** to `{{subject}}`.
3. In the EmailJS security settings, allow API access from non-browser applications.
4. In the owner portal, open **Sound & Alerts**, save your owner email and send a test email.

Customers get one email when they book and a thank-you email when you confirm their payment in the portal.

### 7. Turn on visitor numbers

In the Supabase SQL Editor, run [`supabase/migrations/20261231120000_visits.sql`](supabase/migrations/20261231120000_visits.sql), then [`supabase/migrations/20270102000000_visitor_chart.sql`](supabase/migrations/20270102000000_visitor_chart.sql), then [`supabase/migrations/20270102120000_visit_sources.sql`](supabase/migrations/20270102120000_visit_sources.sql). The numbers appear in the owner portal under **Visitors**. Only the live website is counted, and devices that have logged in to the portal are skipped.

### 8. Move old orders

If you used the earlier version, open the portal in the same browser you used before. Click **Move to Database** to bring over the orders and settings saved there.

To record money a client paid on top of what was asked for (**Client Paid More** on an order), run [`supabase/migrations/20270101120000_extra_paid.sql`](supabase/migrations/20270101120000_extra_paid.sql) in the Supabase SQL Editor first.

### 9. Link a Google Sheet (optional)

The sheet collects bookings every 10 minutes. Orders deleted in the portal stay in the sheet.

1. In the Supabase SQL Editor, run [`supabase/migrations/20261231000000_sheet_export.sql`](supabase/migrations/20261231000000_sheet_export.sql).
2. Add `GOOGLE_SHEET_KEY` in Vercel and deploy.
3. Create a Google Sheet, open **Extensions > Apps Script** and paste in [`google-sheet/Code.gs`](google-sheet/Code.gs).
4. Paste the same key into the `KEY` line and save. Choose `setup`, click **Run** and allow access.

Anyone who can open the sheet can see customer details, and anyone who can edit it can also see the key. Keep it private.

## How a booking works

1. The customer submits their choices. The server works out the price and checks the date is open.
2. **Bank transfer:** the order is saved as *Pending Verification*.
   **Paystack:** the customer pays on Paystack's page. The order appears in the portal only after the server confirms the payment with Paystack.
3. The owner checks the money arrived and confirms the order in the portal.

## Security

- Never commit `.env` or share secret keys. Anything named `VITE_` is visible to everyone, so never put a secret in one.
- Visitors cannot reach the database directly. Only accounts in the `admins` table can read or change orders.
- The owner's login ends when the browser tab is closed.
- If you forget the owner password, reset it in Supabase under **Authentication > Users**.

## Promo codes and the spin wheel

The server picks each spin result. About 0.3% of spins win a discount and 1% win the VIP perk. Each discount creates a code that works for one booking within 14 days. To change the odds or prizes, edit `server/wheel.js`, and keep the wording in `WHEEL_PRIZES` (`src/App.jsx`) the same.

To make your own code, run this in the Supabase SQL Editor. Use capital letters for the code:

```sql
insert into public.promo_codes (code, type, value, name, single_use, expires_at)
values ('YOURCODE', 'percent', 10, '10% off', false, '2027-12-31');
```

Use `'fixed'` instead of `'percent'` for an amount in naira. Set `single_use` to `true` if only one booking may use it.

## Common changes

| To change | Edit |
| --- | --- |
| Prices, services, add-ons, deposit or time slots | `shared/catalog.js` |
| The pricelist table and FAQ wording (update these too when a price changes) | `src/App.jsx` |
| Phone number, address or social links | `SALON_INFO` in `src/App.jsx` |
| Working days, blocked dates or bank details | The owner portal |

## Project structure

```text
api/            Server functions: bookings, payments, webhook, settings, promo codes, spin wheel, test email, Google Sheet, visitor count
scripts/        Setup checker
server/         Code the server functions share: database, Paystack, email, checks
shared/         Prices and booking rules used by both website and server
src/App.jsx     The website and owner portal
src/owner.js    Owner login and database access
src/api.js      Calls from the website to the server functions
src/visits.js   Counts visitors for the owner portal
src/styles.css  Custom styles
google-sheet/   Script for the optional Google Sheet
supabase/       Database tables and access rules
tests/          Backend tests
public/         Images and audio
```

## Studio contact

- **Address:** Ago Palace Way, Lagos, Nigeria
- **Phone / WhatsApp:** +234 810 002 4096
- **Instagram:** [@the_damian_label](https://www.instagram.com/the_damian_label)
- **TikTok:** [@thedamianslabel](https://www.tiktok.com/@thedamianslabel)
