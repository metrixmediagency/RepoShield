# METRIX Technologies — Product Roadmap & Feature Backlog

> **Last Updated:** December 2026  
> **Core Rule:** Never build Phase 2 or Phase 3 features before closing the first 10 paying clients on the Phase 1 product.

---

## 💰 PRICING TIER ARCHITECTURE (Future Upgrade — Implement After Phase 3 is Live)

The 3-tier structure follows a **Capture → Retain → Monetize** progression. Venues naturally self-upgrade as their diner database grows and they see direct revenue from it.

| | **Tier 1 — Starter** | **Tier 2 — Growth** | **Tier 3 — Pro** |
| :--- | :--- | :--- | :--- |
| **Core Job** | Capture customers (Manual) | Retain & bring them back (Autopilot) | Monetize directly |
| **Features** | VIP Capture (`30d Proof Pilot`), Floor Shield, Direct Google Reviews, Table Service Calls, Optional Manual Prepaid WA Ad-Coin Blasts | Tier 1 + Digital Stamp Cards (`QR + WA Utility`), Birthday & Anniversary Auto-Triggers (`-3d`), 30-Day Win-Back Autopilot, Post-Meal Review Auto-Pings, Scheduled/Segmented WA Broadcasts (`credits`), Staff VIP/Speed Leaderboard (`PWA`), Weekly Owner WA ROI Digest | Tier 2 + D2C WhatsApp Ordering, Table Payments, Hyperlocal Fleet Dispatch / Private Consumer Wallet App (`15+ Paid Venues`) |
| **Price** | ₹2,500 / month | ₹4,500 / month | ₹7,500 / month + ₹20 D2C service fee per order |
| **Who buys** | First-time venues capturing lists & table alerts | Venues with 200+ VIPs wanting hands-free repeat visits & staff accountability | Established venues ready to replace aggregator orders |
| **Phase** | Live today | Phase 2 | Phase 3 |

> **Tier 1 vs. Tier 2 Boundary Rule:** **Tier 1 (`₹2,500`) = Manual Only** (venue manually views Vault & manually sends paid Ad-Coin blasts). **Tier 2 (`₹4,500`) = Autopilot Retention & Accountability** (system runs Birthday/Anniversary triggers, 30-day Win-Back nudges, Post-Meal review pings, Loyalty Stamp Cards, Weekly Owner ROI digests, and Staff leaderboards automatically).

> **D2C Service Fee Note:** The ₹20 per D2C order fee is charged to the **customer** (not the restaurant) as a transparent convenience fee — shown as a separate line item at checkout. Razorpay settles ₹20 to ONEGRV and food revenue directly to the venue. Zero RBI PA licence risk.

> **Sales Narrative:** *"We start you on Starter at ₹2,500/month. In 90 days, you will have 500–1,000 local diners in your private database. At that point, Growth at ₹4,500/month lets you broadcast directly to all of them and bring them back automatically on their birthdays. When you are ready to fully cut out Zomato — Pro handles your direct deliveries end-to-end."*

---

## ✅ PHASE 1 — Live & Deployed (Core MVP)
Features actively selling to restaurants and cafes today:

- **VIP Guest Capture & DOB Quality Guards (`portal.js?v=6.9`):** Diner scans QR → enters Name, WhatsApp, validated Birthday (`dynamic month days, Day+Month check, & [SAME_DAY_DOB] warning` + optional Anniversary) → joins VIP Dining Club in <3 seconds, plus VIP-gated Guest Wi-Fi unlock.
- **Digital Gift Card Wallet & Verified Repeat Proof (`portal.html` + `counter.html`):** VIP opt-in issues a 1-time Digital Gift Card (`MTX-XXXX`, owner-customizable offer / `Min ₹500+` / `14-day` expiry / strict `Next Visit Only` same-day lock) to force and measure returning tables during 30-day trials.
- **Billing & Floor Counter Terminal (`counter.html`, `no-cache`):** Separate Email/Phone + Password staff screen beside POS displaying real-time Floor Bells and privacy-safe 4-digit Guest Gift Card lookup (`dynamic bill brackets` + Tier 2 Loyalty stamp check-in preview) without exposing full VIP lists or owner settings.
- **3-Second Floor Shield & Table Service:** Diner taps "Water Refill / Call Waiter / Request Bill / Complaint" → triggers Live Floor Radar, `counter.html` bell, `ntfy.sh` push alerts, and `/api/whatsapp-alert` via verified Meta WhatsApp Cloud API (`Metrix` / `+91 83296 28293` configured in Vercel; pending final `metrix_table_alert` template submission).
- **Direct Google Review Link:** Transparent unconditional "Review on Google" quick action (`#hub-gmb-link`) when configured by the venue.
- **Dynamic Metallic Flyer Generator:** 3-color customizable 100mm × 155mm standee PDF, print-ready, branded per venue (`flyer.html`).
- **Client Dashboard (`dashboard.html`):** Venue operator view — deduplicated live VIP Vault (`New` vs `Repeat` + `🎁 Code / Redeemed` tags, live `Gift Cards Redeemed` KPI, view-only without bulk CSV export), Gift Card & Counter Password controls, floor alert routing, Visual Menu uploader, Guest Wi-Fi controls, and branded Standee Print launcher.
- **Multi-Venue `[VID]` Isolation (`supabase_config.js`):** Embeds `[VID:<venueId>]` across events with shared `MetrixCloud.parseVenueLedger()` so restaurants with identical names or mid-trial renames stay strictly separated.
- **Field Sales CRM (`team.html`):** City-isolated Goa & Mumbai pipelines separating `Cold Targets` from active `Sales Funnel` talks with `#1 -> Last` visit ordering and 3 separate value-driven follow-up triggers (`FU #1 / #2 / #3`).
- **Partner Portal (`partner.html`):** Supabase-synced agency partner onboarding and multi-venue portfolio management.
- **Admin Console (`admin.html`):** Founder impersonation, remote Email / Portal Logo / Wi-Fi / WhatsApp / Tier overrides, and global Supabase telemetry.
- **Live Router (`live.html`):** Scanned standees hit `live.html?id=<venueId>`, pulling `portal_url` from Supabase and redirecting to the custom branded venue portal with optional `&table=` tag.

---

## 🔜 PHASE 2 — Next 3 to 6 Months (After First 10 Clients)

### 1. Digital Stamp Card / Punch Card Loyalty
- **What:** A "Buy 9 coffees, get 1 free" digital stamp card mechanic embedded inside the METRIX portal.
- **Why:** Directly competes with Stampmate and Apple Wallet loyalty platforms. Powerful for high-frequency venues (specialty coffee roasters, shisha lounges).
- **How:** Cashier stamps `+1 Stamp` / claims reward inside `counter.html` via 4-digit phone lookup (`[STAMP_CHECKIN]` / `[STAMP_REWARD_CLAIMED]`) to eliminate self-stamping fraud; guest sees live stamp dots (`#vip-stamp-box`) inside `portal.html`. Automated WhatsApp reward trigger queues cleanly with Tier 2 unlock.
- **Status / Dev Effort:** Counter & guest wallet UI already built and Tier-2 gated (`growth` / `pro`); ~1 to 2 days remaining for automated WhatsApp Utility stamp trigger.
- **Inspiration:** Stampmate, Stamp Me, Apple Wallet passes.

### 2. WhatsApp D2C Direct Ordering — Manual Bridge (Zero Dev Required)
- **What:** Once METRIX captures a diner's WhatsApp number at the table, the restaurant can instantly start receiving direct orders via WhatsApp — no portal, no tech build, no aggregator commission.
- **How it works:** Diner craves the restaurant on a Wednesday night → they already have the restaurant's WhatsApp number (shared via VIP welcome message) → they message directly → restaurant staff confirms and shares a UPI payment link → owner arranges own delivery or books Borzo/Yango on-demand.
- **METRIX's role:** We capture the relationship. The commerce happens naturally on WhatsApp. Zero build required from engineering.
- **Why Phase 2:** This is the fastest possible path to proving the anti-aggregator value proposition to restaurant owners. No dev time, no compliance overhead — just results.
- **Dev Effort:** 0 days. Already enabled the moment VIP capture is live.

### 3. Scheduled & Segmented WhatsApp Broadcast Engine (Owner Dashboard)
- **What:** While Tier 1 venues can run single manual Ad-Coin blasts (`1 Coin = ₹1`, `2 Coins/msg`), Tier 2 unlocks automated audience segmentation (`New VIPs`, `Repeat Diners`, `30d+ Inactive`, `High-Value Birthdays`) and scheduled campaign calendars.
- **Why:** Prevents list burnout (`never spamming the full database`) and turns slow Mon–Thu nights into scheduled repeat traffic.
- **How:** Integrates with WhatsApp Business API (Meta Cloud API / approved BSP middleware).
- **Dev Effort:** ~1 week.

### 4. Birthday & Anniversary Auto-Trigger Engine (Group Bookings)
- **What:** 3 days before a captured diner's birthday (or anniversary), system automatically sends a personalized WhatsApp from the restaurant: *"🎂 Your birthday is on Friday! Chef has something special reserved for you at Peep Kitchen. Bring the gang!"*
- **Why:** Birthday tables = groups of 4 to 8 people = highest-bill tables of the month. Fully automated, zero owner effort.
- **Dev Effort:** ~2 days (Supabase scheduled function + WhatsApp API trigger).

### 5. 30-Day "Win-Back" Autopilot (`Miss You` Retention Trigger)
- **What:** Automatically detects any VIP diner who has not scanned back into the venue for 30–45 days and dispatches a weekday-only return perk (`Mon–Thu`).
- **Why:** Recovers churning regulars automatically without the owner remembering to pull lists or run manual blasts.
- **Dev Effort:** ~2 days (scheduled Supabase repeat-visit check + WhatsApp trigger).

### 6. Post-Meal Google Review Auto-Ping (`+2 Hrs After Scan`)
- **What:** Automatically sends a polite thank-you WhatsApp ping (`Utility/Service template`) ~2 hours after a guest scans at the table, with a direct 1-tap Google review link.
- **Why:** Captures genuine reviews when guests reach home relaxed, lifting review velocity far above table buttons alone.
- **Dev Effort:** ~2 days.

### 7. Staff Management App / PWA (`Speed & VIP Leaderboard`) + Weekly Owner WA ROI Digest
- **What:** Lightweight staff view/PWA tracking which waiter/table resolves bells fastest (`<30s`) and captures the most VIPs, paired with an automated Monday WhatsApp ROI summary to the owner (*"Last week: 84 VIPs captured, 12 repeat visits, 3 upcoming birthday groups"*).
- **Why:** Proves Tier 2's ₹4,500/month ROI on autopilot to the owner every Monday and turns waitstaff into proactive VIP-capture partners (`15+ paid venues` milestone).
- **Dev Effort:** ~4 to 5 days.

---

## 🔭 PHASE 3 — 6 to 12 Months (Post Product-Market Fit)

### 1. Table Payment Gateway (In-Portal Bill Settlement)
- **What:** Diner can scan the QR, view their table's bill, and pay directly via UPI / Apple Pay / Card inside the METRIX portal — without waiting for a waiter to bring the POS machine.
- **Why:** Completes the full diner journey (Arrive → Scan → Order → Pay → Leave). Makes METRIX the complete table OS and dramatically increases stickiness and exit valuation.
- **Compliance Path:**
  - METRIX never touches principal funds.
  - Embed a licensed gateway (Razorpay, PhonePe for Business, or Pine Labs terminal API) inside the portal.
  - Payments route directly to venue's bank account.
  - METRIX bills venue via flat monthly SaaS — zero transaction liability.
- **Blocker:** Requires RBI-licensed payment aggregator integration (Razorpay already active under ONEGRV). Petpooja / Posist POS sync needed for bill generation.
- **Dev Effort:** ~3 to 4 weeks including compliance testing.

### 2. Geofencing / Proximity Notifications
- **What:** When a diner who has METRIX loyalty pass is within 500m of a venue, their phone lock screen shows a notification (e.g., *"🍕 You have 7/10 stamps at Peep Kitchen — you're close!"*).
- **Why:** Directly competes with Stampmate's Apple Wallet geofencing feature.
- **Feasibility Note:** Requires Apple Wallet pass generation (PKPass format) for iOS OR a lightweight PWA (Progressive Web App) with Push Notifications for Android. Pure browser portals cannot access background GPS.
- **India Market Reality:** 75% of India uses Android. PWA push notifications are the right approach, not Apple Wallet exclusively.
- **Dev Effort:** ~2 to 3 weeks.

### 3. Automated WhatsApp D2C with Catalog + 3PL Fleet Dispatch (Anti-Aggregator Full Build)
- **What:** Diners order food directly from the METRIX portal (branded as the restaurant). Payment goes direct to venue. METRIX dispatches order to kitchen and triggers 3PL fleet (Yango, Borzo, Careem) for delivery.
- **Why:** Eliminates Zomato / Swiggy 25–30% commission. Venue saves ₹30–40 per order on average.
- **Status:** UI MVP live (`dashboard.html` Menu Builder + `portal.html` Direct Cart + `counter.html` Live Kitchen Queue). Full automation pending items logged below.

---

## 🔧 RECORDED TIER 2 & TIER 3 GAPS & PENDING UPGRADES (Logged Dec 22, 2026)

*Solve after core Tier 1 sales traction, client onboarding, and business prerequisites are aligned:*

| # | Area | Current Limitation (Manual Today) | Planned Real Solution When Ready | Prerequisite / Blocker Before Building |
|---|---|---|---|---|
| **1** | **Tier 2 Automated Messaging** | Smart segment lists work (`dashboard.html`), but clicking `Send WhatsApp` opens `wa.me` manually per guest; `Weekly ROI` digest is also manual click. | Add `/api/retention-cron.js` (daily Vercel Cron) + `/api/send-campaign.js` (1-click bulk segment blast) firing via Meta Cloud API. | Approved Meta templates (`birthday`, `winback`, `review`, `weekly_roi`) + **Prepaid Ad Coin / included monthly message cap** (`~₹1.02/msg` cost guard). |
| **2** | **Tier 3 Auto-Distance Delivery Pricing** | Owner enters a single fixed delivery fee (`e.g. ₹30`); no automatic km calculation. | Paste venue Google Maps URL in `dashboard.html` (`@lat,lng` auto-extract) + **3 km slabs** (`0–2 / 2–4 / 4–6 km`) + diner GPS **`Detect Distance`** (`or fallback area picker`). | Lock whether denied GPS falls back to area dropdown or requires location permission. |
| **3** | **Tier 3 Verified Online Payment + COD** | `portal.html` builds a raw `upi://pay` link only (cannot auto-verify payment or split `₹20`), and lacks explicit COD vs Online verification flow. | Guest selects **Pay Online (`Venue's Own Razorpay Checkout` OR `Venue UPI + 4-digit UTR Soundbox check`)** OR **COD (`Cash/UPI on Delivery` with VIP verified badge / `📞 Call to Confirm` for new guests)**. | Keep food money out of ONEGRV's Slice account (`zero RBI PA pooling`). **CA confirmation on GST Section 9(5) / ECO rules** required before ever using **Razorpay Route (`₹20` auto-split)**; otherwise use venue's own Razorpay/UPI + flat monthly SaaS. |
| **4** | **Apps for Flawless Tier 2 & 3 Experience** | Browser tabs can sleep at the counter (`no lock-screen alarm`), and consumer WhatsApp blasts cost `₹1.02/msg`. | **Phase A (Fast):** Upgrade `counter.html` & `portal.html` into installable **PWAs** (`Add to Home Screen` + `₹0` Web Push Notifications).<br>**Phase B (`15+` paid venues):** Build **Merchant Counter App** + **Private Consumer Diner Wallet App** (`₹0` push, saved GPS, native Loyalty Card wallet). | Keep **Tier 1 QR web capture zero-download** at dining tables so ~95% aren't lost to Play Store friction. |
| **5** | **Delivery Fleet Scaling (India)** | No owned riders yet; 3PL P2P (`₹109–₹220/drop`) is unprofitable on `₹350–₹450` orders. | Stack `15–20` restaurants inside one tight `2–3 km` zone on Tier 1 first → launch **shift-salaried or well-paid per-order (`₹50/drop`) shared zone riders** once zone hits `40–50` daily direct orders. | Dense venue concentration in 1 neighborhood (`Borivali / Goa`). |

---

## 🧊 FROZEN / REJECTED IDEAS

| Feature | Reason Rejected / Frozen |
| :--- | :--- |
| **Canvas-based QR on mobile** | Unreliable on mobile browsers for complex strings. Use SVG with injected viewBox only. |
| **Iframe src reload on keystroke** | Causes page flicker and state resets. Use postMessage for real-time sync. |
| **Static CSS themes** | Permanently deleted. 3-color dynamic metallic engine is the locked master layout. |
| **Standalone native diner app before 10–15 paid venues** | Kills zero-friction table capture (~95% skip Play Store installs at tables). Use zero-download Web QR + WhatsApp (`₹0.14` Utility stamps) first; revisit Staff App / Private Signed-Up-Only Diner Wallet only after 15+ paying Tier 1 cafes. |
| **Unlimited free bulk WA promos inside ₹2,500 SaaS** | Meta Marketing rate in India is `~₹1.02/delivered msg` (`3,000 msgs = ₹3,054`). Keep Marketing blasts strictly separate via prepaid wallet + segmented rotation. |
| **90-day (3-month) free trials** | Causes zero urgency, high owner entitlement/churn on Day 91, and zero founder cashflow. Locked rule: **30-day free proof pilot** (3–5 reusable test cards) → **₹2,500/month**. |

---

*All features are logged by the METRIX Founder. Engineering decisions are final and committed to `METRIX_BUSINESS_ARCHITECTURE.md`.*  
*Corporate Entity: METRIX Technologies (A ONEGRV Enterprise)*
