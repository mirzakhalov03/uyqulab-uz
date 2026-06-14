# UyquLab — Project Brief & Brand Book

> Single source of truth for the UyquLab website rebuild. Brand identity, voice, information architecture, and full page content live here so the build can start at any time.

---

## 1. Project Overview

**What it is:** A marketing website (SPA) for **UyquLab** — a home sleep-apnea testing (HSAT) and CPAP/BiPAP device-rental service operating in Uzbekistan (Tashkent + Fergana Valley).

**Part of a larger ecosystem:** UyquLab is the device + home-screening arm of the **Sokin Uyqu** ("Quiet Sleep") ecosystem. Medical diagnosis, treatment, and surgery happen through the **Sokin Uyqu clinic** (somnologist). UyquLab itself is *not* a medical-diagnosis provider — it provides devices and home screening. This distinction must be clear on the site (legal/medical positioning).

**Primary language:** Uzbek (Latin script, `lang="uz"`). Content below is the canonical Uzbek copy.

**Two audiences (the core design tension):**
- **B2C (primary):** Patients/people who snore or sleep poorly. Warm, reassuring, "is your sleep healthy? it's easy to find out." Funnel → free STOP-BANG test via Telegram bot.
- **B2B (secondary):** Doctors (cardiologists, endocrinologists, neurologists, therapists) who refer patients. Partnership program, commission, reporting.

**Conversion goals (in priority order):**
1. Start the free 2-minute STOP-BANG test (Telegram bot) — `https://t.me/uyqulab_bot`
2. Book / sign up (`Yozilish`)
3. Doctor partnership inquiry
4. Request full price list

---

## 2. Tech Stack

Per project conventions:
- **Framework:** React (Vite, JSX/TSX)
- **Styling:** Tailwind CSS (CSS/SCSS only where Tailwind can't do it cleanly)
- **State:** Zustand (client), React Query (server/async) — only if/when needed; current scope is mostly static marketing content
- **Structure:** component-based, reusable but not over-abstracted
- **Routing:** SPA routing (React Router) — site is small (≈9 routes)
- No tests.

---

## 3. Brand Identity

### Name & wordmark
- **UyquLab** — written as `Uyqu` (ink color) + `Lab` (cyan accent).
- "Uyqu" = "sleep" in Uzbek; "Lab" = lab. Reads as "Sleep Lab."

### Logo (SVG mark)
A stylized bed/headboard arc with descending bars (a sleeping figure / soundwave-into-rest motif), all in brand cyan:

```html
<svg viewBox="0 0 100 92" aria-hidden="true">
  <path d="M16 50a34 34 0 0 1 68 0Z" fill="#2B52D6"/>
  <rect x="20" y="58" width="60" height="8" rx="4" fill="#2B52D6"/>
  <rect x="30" y="70" width="46" height="8" rx="4" fill="#2B52D6"/>
  <rect x="22" y="82" width="34" height="8" rx="4" fill="#2B52D6"/>
</svg>
```
Lockup: mark + `Uyqu` + `Lab` (Lab in blue). Mark recolored to brand blue `#2B52D6`. Header mark ~37×34px.

### Color palette (navy + royal blue — adopted from the design mockup)
> Pivoted from the original cyan to a navy/royal-blue system. Tokens live in
> `src/index.css` via Tailwind v4 `@theme` (`--color-blue` → `bg-blue`, etc.).

| Token | Hex | Role |
|-------|-----|------|
| `navy` | `#16224F` | Hero background, deep brand |
| `blue` | `#2B52D6` | Primary CTA, links, active sidebar pill, accents |
| `blue-dark` | `#2342B0` | Primary hover |
| `ink` | `#1B2440` | Headings |
| `body` | `#3D4658` | Body text |
| `muted` | `#6B7488` | Secondary text, captions |
| `bg` | `#F4F7FC` | Light section surface (content area) |
| `line` | `#E2E8F2` | Borders, dividers, inactive pills |
| `white` | `#FFFFFF` | Header, cards |

Gradients: hero uses a vertical navy gradient `#1E2C63 → #131D45` with a **wavy SVG bottom edge** into the `bg` content area.

### Typography
- **Display / headings:** `Bricolage Grotesque` (Google Fonts), weights 500–800 → `font-display`.
- **Body:** `Hanken Grotesk` (Google Fonts), weights 400 / 500 / 600 / 700 → `font-sans` (default).
- Fallback: `system-ui, Arial, sans-serif`.
- Accent color `sky #5CC6F2` added (dawn/clarity) alongside navy + blue. Shadows: `--shadow-soft`, `--shadow-lift`, `--shadow-glow` tokens in `src/index.css`.
- Headings: 700, slight negative letter-spacing (~-0.3 to -0.5px).
- Body: line-height ~1.6, base ~16–19px.
- Type scale (reference): hero H1 42px, page-hero H1 36px, section H2 28px, card H3 21px, body 16–19px, captions 13–15px.

### Visual style
- Clean, clinical-but-warm. Lots of white space, soft cyan tints, rounded corners (`10–18px`), 1px light-blue borders instead of heavy shadows.
- Buttons: solid cyan primary (`btn-primary`), white outline "ghost" (`btn-ghost`), radius 10px, weight 700.
- Cards: white, 1px `line` border, 14px radius, 28px padding.
- Numbered steps: 54px cyan-on-light circles.
- Sticky translucent header with blur.
- Mobile: hamburger menu, single-column grids ≤760px.

### Voice & tone
- **B2C:** warm, plain-spoken, reassuring, zero jargon. Short sentences. Benefit-first ("no need to sleep at the hospital," "results in ~3 hours"). Emphasize *comfort, transparency, try-before-you-buy*.
- **B2B:** professional, clinical, credible. Emphasize *international standard (AASM 2023), referral commission, doctor gets the report*.
- Recurring trust signals: **AASM 2023 standard**, **Corelmed equipment**, **~3-hour results**, **transparent pricing / no hidden fees**, **regional delivery**.

### Partners / credibility
- **Corelmed** — medical equipment
- **Otolor Academy** — education
- **Apnologlar Assotsiatsiyasi O'zbekiston** (Uzbekistan Apnologists Association)

---

## 4. Information Architecture

Routes blend UyquLab's content with sleepscan.ru's clearer structure.

| Route | Page | Audience | Purpose |
|-------|------|----------|---------|
| `/` | Home (`index`) | B2C | Hero, services, how-it-works, why-us, free-test CTA, B2B teaser |
| `/xizmatlar` | Services | B2C | HSAT + CPAP/BiPAP rental + auto-titration detail |
| `/narxlar` | Pricing | B2C | Transparent price table + deposit notes |
| `/qanday-ishlaydi` | How it works | B2C | 4-step process |
| `/shifokorlar` | For Doctors | B2B | Partnership program |
| `/biz-haqimizda` | About | Both | Sokin Uyqu ecosystem, partners, coverage |
| `/blog` | Blog | B2C | Sleep-health articles (coming soon) |
| `/faq` | FAQ | B2C | Common questions |
| `/boglanish` | Contact | Both | Telegram, phone, branches, hours, booking |

**Global nav (header):** Xizmatlar · Narxlar · Qanday ishlaydi · Shifokorlar uchun · Bog'lanish · **[Bepul test]** (primary button → bot)

**Footer columns:**
- Brand block: logo + "Uy uyqu testi va CPAP ijarasi. Sokin Uyqu ekotizimi."
- **Bog'lanish:** Telegram @uyqulab · Tel · uyqulab.uz
- **Filiallar:** Toshkent · Andijon · Farg'ona
- **Sahifalar:** Xizmatlar · Narxlar · Shifokorlar uchun · Blog · FAQ
- Copyright line (see §8).

**Persistent primary CTA:** "Bepul test" / "2 daqiqalik bepul test" → `https://t.me/uyqulab_bot` (appears in header, hero, and mid-page bands).

> **Open IA decision (to confirm during brainstorming):** how hard to lean B2C vs B2B, and whether to pull more of sleepscan's depth ("what the doctor receives," equipment deep-dive, sample-report showcase) into the Doctors page.

### Landing layout & interaction model (from sleepscan.ru structure + design mockup)
The home page is a **single long page** with a **scroll-spy + sticky-sidebar** pattern (not a tab-switcher):

1. **Hero** — navy gradient, ≥ 55vh, big bold white headline + sub + CTAs, wavy bottom edge.
2. **Below the hero:** a 2-column layout on a light (`bg`) surface:
   - **Left:** a sticky vertical sidebar of section "pills". The pill for the section currently in view is highlighted (solid blue); the sidebar stays pinned while content scrolls.
   - **Right:** **all sections rendered stacked top-to-bottom.** Clicking a sidebar pill **smooth-scrolls** to that section — it does *not* swap components.
3. Section list is **config-driven** (`src/config/sections.ts`): `{ id, label, title }`. Edit/reorder there.
4. Mobile: sidebar hidden; sections scroll normally.

**Implementation:** `useScrollSpy` (IntersectionObserver, active line ~30% from top) → `SectionNav` (sticky pills) + stacked `<section id>` blocks with `scroll-mt` to clear the sticky header.

---

## 5. Services & Pricing

### Services
1. **Uy uyqu testi (HSAT)** — Home sleep apnea test
   - Small device (WatchPAT) delivered to your home; sleep in your own bed; records breathing, oxygen, pulse, snoring.
   - Benefits: comfortable (home, no hospital) · fast (~3h result) · accurate (AASM 2023).
   - Price: **Uyda (home) 1 950 000** · **Klinikada (clinic) 2 450 000 so'm**.

2. **CPAP / BiPAP ijarasi** — Device rental (try before you buy; rent-to-own)
   - CPAP is the most effective apnea therapy. Rent first, don't rush to buy.
   - Tiers:
     - **SINOV** — 3 days — from 340 000 so'm
     - **STANDART** — 1 month — full therapy
     - **DAVOLANISH (3/6/12 oy)** — at 12 months the device is yours (rent-to-own)
   - Accessory kit included in rental.

3. **Auto-titratsiya (uyda)** — Home auto-titration
   - APAP device auto-detects optimal CPAP pressure over 7 days, at home.
   - Price: **600 000 so'm · FREE when CPAP is rented**.

### Price table (canonical)
| Xizmat | Narx (so'm) |
|--------|-------------|
| Uy HSAT (WatchPAT) | 1 950 000 |
| HSAT — klinikada | 2 450 000 |
| CPAP ijara — SINOV (3 kun) | 340 000 dan |
| CPAP ijara — STANDART (1 oy) | 1 440 000 dan |
| CPAP ijara — DAVOLANISH 12 (rent-to-own) | 12 970 000 dan |
| Auto-titratsiya (uyda) | 600 000 (ijarada bepul) |

**Deposit / fine print:** Garov (deposit, refundable): CPAP/APAP 2 000 000 · BiPAP 5 000 000 so'm. DAVOLANISH 12 da garov yo'q (no deposit). Narxlar QQSsiz (excl. VAT), qurilma toifasiga qarab o'zgaradi. Full price list on request.

---

## 6. Page Content (canonical Uzbek copy)

### `/` Home

**Hero**
- H1: **Yaxshi uxlayapsizmi?** *(accent)* **Buni aniqlash oson.**
- Sub: *UyquLab — uy sharoitida uyqu apnoesi testi va CPAP qurilma ijarasi. Kasalxonada tunash shart emas: qurilmani uyingizda ishlatasiz, natija ~3 soatda tayyor.*
- CTAs: **[2 daqiqalik bepul test]** (→ bot) · **[Yozilish]** (→ /boglanish)
- Stats: `~3 soat` HSAT natijasi · `SINOV` 3 kun · 340 000 so'mdan · `AASM 2023` xalqaro standart

**Xizmatlar** (section) — sub: *Uy uyqu testi va CPAP/BiPAP qurilma ijarasi — bir joyda, shaffof narxda.*
- Card: **Uy uyqu testi (HSAT)** — *Kichik qurilma uyingizga yetkaziladi. O'z to'shagingizda uxlaysiz, natija ~3 soatda.* — `Uyda 1 950 000 · Klinikada 2 450 000 so'm`
- Card: **CPAP / BiPAP ijarasi** — *Sotib olishga shoshilmang. Avval ijaraga olib sinab ko'ring; 12 oylik tarifda apparat sizniki.* — `SINOV 3 kun — 340 000 so'mdan`

**Qanday ishlaydi** (section) — sub: *To'rt oddiy qadam — uyingizdan chiqmasdan.*
1. **Murojaat** — Telegram yoki test orqali.
2. **Qurilma** — HSAT/CPAP yetkazamiz.
3. **Test / terapiya** — Uyda, o'z to'shagingizda.
4. **Natija** — Xulosa va reja.

**Nega UyquLab** (why-us, 4 points)
- **Uyda qulay** — kasalxonada tunash shart emas.
- **Sotib olmang, ijaraga oling** — avval sinab ko'ring.
- **Mintaqaviy yetkazish** — Toshkent, Andijon, Farg'ona.
- **Xalqaro standart** — AASM 2023, Corelmed uskunasi.

**Free-test band** (centered, on tint)
- H2: **Xavf darajangizni 2 daqiqada biling**
- Sub: *STOP-BANG — uyqu apnoesi xavfini baholovchi qisqa test. 8 ta savol, anonim.*
- CTA: **[Testni boshlash]** (→ bot)

**B2B teaser** (dark `ink` block)
- H2: **Shifokormisiz? Hamkor bo'ling**
- Body: *Bemoringizdagi yashirin uyqu apnoesini aniqlang. Siz yo'naltirasiz — biz tashxis va qurilmani ta'minlaymiz, natija sizga qaytadi.*
- CTA: **[Batafsil]** (→ /shifokorlar)

---

### `/xizmatlar` Services
- Page hero H1: **Xizmatlarimiz** — *Uy uyqu testi va CPAP/BiPAP qurilma ijarasi — bir joyda, kasalxonaga bog'lanmasdan.*
- Card **Uy uyqu testi (HSAT):** *Kichik qurilmani (WatchPAT) sizga yetkazamiz. O'z to'shagingizda uxlaysiz — qurilma nafas, kislorod, puls va xurrakni qayd etadi.*
  - Qulay — uyda, kasalxonasiz
  - Tez — natija ~3 soatda
  - Aniq — AASM 2023 standarti
  - Price: `Uyda 1 950 000 · Klinikada 2 450 000 so'm`
- Card **CPAP / BiPAP ijarasi:** *CPAP — apnoeni davolashning eng samarali usuli. Darhol sotib olmang — avval ijaraga olib sinab ko'ring.*
  - SINOV 3 kun — 340 000 so'mdan
  - STANDART 1 oy — to'liq terapiya
  - DAVOLANISH 3/6/12 oy — 12 oyda apparat sizniki (rent-to-own)
  - Price: `Aksessuar to'plami ijaraga kiradi`
- Card **Auto-titratsiya (uyda):** *APAP qurilmasi 7 kun davomida optimal CPAP bosimini avtomatik aniqlaydi — uyda, qulay.* — `600 000 so'm · CPAP ijarada BEPUL`
- CTA: **[Yozilish]** (→ /boglanish)

---

### `/narxlar` Pricing
- Page hero H1: **Shaffof narxlar** — *Bizda hamma narsa ochiq — yashirin to'lov yo'q. Asosiy narxlar quyida; to'liq prays-list so'rov asosida.*
- Price table → see §5.
- Fine print → see §5.
- CTA: **[To'liq prays-list so'rash]** (→ /boglanish)

---

### `/qanday-ishlaydi` How it works
- Page hero H1: **To'rt oddiy qadam** — *Uyingizdan chiqmasdan — biz hamma ishni qulay qilamiz.*
1. **Murojaat** — *Telegram orqali yoki bepul STOP-BANG testidan o'tib yoziling. Operator bog'lanadi.*
2. **Qurilma** — *Kerakli qurilmani (HSAT yoki CPAP) yetkazamiz va foydalanishni o'rgatamiz.*
3. **Test / terapiya** — *Uyda, o'z to'shagingizda. Hech qanday noqulaylik yo'q.*
4. **Natija** — *HSAT — xulosa ~3 soatda; CPAP — koordinator kuzatadi va qo'llab-quvvatlaydi.*
- CTA: **[Boshlash]** (→ bot)

---

### `/shifokorlar` For Doctors (B2B)
- Page hero H1: **Bemorlaringiz uchun zamonaviy uyqu tashxisi** — *Kardiolog, endokrinolog, nevrolog yoki terapevtmisiz? Hamkor bo'ling.*
- Body:
  - *Bemorlaringizning bir qismida aniqlanmagan uyqu apnoesi (OSA) bo'lishi mumkin — gipertoniya, diabet va surunkali charchoq bilan bevosita bog'liq.*
  - *UyquLab bilan siz bemorni uyqu skriningiga yo'naltirasiz — biz xalqaro standartda tashxis va qurilmani ta'minlaymiz, natija va shifokor xulosasi sizga ham yetkaziladi.*
- **Sizga nima beradi:**
  - Qurilmasiz ham bemorni tekshira olasiz
  - Xom ma'lumot va xulosa sizga qaytadi
  - Har yo'naltirilgan bemor uchun komissiya, oylik hisobot
- CTA: **[Hamkorlik paketini so'rash]** (→ /boglanish)
- *(Candidate enrichment from sleepscan: "what the doctor receives" report breakdown, equipment deep-dive, sample report visual — to confirm in brainstorming.)*

---

### `/biz-haqimizda` About
- Page hero H1: **UyquLab haqida** — *Uyqu apnoesini aniqlash va davolashni har kim uchun qulay qilamiz.*
- *UyquLab uy sharoitida uyqu testi va CPAP qurilma ijarasini taklif qiladi — sodda, shaffof va xalqaro standartlarda (AASM 2023).*
- **Sokin Uyqu ekotizimi:** *UyquLab — Sokin Uyqu (xurrak va apnoyeni davolash markazi) ekotizimining bir qismi. Tibbiy tashxis, davolash va jarrohlik Sokin Uyqu klinikasi orqali; UyquLab esa qurilma va uy skriningini ta'minlaydi.*
- *Hamkorlarimiz: Corelmed (tibbiy uskuna), Otolor Academy (ta'lim), Apnologlar Assotsiatsiyasi O'zbekiston.*
- **Mintaqaviy qamrov:** *Toshkent, Andijon va Farg'ona filiallari orqali Farg'ona vodiysini qamrab olamiz.*
- CTA: **[Biz bilan bog'lanish]** (→ /boglanish)

---

### `/blog` Blog
- Page hero H1: **Blog** — *Uyqu salomatligi haqida foydali, ilmiy asoslangan maqolalar.*
- Article cards (status: **Tez orada / coming soon**):
  - **Xurrak — qachon shifokorga murojaat qilish kerak?** — *Vaqti-vaqti bilan xurrak normal, lekin har kechagi baland xurrak nafas yo'li muammosi belgisi bo'lishi mumkin...*
  - **Uy uyqu testi (HSAT) qanday o'tadi?** — *Qurilmani uyga olib ketasiz, o'z to'shagingizda uxlaysiz, ertasiga natija ~3 soatda...*
  - **CPAP haqida 5 ta keng tarqalgan savol** — *Moslashish, sayohat, parvarish va xarajat...*
  - **Uyqu apnoesi va yurak salomatligi** — *Davolanmagan OSA qon bosimi va yurakka qanday ta'sir qiladi...*

---

### `/faq` FAQ
- Page hero H1: **Tez-tez beriladigan savollar** — *Eng ko'p so'raladigan savollarga javoblar.*
- **HSAT nima?** — *Uy sharoitida o'tkaziladigan uyqu testi. Qurilmani uyga olib ketasiz, ertasiga natija ~3 soatda tayyor.*
- **CPAP ni sotib olishim shartmi?** — *Yo'q. Avval ijaraga olib sinab ko'rasiz. 12 oylik tarifda apparat sizniki bo'ladi.*
- **Natija qachon tayyor bo'ladi?** — *HSAT — taxminan 3 soat. To'liq tibbiy xulosa somnolog tomonidan beriladi.*
- **Qaysi hududlarda xizmat bor?** — *Toshkent, Andijon va Farg'ona — mintaqaviy hublar orqali yetkazib beramiz.*
- **Bu tibbiy tashxismi?** — *UyquLab — qurilma va skrining xizmati. Tibbiy tashxis va davolash Sokin Uyqu klinikasi (somnolog) orqali rasmiylashtiriladi.*
- CTA: **[Boshqa savol bormi? Yozing]** (→ /boglanish)

---

### `/boglanish` Contact
- Page hero H1: **Bog'lanish** — *Savollaringiz bormi yoki yozilmoqchimisiz? Biz bilan bog'laning.*
- **Aloqa:** Telegram: @uyqulab · Bot: @uyqulab_bot · Tel: +998 __ ___ __ __ · Sayt: uyqulab.uz
- **Filiallar va ish vaqti:** Toshkent · Andijon · Farg'ona — Du–Sh, 09:00–18:00. *(Aniq manzillar ishga tushirishda to'ldiriladi.)*
- CTA: **[Bepul test orqali yozilish]** (→ bot)

---

## 7. Contact & Links

| Field | Value |
|-------|-------|
| Telegram channel | `https://t.me/uyqulab` (@uyqulab) |
| Telegram bot (free test) | `https://t.me/uyqulab_bot` (@uyqulab_bot) |
| Phone | `+998 __ ___ __ __` — **placeholder, to fill** |
| Website | `uyqulab.uz` |
| Branches | Toshkent · Andijon · Farg'ona |
| Hours | Mon–Sat (Du–Sh), 09:00–18:00 |
| Exact addresses | **TBD — fill at launch** |

---

## 8. Legal / Footer line

`© 2026 UyquLab · Sokin Uyqu ekotizimi · Tibbiy tashxis va davolash — Sokin Uyqu klinikasi orqali.`

**Medical positioning rule:** Never present UyquLab as the diagnosing/treating entity. It is a device + home-screening service; diagnosis & treatment are formalized through the Sokin Uyqu clinic (somnolog). This caveat appears in FAQ, About, and footer.

---

## 9. Open Decisions

**Resolved:**
- ✅ **Brand palette** — navy + royal blue (replaced cyan). See §3.
- ✅ **Landing layout** — scroll-spy + sticky-sidebar single page. See §4.
- ✅ **Multi-language** — full UZ + RU. Working header toggle (Zustand store, persisted to `localStorage`, drives `<html lang>`). All copy in one typed dictionary `src/i18n/content.ts` (the `Dict` interface enforces uz/ru parity at build time). RU uses proper sleep-medicine terms (СИПАП/БиПАП, апноэ сна/СОАС, сомнолог, автотитрация, аренда с правом выкупа, ПРОБА/СТАНДАРТ/ЛЕЧЕНИЕ, сум).

**Still open:**

1. **B2C ↔ B2B weighting** — how prominent is the doctor track on the homepage and in nav?
2. **Depth from sleepscan.ru** — do we add a "What the doctor receives" report breakdown, an equipment/WatchPAT deep-dive, and a sample-report visual on the Doctors page? *(Note: an "Uskunalar"/Equipment sidebar section was removed for now — the reference has no equipment page, so there's no 1:1 content. Add back when content exists.)*
3. **Lead capture** — keep everything funneling to the Telegram bot, or add an on-site form (name/phone/region) on Contact & Doctors pages?
4. **Multi-language** — Uzbek only for v1, or plan for Russian (and the `lang` toggle sleepscan has)?
5. **Blog** — ship as "coming soon" cards, or stand up a real article system (MDX/CMS) now?
6. **Interactivity** — embed the STOP-BANG test on-site, or keep it bot-only?
7. **Animation/polish level** — static-clean (like the reference) vs. richer motion/scroll interactions for a modern SPA feel.

---

*Brand, colors, type, and all copy above are extracted verbatim from the existing `UyquLab_Sayt` static reference. This file is the canonical starting point; update it as decisions in §9 are made.*
