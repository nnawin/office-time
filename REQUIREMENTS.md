# Century Link Board — requirements for another agent

English-only static PWA for GitHub Pages. No backend. Browser calls official Hong Kong open-data APIs directly (`Access-Control-Allow-Origin: *` on Citybus; KMB `data.etabus.gov.hk` is also used from the browser).

Timezone for every clock and service window: `Asia/Hong_Kong`. There is no DST.

---

## 1. Product

A commuter board for one person who:

1. Walks to **Century Link, Ying Hei Road** in Tung Chung North.
2. Takes **Citybus E11S** on weekday mornings toward Tin Hau.
3. Alights at **Western Harbour Crossing Bus-Bus Interchange (WHC BBI)**.
4. Changes to **960X, 968X, 960B, 982C or 955** toward **North Point Government Primary School, King’s Road**.

The user wrote “North Point Government Highschool”. The stop these five routes actually serve is **North Point Government Primary School (北角官立小學)** on King’s Road / the adjacent Java Road fire-station stop. Label it that way. Do not invent a high-school stop ID.

Language: **English only**. No language toggle.

---

## 2. Hard-coded IDs

### Home and nearby Citybus poles

| Role | Stop ID | English name | Why it is here |
|---|---|---|---|
| Home | `003443` | Century Link, Ying Hei Road | E11S seq 9 outbound |
| Nearby | `003454` | The Visionary, Ying Tung Road | S56 seq 7; ~3 min walk |
| Nearby | `001882` | Caribbean Coast Phase 1, Man Tung Road | All-day E11A / E21D |
| Nearby | `001880` | Caribbean Coast Phase 2, Man Tung Road | E11A / S56 corridor |
| Nearby | `001878` | Coastal Skyline, Man Tung Road | All-day Citybus |

`003443` only has special routes: E11S, E22S, E23A inbound, N21A, R11B. On Saturday afternoon the batch ETA is empty. That is correct.

### E11S path

| Seq | Stop ID | Name |
|---|---|---|
| 1 | `003566` | Mun Tung Estate |
| 8 | `001882` | Caribbean Coast Phase 1 |
| 9 | `003443` | Century Link, Ying Hei Road |
| 11 | `001629` | Western Harbour Crossing BBI |
| 23 | `001363` | Tin Hau Station |

Direction for E11S is outbound only. `route-stop/CTB/E11S/inbound` returns no stops.

### WHC interchange and school

| Operator | Place | Stop ID | Notes |
|---|---|---|---|
| Citybus | WHC BBI island-bound | `001629` | E11S, 955, 982C use this pole |
| Citybus | WHC BBI opposite bound | `001628` | Do **not** use for this commute |
| KMB | WHC BBI island-bound (YT311) | `E18D73287340B634` | 960X inbound, 968X outbound, 960B inbound |
| KMB | WHC BBI NT-bound (YT603) | `AD97EA183A25102C` | Evening / reverse. Do **not** use in the morning |
| Citybus | North Point Government Primary School, King’s Road | `001267` | 955 / 982C toward Sai Wan Ho |
| KMB | NORTH POINT GOVERNMENT PRIMARY SCHOOL (ED352) | `85CACCFD0C731C5B` | 960X / 968X / 960B toward Quarry Bay |
| Citybus | North Point Fire Station, Java Road | `001258` | One stop before the school on 955 / 982C |

---

## 3. API catalogue

Base URLs

- Citybus V2: `https://rt.data.gov.hk/v2/transport/citybus/`
- Citybus/NLB batch: `https://rt.data.gov.hk/v1/transport/batch/` and `https://rt.data.gov.hk/v1.1/transport/batch/`
- KMB/LWB: `https://data.etabus.gov.hk/v1/transport/kmb/`

Do **not** use Citybus V1 ` /v1/transport/citybus-nwfb/` except as historical reference.

### Citybus — static

```
GET /v2/transport/citybus/company/CTB
GET /v2/transport/citybus/route/CTB
GET /v2/transport/citybus/route/CTB/{route}
GET /v2/transport/citybus/stop/{stop_id}
GET /v2/transport/citybus/route-stop/CTB/{route}/outbound
GET /v2/transport/citybus/route-stop/CTB/{route}/inbound
GET /v1.1/transport/batch/stop-route/CTB/{stop_id}
```

Worked URLs

```
https://rt.data.gov.hk/v2/transport/citybus/route/CTB/E11S
https://rt.data.gov.hk/v2/transport/citybus/route/CTB/S56
https://rt.data.gov.hk/v2/transport/citybus/route/CTB/955
https://rt.data.gov.hk/v2/transport/citybus/route/CTB/982C
https://rt.data.gov.hk/v2/transport/citybus/route-stop/CTB/E11S/outbound
https://rt.data.gov.hk/v2/transport/citybus/route-stop/CTB/S56/outbound
https://rt.data.gov.hk/v2/transport/citybus/stop/003443
https://rt.data.gov.hk/v2/transport/citybus/stop/003454
https://rt.data.gov.hk/v1.1/transport/batch/stop-route/CTB/003443
https://rt.data.gov.hk/v1.1/transport/batch/stop-route/CTB/003454
```

### Citybus — live ETA

```
GET /v2/transport/citybus/eta/CTB/{stop_id}/{route}
GET /v1/transport/batch/stop-eta/CTB/{stop_id}
```

Worked URLs

```
https://rt.data.gov.hk/v2/transport/citybus/eta/CTB/003443/E11S
https://rt.data.gov.hk/v2/transport/citybus/eta/CTB/001629/E11S
https://rt.data.gov.hk/v2/transport/citybus/eta/CTB/001629/955
https://rt.data.gov.hk/v2/transport/citybus/eta/CTB/001629/982C
https://rt.data.gov.hk/v2/transport/citybus/eta/CTB/003454/S56
https://rt.data.gov.hk/v1/transport/batch/stop-eta/CTB/003443
https://rt.data.gov.hk/v1/transport/batch/stop-eta/CTB/003454
https://rt.data.gov.hk/v1/transport/batch/stop-eta/CTB/001882
```

ETA object fields that matter: `route`, `dir`, `seq`, `stop`, `dest_en`, `eta_seq`, `eta`, `rmk_en`, `rmk_tc`, `data_timestamp`.

- `eta` empty string + remark `KMB Cycle` / `九巴時段` = scheduled slot from the other joint operator.
- `data: []` = nothing predicted.
- Citybus V2 does **not** expose `noGPS` / `departed`. Those batch fields are NLB-only.

Cache: `Cache-Control: max-age=45`. Poll every 15–20 seconds while the tab is visible. Honour HTTP 429.

Docs

- https://data.gov.hk/en-data/dataset/ctb-eta-transport-realtime-eta
- https://www.citybus.com.hk/datagovhk/bus_eta_api_specifications.pdf
- https://www.citybus.com.hk/datagovhk/bus_eta_data_dictionary.pdf
- https://static.data.gov.hk/opendata/eta/bus-route-list-and-eta-specific-stop-api-specifications.pdf

### KMB — static

```
GET https://data.etabus.gov.hk/v1/transport/kmb/route/
GET https://data.etabus.gov.hk/v1/transport/kmb/route/{route}/{bound}/{service_type}
GET https://data.etabus.gov.hk/v1/transport/kmb/route-stop/{route}/{bound}/{service_type}
GET https://data.etabus.gov.hk/v1/transport/kmb/stop
GET https://data.etabus.gov.hk/v1/transport/kmb/stop/{stop_id}
```

`bound` is `outbound` or `inbound` in the path (`O` / `I` in the payload). `service_type` is `1` for these routes.

Verified variants

| Route | Bound path | Origin → destination (morning useful direction) |
|---|---|---|
| 960X | `inbound` | Tuen Mun / Hung Shui Kiu → Quarry Bay (King’s Road) |
| 968X | `outbound` | Yuen Long (Tak Yip Street) → Quarry Bay (King’s Road) |
| 960B | `inbound` | Tuen Mun (Kin Sang) → Quarry Bay (King’s Road) |

KMB stores 960X *outbound* as Hung Shui Kiu → Quarry Bay. Use the variant whose destination is Quarry Bay / King’s Road. Confirm with `/route/960X/inbound/1` and `/route/960X/outbound/1` if IDs drift.

Worked URLs

```
https://data.etabus.gov.hk/v1/transport/kmb/route/960X/outbound/1
https://data.etabus.gov.hk/v1/transport/kmb/route-stop/960X/outbound/1
https://data.etabus.gov.hk/v1/transport/kmb/route-stop/968X/outbound/1
https://data.etabus.gov.hk/v1/transport/kmb/route-stop/960B/inbound/1
https://data.etabus.gov.hk/v1/transport/kmb/stop/E18D73287340B634
https://data.etabus.gov.hk/v1/transport/kmb/stop/85CACCFD0C731C5B
```

### KMB — live ETA

```
GET https://data.etabus.gov.hk/v1/transport/kmb/eta/{stop_id}/{route}/{service_type}
GET https://data.etabus.gov.hk/v1/transport/kmb/stop-eta/{stop_id}
```

Worked URLs

```
https://data.etabus.gov.hk/v1/transport/kmb/eta/E18D73287340B634/960X/1
https://data.etabus.gov.hk/v1/transport/kmb/eta/E18D73287340B634/968X/1
https://data.etabus.gov.hk/v1/transport/kmb/eta/E18D73287340B634/960B/1
https://data.etabus.gov.hk/v1/transport/kmb/eta/85CACCFD0C731C5B/960X/1
```

KMB remarks such as `Scheduled Bus` / `原定班次` mean timetable, not AVL.

Docs

- https://data.gov.hk/en-data/dataset/hk-td-tis_21-etakmb
- https://data.etabus.gov.hk/datagovhk/kmb_eta_data_dictionary.pdf

955 and 982C are **Citybus**, not KMB.

---

## 4. Classification logic (Live vs. Scheduled)

- **KMB (`data.etabus.gov.hk`)**: Exposes native `"Scheduled Bus"` / `"原定班次"` in `rmk_en` / `rmk_tc` for timetable slots and `""` for live GPS-tracked buses.
- **Citybus (`rt.data.gov.hk/v2/transport/citybus/eta`)**: Does **not** expose a boolean GPS flag or `"Scheduled Bus"` remark in its public open-data API (`rmk_en` is `""` for both en-route and un-departed scheduled trips). To differentiate Live vs. Scheduled reliably:
  1. **Terminus Cross-Check (instant on first load)**: Fetch `E11S` at **Mun Tung Estate (`003566`, seq 1)** alongside **Ying Hei Road (`003443`, seq 9)**. Un-departed scheduled trips still appear at `003566` and match `003443` within the `[6, 22]` min run-time envelope → labeled **Scheduled** (`At Mun Tung · departs HH:MM`). Buses earlier than the first terminus departure have already departed Mun Tung → labeled **Live** (`Departed Mun Tung · en route`).
  2. **ETA Drift Tracking (across ~60s `data_timestamp` ticks)**: GPS-tracked Citybus trips recalculate ETA seconds between updates (`drifted = true` → **Live**), whereas scheduled trips stay frozen to the exact second (`frozenPolls >= 1` → **Scheduled**).
  3. Any remark matching `/cycle|scheduled|時段|班次|timetable|原定/i` is always **Scheduled**; `dataAge > 120s` is **Stale**.

Empty `data` array is not “scheduled”. Combine it with the service calendar:

- E11S: Monday–Friday 06:20–08:25 at Ying Hei Road.
- If empty inside that window → “Inside weekday window — waiting for vehicle ping”.
- If empty outside that window → “Outside E11S morning peak hours” / “No E11S service on weekends”.

Never invent an arrival from a printed timetable and label it live.

---

## 5. Nearby-stop backup logic

1. Rendered in a collapsed `<details>` backup panel at the bottom so the main board stays focused on `E11S → WHC`.
2. Loads on demand when expanded: calls `GET /v1/transport/batch/stop-eta/CTB/{stop_id}` for the 5 poles plus KMB `E32A` at The Visionary (`CC57C2DF592993CB` / `2AA862C9E7E497EE`).
3. Default selected tab: The Visionary `003454`.

---

## 6. Weekday connection mapper & 3-tier travel-time estimator

Commuter path:

```
Mun Tung 003566 --E11S--> Ying Hei 003443 --E11S--> Lantau Link 001854 --E11S--> WHC BBI 001629
                                                                                   walk 1–8 min (default 3 min)
                                                                                   --960X / 968X / 960B / 955 / 982C-->
                                                                                   North Point Government Primary School
```

### 3-Tier E11S Travel-Time Estimator (`003443 → 001629`)

For any selected E11S bus `t_home` at `003443`:

1. **Tier 1 — Direct E11S Trip Pairing**: Match `t_home` to an E11S ETA at WHC `001629` where `t_whc - t_home` falls in `[20, 48]` min. Uses Citybus's live arrival prediction for that exact bus (never an earlier already-passed bus).
2. **Tier 2 — Live Corridor Calibration**: Measure live `Lantau Link (001854) → WHC (001629)` delta (`[10, 26]` min) from active `E11S`, `E11A`, or `E11B` highway runs, plus Leg 1 (`003443 → 001854`, calibrated from E11S or default `12 min`).
3. **Tier 3 — Editable Baseline Fallback**: User-configurable baseline ride time (default `32 min`, `22–40 min`, saved in `localStorage`).

In Stage 2 (**Already on E11S**), the user selects an incoming E11S directly from WHC `001629` ETAs.

### Connection Matching & Boarding Spots

- `readyAt = whcArrival + xferWalk` (default `1 min`).
- Inspect **all** returned ETAs (up to 3) for each of the 5 routes:
  - First ETA `>= readyAt` → **Catchable** (display wait time after alighting + slack after walk).
  - ETA in `[whcArrival, readyAt)` with no later ETA → **Tight**.
  - Live ETAs exist but all precede `whcArrival` → **Later bus (beyond live feed)** with typical peak headway.
  - Weekend → **Weekend** (weekday-only peak routes).
- Highlight the soonest catchable bus across all 5 routes in a **Best Catch** callout with its **WHC boarding spot**.
- Group routes by operator (**KMB**: `960X`, `968X`, `960B`; **Citybus**: `955`, `982C`) with editable group and per-route spot tags stored in `localStorage`.

---

## 7. UI requirements

1. Compact header with route badge, live HKT clock, mode selector (`Live · E11S`, `Live Proxy · E11B`, `Demo · Mon 07:35`), and refresh button.
2. Two-stage toggle: **1. Catching E11S** (3 selectable E11S departure cards with Live/Scheduled badges) and **2. Already on E11S** (incoming WHC buses). No hero mega-counter or "leave home by" banner.
3. Journey Projection Strip showing departure → travel time & tier badge → WHC arrival → ready-to-board time.
4. Best Catch banner + operator-grouped WHC connection cards with inline editable boarding spot labels.
5. Collapsed Backup Nearest Stops drawer.
6. Optional 3-minute Notification API alert; 15s polling while visible, paused when hidden.
7. English copy only; footer cites DATA.GOV.HK / Citybus / KMB and explains Live vs. Scheduled inference.

---

## 8. Stack and deploy

- Static `index.html` + `styles.css` + `app.js`.
- GitHub Pages from repo root. Keep relative `./` paths.
- No API keys.
- Service worker may cache the shell. **Never cache** `rt.data.gov.hk` or `data.etabus.gov.hk`.
- Optional later: Cloudflare Worker + Web Push. Not needed for Pages.

---

## 9. Acceptance checks

| When | Expected |
|---|---|
| Saturday afternoon, home stop | E11S empty + “No service”. Nearby Visionary / Caribbean Coast still list live buses if the feed has them. Connectors marked Weekend. |
| Monday 07:10, home stop | Live E11S minutes at `003443`. |
| Monday 07:40 | E11S ETA at `001629` plus at least one connector Possible or Tight. |
| Feed timeout | Last snapshot / visible error. No fake timetable. |
| Wrong WHC pole `001628` | Must not be used for morning island-bound matching. |

---

## 10. Current implementation map

| File | Role |
|---|---|
| `index.html` | English layout |
| `styles.css` | Century Link board theme |
| `app.js` | Fetch, classify, nearby tabs, WHC matcher |
| `manifest.json` / `sw.js` / `favicon.svg` | PWA shell |
| `README.md` | Pages deploy notes |
| `REQUIREMENTS.md` | This file |
