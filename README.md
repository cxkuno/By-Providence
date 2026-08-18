# By Providence — Website + Checkout

A self-contained Next.js site, built to deploy on Vercel with Stripe handling payments. No Shopify, no theme editor — just this code.

What's in it:
- A real, server-side password gate (`middleware.js` + `/api/unlock`). The password is checked on the server and never appears in anything a visitor's browser can read — a real improvement over a plain HTML file, where the password is visible in the page source.
- The coming-soon page (hero, countdown to December, brand story, the two products, email capture).
- Working "Buy Now" buttons on both products, wired to Stripe Checkout (`/api/checkout`) — pick a size, click buy, land on Stripe's own secure, hosted payment page, get redirected back to a thank-you page after paying.

Nothing here needed npm-registry access to write, so I verified it by syntax-checking every file directly, not with a full `next build` (this sandbox blocks package installs). It follows the same middleware + Stripe Checkout pattern used across most production Next.js/Vercel/Stripe sites, but do a full test run yourself in Stripe test mode (steps below) before flipping it to real money.

## 1. Get the two accounts you need

**Stripe** (payments) — [stripe.com](https://stripe.com), free to create. Once you're in, stay in **Test mode** (toggle top-right of the dashboard) for now. Go to Developers → API keys and copy the **Secret key** (starts with `sk_test_...`). Don't share this key publicly or commit it to a public GitHub repo.

**Vercel** (hosting) — [vercel.com](https://vercel.com), free to create, easiest to sign up with GitHub.

**GitHub** (recommended, not strictly required) — [github.com](https://github.com), free. This is what makes Vercel auto-deploy every time you make a change; without it you'd redeploy manually via a command line tool each time.

## 2. Deploy — recommended path (GitHub → Vercel)

1. Create a new empty repository on GitHub (e.g. `by-providence-site`).
2. Upload this whole folder's contents into that repo. Easiest way with no command line: on the repo page, "Add file" → "Upload files," drag in everything from this folder (keep the folder structure — `app/`, `middleware.js`, `package.json`, etc.).
3. In Vercel, click **Add New → Project**, choose **Import Git Repository**, and pick the repo you just created. Vercel auto-detects it's a Next.js app — you don't need to change any build settings.
4. Before clicking Deploy, open **Environment Variables** on that same screen and add:
   - `STRIPE_SECRET_KEY` = your `sk_test_...` key from Stripe
   - `SITE_PASSWORD` = `czsyko` (or whatever you want the gate password to be)
5. Click **Deploy**. In a minute or two you'll get a live URL like `by-providence-site.vercel.app`.

Every time you push a change to the GitHub repo afterward, Vercel redeploys automatically.

## 3. Deploy — alternative path (no GitHub, using a terminal)

If you're comfortable with Terminal on your Mac:

```bash
cd by-providence-site
npm install -g vercel
vercel login          # opens your browser to sign in
vercel                # first deploy, answer the setup prompts
vercel env add STRIPE_SECRET_KEY
vercel env add SITE_PASSWORD
vercel --prod          # deploy to production with the env vars applied
```

## 4. Test it before it's real

1. Visit your new Vercel URL. You should land on the password screen.
2. Enter the password you set — you should land on the actual site.
3. Click "Buy Now" on either product — you'll land on a real Stripe Checkout page.
4. Use a [Stripe test card](https://docs.stripe.com/testing) — `4242 4242 4242 4242`, any future expiry date, any 3-digit CVC, any ZIP — to complete a fake purchase. You should be redirected to the "Thank You" page.
5. In your Stripe Dashboard (still in Test mode), check **Payments** — your test order should show up there.

## 5. When you're ready to actually sell in December

1. In Stripe, flip from Test mode to **Live mode** (top-right toggle), go to Developers → API keys again, and copy the **live** secret key (`sk_live_...`).
2. In Vercel: Project → Settings → Environment Variables → replace `STRIPE_SECRET_KEY` with the live key → redeploy.
3. To finish activating live payments, Stripe will also ask for your business details, bank account for payouts, and tax ID (EIN or SSN) — this is Stripe's own verification step and has to be done by you directly, the same as it would be with any payment processor.
4. Update `LAUNCH_DATE` near the top of `app/page.js` to your real date/time, and update the `middleware.js` gate — or just tell people the password — when you're ready for the world to get in.
5. Connect your real domain: Vercel → Project → Settings → Domains → add your domain and follow the DNS instructions it gives you.

## 6. What this doesn't do yet (and doesn't need to, for a 2-product launch)

- **Inventory tracking.** Stripe doesn't track stock counts. For two products and a small first run, you can watch orders come in via the Stripe dashboard and manually take a size out of rotation (edit the `sizes` array in `app/page.js` and redeploy) if it sells out. If volume grows later, that's when a proper inventory system earns its keep.
- **Real email capture.** The "Join The List" form currently just shows a thank-you message in the browser — it isn't stored anywhere yet. Wire it to Klaviyo (or Vercel's own KV storage) when you're ready to actually build that list.
- **Sales tax.** Stripe Tax can calculate this automatically but it's an opt-in, paid add-on (small % fee) you turn on in the Stripe Dashboard under Settings → Tax once you've registered for a sales tax permit in the states you'll ship to (New York, at minimum).

## File map

```
middleware.js              -- the real password gate (runs before every page)
app/api/unlock/route.js    -- checks the password, sets the unlock cookie
app/api/checkout/route.js  -- creates a Stripe Checkout session
app/locked/page.js         -- the password screen UI
app/page.js                -- the actual site (hero, story, products, signup)
app/success/page.js        -- shown after a successful Stripe payment
app/components/Seal.js     -- the reusable "BP" monogram mark
app/globals.css            -- all styling
```
