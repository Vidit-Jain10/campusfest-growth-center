# CampusFest Growth Center: Attendee Growth, Mumbai 2026

**Vidit Jain (23B2421), IIT Bombay** · RISA Labs Growth APM Assignment · **Challenge A: Attendee Growth**

| Deliverable | Link |
|---|---|
| Working product (public, no login) | https://campusfest-growth-center-two-delta.vercel.app |
| 3-slide strategy PDF | https://drive.google.com/drive/folders/1GOg0D2Cw68f8csCdd2GpxIDOp3TBDzZA?usp=drive_link|
| Demo video (backup if the AI service is busy) | https://drive.google.com/drive/folders/1ho84aW_OzQpslRkPT9avb2DW2nGcEkqT?usp=drive_link |

**Headline:** 2,050 unique verified attendees in 2025 → **2,626 commit** (+28%, same budget class) → **4,756 stretch** (2.3×).

Every number below is tagged: **[S]** from the provided dataset · **[E]** external source · **[A]** my assumption · **[X]** my experience (Mood Indigo / Techfest, IIT Bombay).

---

## 1. How I framed the problem

- **North Star metric:** unique verified external attendees. Footfall, check-in rows and reach are not people.
- **Framing:** the dataset (CampusFest 2025, 15 Jan–20 Apr 2025, event 12–13 Apr) is treated as *last year's edition* of my fest. The 2026 plan is set in Mumbai.
- **Why Mumbai:**
  - **Largest student base:** the University of Mumbai has 6.5 lakh+ students across 667+ colleges and institutions [E], plus IITB, ICT and NMIMS. Source: [President of India, University of Mumbai convocation address, 2012](https://presidentofindia.gov.in/shri-pranab-mukherjee/speeches/speech-president-india-shri-pranab-mukherjee-occasion-convocation-0). The figure is from 2012, so treat it as approximate.
  - **Low travel friction:** suburban rail covers the metropolitan region, so a one-day visit is cheap [A].
  - **Warm distribution:** IITB fest relationships give access to college councils [X].
  - **Calendar fit:** Mood Indigo and Techfest run in Dec–Jan [X]. An April slot, as in 2025 [S], avoids competing for the same students.
- **My experience used as evidence [X]:** at Mood Indigo (concerts coordinator, a 100+ member team), about 1 lakh footfall over 4 days was only about 15–20K unique visitors. That is why the plan counts unique people, not footfall.

---

## 2. Data: sources and cleaning rules

**Source:** `Attendee_Dataset.xlsx`, provided with the assignment, with 11 sheets. It is embedded **unchanged** in the product, and the app's analytics are always calculated from the raw rows using the rules below.

| Trap | Naive number | Correct number | Rule applied |
|---|---|---|---|
| Counting check-in rows as attendees | 3,390 | **2,050** | Distinct external people with a check-in that is **admitted AND verified** |
| Adding the two event days | 2,775 (1,430 + 1,345) | **2,050** | 725 people came on both days; unique attendance is never a sum |
| Using every status row | 5,911 rows | **2,500 confirmed** | Latest status version per registration, as of the chosen date |
| Including internal / staff / test people | 2,840 registrations | **2,800** | `person_type = external` only |
| Import retries | — | — | Deduplicated by stable ID: 2 Daily Marketing, 4 Registration History and 20 Check-in duplicates |
| Counting form starts as people | 5,548 | **3,075** | Daily form starts are anonymous events; identified people are counted once |
| Treating summed reach as people | 6,66,297 | not people | Reach and impressions are anonymous counts and cannot be summed into unique people |
| Comparing to the wrong target | 2,800 (launch plan) | **3,200** (revised plan, from 15 Mar 2025) | The target version in force on the selected date |
| Joining on names | 3,682 names | **3,685 people** | Always join on IDs; different people share names |
| Future leakage | — | — | Every metric filters on its own timestamp up to the chosen "as of" date |

**Spend** is whole INR, net of credits, counted on its posting date. **Attribution** uses the campaign recorded on the registration or check-in (the source relationship). Walk-ins have no campaign. In this data, first-touch, registration and check-in campaigns always agree, so alternative attribution models could not be tested.

### 2025 baseline (sourced, cleaned) [S]

- **Funnel:** identified 3,625 → started form 3,075 → registered 2,800 → confirmed 2,500 → **attended 2,050** (1,925 registered + 125 walk-ins)
- **Latest statuses:** 2,500 confirmed · 183 cancelled · 88 waitlisted · 29 interested
- **Spend:** net spend ₹2,74,000 → ₹134 per attendee · ₹98 per registration
- **Show-up:** 68.8% of registered people, 77.0% of confirmed people
- **Against the revised plan:** identified 3,625 vs 3,600 (101%) · registered 2,800 vs 3,200 (87.5%) · attendees 2,050 vs 2,200 (93.2%) · spend ₹2.74L of a ₹3.0L budget

| Campaign | Spend | Registered | Attended | Show-up | ₹ / registration | ₹ / attendee | Opt-out rate |
|---|---|---|---|---|---|---|---|
| College Partnerships | ₹31,000 | 450 | 385 | 85.6% | 69 | **81** | 3.2% |
| Student Referrals | ₹19,000 | 350 | 275 | 78.6% | 54 | **69** | 3.4% |
| Organic Search | ₹14,000 | 250 | 195 | 78.0% | 56 | 72 | 3.8% |
| Community Groups | ₹16,000 | 200 | 165 | 82.5% | 80 | 97 | 4.0% |
| Campus Ambassadors | ₹42,000 | 520 | 390 | 75.0% | 81 | 108 | 3.0% |
| Paid Social | ₹93,000 | 680 | 340 | **50.0%** | 137 | **274** | **12.2%** |
| Creator Partners | ₹59,000 | 350 | 175 | **50.0%** | 169 | **337** | 8.8% |

**Key insight:** peer and community-led channels produced 1,410 attendees at ₹87 each with 79.7% show-up. Paid and creator channels produced 515 at ₹295 with 50% show-up.

**Where 2025 leaked:**
- 700 leads never registered
- 300 registrants dropped before the event
- **575 confirmed people never came**, about ₹56K of acquisition spend (575 × ₹98)

**The early-warning lesson:** on 20 Mar 2025, Paid Social's confirmation rate looked normal (83.9% vs 82.9% average), but its opt-outs were 1.8× the average (10.4% vs 5.7%). Its final show-up was 50%. Opt-outs were the leading signal; confirmations were not.

---

## 3. Assumptions (all labelled)

| # | Assumption | Value | Why / how to validate |
|---|---|---|---|
| A1 | Commit marketing budget | ₹3.0L | Same as the 2025 revised plan |
| A2 | Stretch marketing budget | ₹4.5L | +₹1.5L; ambitious but modest for a major fest |
| A3 | Saturation: CAC rise per doubling of a channel's spend | +25% | Diminishing returns; stress-tested at 0% and +50% |
| A4 | Reach → identified lead rate | 10% | Warm channels (council posts, class groups). The **most sensitive assumption**; validated in weeks 1–2 with per-college lead rates |
| A5 | Show-up lift from the show-up engine (stretch only) | +8 points, capped at 92% | 2025 had 575 confirmed no-shows; measured with a 10% holdout |
| A6 | Headline act (stretch only) | +1,000 registrations × 80% show-up | No dataset evidence [A, X]; ranked last for this reason; the artist fee is outside the marketing budget |
| A7 | Venue capacity | 5,000 people per day | With a day-1 share of 70% [S], the maximum is about 7,100 unique attendees |
| A8 | SAM composition | 40 colleges × 1,500 + 100 clubs × 100 + ~10K referral graph ≈ 80,000 | Partner pipeline estimate |
| A9 | Show-up engine cost | ~₹15K | Messaging + volunteer calls; event ops budget |
| A10 | Campus ambassadors | ~40 | Scales outreach without paid spend |

Rates that come from the data [S]: identified → registered 80% (2,800 ÷ 3,500 campaign leads) · walk-ins 6.5% of registered attendees (125 ÷ 1,925) · day-1 share 69.8% (1,430 ÷ 2,050).

---

## 4. The growth model: detailed calculations

**Method (per channel):** each channel keeps its 2025 cost per registered attendee (CPA) and show-up rate.

1. If 2026 spend is above 2025 spend: **CPA₂₀₂₆ = CPA₂₀₂₅ × 1.25^log₂(spend₂₀₂₆ ÷ spend₂₀₂₅)** [A3]
2. Base attendees = spend₂₀₂₆ ÷ CPA₂₀₂₆
3. Registrations = base attendees ÷ 2025 show-up rate
4. Stretch attendees = registrations × min(show-up + 8 points, 92%) [A5]
5. Unique attendees = channel attendees + headline attendees + walk-ins (6.5%)

**Worked example:** College Partnerships, commit.
- Spend goes from ₹31,000 to ₹80,000, which is 2.58×.
- CPA = ₹81 × 1.25^log₂(2.58) = ₹81 × 1.36 = ₹109.
- Attendees = ₹80,000 ÷ ₹109 ≈ 732.

| Channel | 2025 CPA / show-up [S] | Commit budget → attendees | Stretch budget → attendees |
|---|---|---|---|
| College Partnerships | ₹81 / 85.6% | ₹80K → 732 | ₹1.5L → 1,206 |
| Student Referrals | ₹69 / 78.6% | ₹50K → 530 | ₹90K → 870 |
| Campus Ambassadors | ₹108 / 75.0% | ₹60K → 497 | ₹80K → 668 |
| Community Groups | ₹97 / 82.5% | ₹30K → 253 | ₹45K → 365 |
| Organic Search | ₹72 / 78.0% | ₹20K → 248 | ₹25K → 319 |
| Paid Social (retargeting only) | ₹274 / 50.0% | ₹40K → 146 | ₹40K → 170 |
| Creator Partners (test only) | ₹337 / 50.0% | ₹20K → 59 | ₹20K → 69 |
| **Total** | | **₹3.0L → 2,466** | **₹4.5L → 3,666** |

- **Commit:** 2,466 channel attendees + 160 walk-ins = **2,626**
- **Stretch:** 3,666 + 800 (headline) = 4,466, plus 290 walk-ins = **4,756**

### Funnel: commit vs stretch

| Stage | 2025 [S] | Commit | Stretch |
|---|---|---|---|
| Reach (identified ÷ 10%) | — | 40,350 | 66,310 |
| Identified (registered ÷ 80%) | 3,500 | 4,035 | 6,631 |
| Registered | 2,800 | 3,228 | 5,305 |
| Show-up (registered → attended) | 69% | 76% | 84% |
| **Unique attendees** | **2,050** | **2,626** | **4,756** |

### Market sizing

| | Size | Share |
|---|---|---|
| TAM | 6.5 lakh+ students [E] | — |
| SAM | ~80,000 [A8] | 12.3% of TAM |
| SOM, commit | 2,626 | 3.3% of SAM · 0.40% of TAM |
| SOM, stretch | 4,756 | 5.9% of SAM · 0.73% of TAM |

Commit needs 50% of SAM reached (40,350 ÷ 80,000). Stretch needs 67% within SAM (53,810), plus 12,500 reached beyond SAM through the headline act.

### Acquisition cost at each stage (commit | stretch | 2025)

| Stage | Commit | Stretch | 2025 |
|---|---|---|---|
| Per student reached | ₹7.4 | ₹6.8 | — |
| Per lead | ₹74 | ₹68 | ₹78 |
| Per registration | ₹93 | ₹85 | ₹98 |
| Per attendee | ₹114 | ₹95 | ₹134 |

- **Marginal cost of stretch:** ₹1.5L ÷ 1,200 extra channel attendees = ₹125 per extra attendee.
- **Capacity check:** the stretch day-1 crowd is ≈ 4,756 × 69.8% ≈ 3,320, under 5,000.

### Sensitivity (commit | stretch)

| Scenario | Commit | Stretch |
|---|---|---|
| As planned | 2,626 | 4,756 |
| CAC +50% per doubling (vs +25%) | 2,215 | 3,757 |
| CAC flat when scaling | 3,267 | 6,594 |
| Show-up lift only +4 points | 2,626 | 4,594 |
| Headline act: 500 registrations | 2,626 | 4,330 |
| Headline act fails | 2,626 | 3,904 |
| **All downsides together** | **2,215** | **3,207** |

**Break-even:** commit only falls below 2025 if CAC rises more than ~60% per doubling of spend (at 60% → 2,089; at 65% → 2,032).

---

## 5. Prioritisation: five ranked strategies (ICE)

**ICE = Impact × Confidence × Ease**, each scored 1–10:
- **Impact** comes from the model's contribution.
- **Confidence** reflects the strength of the 2025 evidence.
- **Ease** reflects cost and effort.

Confidence and Ease are judgement calls anchored to the data and shown openly.

| Rank | Strategy | I × C × E | ICE | Commit Δ | Stretch Δ | Budget (commit / stretch) | Owner |
|---|---|---|---|---|---|---|---|
| 1 | Institutional partnerships (councils + clubs; inter-college competitions as the hook; group passes) | 9 × 9 × 6 | 486 | +463 | +963 | ₹1.1L / ₹1.95L | Meera Iyer, Nisha Rao |
| 2 | Show-up engine (WhatsApp reminders, 48-hour reconfirm, waitlist release, QR pass) | 6 × 8 × 9 | 432 | — | +345 | ~₹15K (ops) | Arjun Verma |
| 3 | Referral loop (codes; bring 3 friends → queue-skip + merch) | 7 × 7 × 8 | 392 | +272 | +548 | ₹50K / ₹90K | Dev Malhotra |
| 4 | Campus ambassadors (~40, weekly leaderboard) | 4 × 7 × 7 | 196 | +114 | +228 | ₹60K / ₹80K | New lead (interim: Vidit Jain) |
| 5 | Headline act reveal (demand-tested before booking) | 9 × 3 × 3 | 81 | — | +852 | Sponsor / event budget | Vidit Jain |
| — | Organic search (always-on) | | | +57 | +100 | ₹20K / ₹25K | Arjun Verma |
| — | Cuts: Paid Social → retargeting, Creators → test | | | −330 | −330 | ₹60K | — |

**Reconciliation to Slide 1.** Walk-ins are spread across ideas in proportion to the attendees each brings.
- Commit: 2,050 + 463 + 272 + 114 + 57 − 330 = **2,626**
- Stretch: 2,050 + 963 + 345 + 548 + 228 + 852 + 100 − 330 = **4,756**

**Bets:**
- **Double down:** #1 and #2, which give 48% of the stretch gain with the highest confidence.
- **Scale on evidence:** #3 and #4, gated on week-4 CAC.
- **Option bet:** #5, booked only if a "guess the artist" demand test gets ≥1,000 sign-ups.

**Rejected or deprioritised:**
- **Broad Paid Social:** ₹274 per attendee, 50% show-up, 12.2% opt-outs. Cut to retargeting only.
- **Creators:** ₹337 per attendee. Cut to a ₹20K test.
- **Email-open-led campaigns:** Paid Social had a 72% open rate yet 50% show-up, so opens are not intent.
- **Billboards / outdoor:** no identity data, so they can't be measured in this funnel.

**Dependencies and overlap:**
- #2 lifts every channel's show-up, so it is counted once.
- #1, #3 and #4 reach the same students, so each channel gets unique codes.
- #5 needs sponsor money.
- The ₹92K freed from paid cuts funds #1, #3 and #4.

---

## 6. Experimentation: scale / change / stop

**Decision rhythm:**
- A weekly Monday review (alerts + pace)
- Gates at Wk 2 (pilot), Wk 4 (scale or cut), Wk 9 (reallocate) and Wk 12 (convert)
- At least 30 registrations before judging a channel

**Registration checkpoints**, from 2025's actual timing [S] (15% of registrations by week 4, 60% by week 9, 97% by week 12):
- Commit: 481 / 1,943 / 3,138
- Stretch: 790 / 3,194 / 5,157

| Strategy | Watch | Early signal | Scale | Change | Stop |
|---|---|---|---|---|---|
| #1 Partnerships | Lead rate per college | Pilot leads in the first 7 days | ≥10% and CAC ≤₹110 → sign 40 | 5–10% → swap the hook | <5% → drop the college; budget to #3 |
| #2 Show-up engine | Lift vs 10% holdout | Reconfirm rate 48 hours before | ≥+8 points → roll out to all + calls | +3–8 points → change timing or copy | Opt-outs ≥11% → 1 reminder only |
| #3 + #4 Peer channels | CAC and show-up per code / ambassador | Week-1 code shares; Wk-2 leaderboard | CAC ≤₹121 and show-up ≥75% → expand | Replace the bottom 20%; swap the reward | CAC ≥₹249 → end rewards; fold ambassadors into #1 |
| #5 Headline act | Interest sign-ups | Sign-ups by Wk 3 | ≥1,000 → book, reveal Wk 6 | 500–1,000 → smaller act or co-fund | <500 → don't book (stretch becomes 3,904) |

### Rules implemented in the product (`engine.js`)

Thresholds are **relative to the live portfolio average**: ₹142 per attendee in 2025, so 0.85× = ₹121 and 1.75× = ₹249.

**Verdicts:**
- **Scale:** cost ≤ 0.85× average AND quality ≥ average − 2 points
- **Stop or restructure:** cost ≥ 1.75× average, OR (after the event starts) show-up < 60%
- **Too early:** fewer than 30 registrations
- **Change:** everything else
- Before the event, cost = cost per registration and quality = confirmation rate. After it starts, cost = cost per attendee and quality = show-up.

**Alerts:**
- registrations behind goal pace
- projected budget overrun
- budget exceeded
- a campaign at the stop line
- a registration drop ≤ −30% week on week (if the prior week had ≥10)
- opt-outs ≥ 1.75× average (≥5 opt-outs)
- confirmation 10+ points below average (≥30 registrations)
- waitlist ≥ 20
- cancellations up ≥ 50% week on week (≥5)
- overdue tasks

Channel-level thresholds (CAC lines, show-up floor, opt-out cap) are live alert rules. Per-college lead rates, holdout lift and interest sign-ups are not in the dataset, so they would be tracked as task KPIs.

---

## 7. The product: Growth Center

**Tabs:**
- **Overview:**
  - alerts with a one-click "Create task"
  - pace to registration goal and budget burn
  - the funnel with goal markers
  - targets vs actual, using the version in force
  - cumulative registrations vs goal
  - the scale / change / stop board
  - cost per attendee by campaign
  - attendance by day and both-day visitors
  - a "Data traps handled" table
- **Date picker ("as of"):** replays any day, so you see only what was knowable then.
- **Campaigns:** full KPIs per campaign; editable status (Active / Paused / Stopped), owner and notes; per-campaign trend charts; add a new campaign.
- **Plan 2026:** the Slide 1 model with editable assumptions, plus a **what-if simulator** (move ₹X between campaigns and see attendees, CAC and a capacity check; optionally apply).
- **Tasks:** a board (To do / In progress / Done) with owner, due date, priority, KPI and evidence. Overdue tasks are flagged. It is seeded with the Slide 2 plan tasks, labelled "Plan (Slide 2)".
- **Data:** edit any cell, add or delete rows, undo, or reset to the original. **Import a changed .xlsx** with the same sheet names; everything recalculates and a change summary is shown. "Back to original file" restores the source. The original file is never modified: edits are a change log applied on top.
- **How numbers are counted:** every definition.

### Embedded AI growth copilot

- **Grounded, not generic:**
  - Every question includes a compact snapshot of the current metrics, computed by code: totals, targets, campaigns, 7-day trends, pace and alerts.
  - The model also has **13 calculation tools** that run on the live (edited or imported) data:
    - `get_overview` · `get_campaign_metrics` · `get_timeseries` · `compare_periods` · `get_diagnosis`
    - `query_records` (flexible filter / group / distinct counts on any table)
    - `get_alerts_and_pace` · `simulate_plan_change` · `get_plan_2026` · `list_tasks`
    - `get_data_definitions` (including what the data does **not** contain)
    - `calculate` (exact arithmetic; the model is instructed never to do mental maths)
    - `propose_action`
- **Insight to action:** `propose_action` drafts a task, a task-status change or a campaign-status change. It is **saved only when the user clicks Confirm**, and can be edited first or discarded.
- **Handling uncertainty:** the instructions require labelling evidence vs assumption, noting that correlation is not proof of cause, and saying "the data can't answer this" with what's missing (ages, colleges, revenue, creative-level data, unique reach, reasons for no-shows, 2026 actuals).
- **Follow-ups:** the last 16 turns are kept, and numbers are re-fetched each time because the data may have changed.
- **Weekly brief button:** what changed, top risks and top actions, then proposes tasks.

**Complete workflow demonstrated:**
1. "Why did Paid Social underperform, and what should we do?"
2. The copilot fetches metrics and diagnosis.
3. It cites ₹274 per attendee, 50% show-up and 12.2% opt-outs.
4. It proposes "Cut Paid Social to retargeting".
5. The user clicks Confirm.
6. The task appears in Tasks, and the overview's open-task count updates.

### Architecture

- **Public build (Vercel):** a single static `index.html` (data + engine + UI + copilot) and one serverless function, `api/chat.js`.
  - The function forwards copilot requests to Google Gemini. The API key stays server-side.
  - Each attempt is capped at 25 s, with retries on busy errors, fallback models and low thinking effort for speed.
  - `vercel.json` allows 60 s.
  - Changes are saved in each viewer's browser (localStorage; imported files in IndexedDB), so reviewers can test without affecting each other.
- **claude.ai build:** the same code, using Claude for the copilot and a shared, persistent team database.
- **Analytics** are pure functions in `engine.js`. Each metric is computed from raw rows on every change, with no cached numbers.

---

## 8. Testing

**Independent verification:** core metrics were computed separately in Python (pandas) from the Excel file and matched the app's engine exactly: 2,050 attendees, 725 both-day visitors, per-campaign spend, registrations, attendees and CAC, and target versions by date. UI flows were tested in a headless browser (Playwright), including persistence across reloads.

| # | Test question / action | Correct answer (verified in code) |
|---|---|---|
| 1 | How many unique people attended? | 2,050 (1,925 registered + 125 walk-ins) |
| 2 | Paid Social cost per attendee? | ₹274 (₹93,000 ÷ 340) |
| 3 | Weakest show-up campaign? | A tie: Paid Social and Creator Partners, both 50% |
| 4 | How many came on both days? | 725 (35.4% of 2,050) |
| 5 | Registrations 15–28 Mar vs 29 Mar–11 Apr | 684 vs 610 (−10.8%) |
| 6 | As of 14 Mar, registrations vs target? | 1,506 vs the launch-plan goal of 2,800 (not 3,200) |
| 7 | Highest opt-out campaign? | Paid Social, 12.2% (117 of 960) |
| 8 | Revenue from ticket sales? | "The data can't answer this" (no price or revenue fields) |
| 9 | Diagnosis → proposed task → Confirm | The task appears in Tasks; nothing is saved without Confirm |
| 10 | **Changed data:** set `AD-C02-0201` spend 9,600 → 19,600, then ask Q2 again | ₹303 (₹1,03,000 ÷ 340) |
| 11 | **Imported file:** the same edit + 60 Paid Social check-in rows removed | Attendees 2,014; spend ₹2,84,000; Paid Social ₹339 per attendee. These match Python on the modified file. |
| 12 | As of 20 Mar 2025, alerts | 4 alerts: behind pace (596 short), budget overrun, Paid Social opt-outs, waitlist |
| 13 | What-if: move ₹20K from Creators to College Partnerships (commit) | 2,626 → 2,690 (+64) |

Copilot answers were spot-checked live against this table. Because the copilot is a language model, phrasing varies; the numbers come from tools.

---

## 9. Setup

**Use it:** open the Vercel link. No login is needed.

**Deploy your own copy (free):**
1. Get a Gemini API key at aistudio.google.com (free tier; don't enable billing).
2. Put `index.html`, `vercel.json`, `README.md` and `api/chat.js` in a GitHub repository.
3. On vercel.com, import the repository, with Framework preset **Other**.
4. Add these environment variables:
   - `GEMINI_API_KEY`
   - `GEMINI_MODEL` (a fast Flash-Lite model ID from AI Studio)
   - `GEMINI_FALLBACK_MODELS` (e.g. `gemini-3.8-flash`)
5. Deploy. After changing variables, redeploy.

**Run locally (dashboard only):** open `index.html` in a browser. The copilot needs the `/api/chat` function, so use `vercel dev` for full local testing.

---

## 10. Tools used

| Tool | Plan | Used for |
|---|---|---|
| Claude (Anthropic), Opus model | Claude Pro | Strategy partner; wrote the engine, UI, copilot and tests; built the claude.ai version |
| Google Gemini API | Free tier | Copilot model on the public build |
| Vercel | Hobby (free) | Hosting + serverless function |
| GitHub | Free | Repository |
| SheetJS (xlsx 0.18.5, via cdnjs) | Open source | Reading uploaded Excel files in the browser |
| Python (pandas, matplotlib), Playwright | Open source | Independent verification, slide charts, automated UI tests |
| Google Fonts (Archivo, Source Sans 3) | Free | Typography |

- **Reused:** the slide layout is adapted from my own team's ProdWiz 6.0 (IIM Lucknow) deck; all content is new.
- **Verified:** every slide number was re-computed from the dataset or the model before use.

---

## 11. Known limitations

- **Assumptions drive the 2026 numbers.** A3 (saturation), A4 (10% reach → lead) and A6 (headline act) matter most; see the sensitivity table. No 2026 actuals exist.
- **Reach is modelled, not observed.** The dataset has no unique reach.
- **Public build storage is per browser.** Edits and tasks don't sync between people; production would use a shared database (e.g. Supabase). The claude.ai build has a shared database, but it needs a claude.ai login.
- **AI availability.** Gemini's free tier can be slow or busy. The app retries, falls back and times out with a clear message; a demo video is provided as backup. The copilot's tool choice can occasionally be imperfect; its numbers always come from code.
- **Attribution.** Single source relationship only; multi-touch cannot be evaluated with this data.
- **Some Slide 3 KPIs are not in the dataset** (per-college lead rate, holdout lift, interest sign-ups), so they are tracked as task KPIs rather than automatic alerts.
- **External figure age.** The 6.5 lakh student figure is from 2012 and should be refreshed.
