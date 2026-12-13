# Century Link Board — E11S → WHC Morning Commute

English-only static PWA for the weekday morning commute from **Century Link, Ying Hei Road (`003443`)** via **Citybus E11S** to **Western Harbour Crossing BBI (`001629` / `E18D73287340B634`)** and onward on **KMB 960X / 968X / 960B** or **Citybus 955 / 982C** toward **North Point Government Primary School, King’s Road**.

## Key Features

- **3-Bus Selector + Live vs. Scheduled Detection**: Shows the next 3 E11S departures at Ying Hei Road with clear **Live** vs. **Scheduled** indicators. Because Citybus's public API omits an explicit GPS flag, the board cross-checks **Mun Tung Estate (`003566`, seq 1)** departures and tracks ETA second drift across refreshes to tell apart en-route GPS buses from scheduled terminus slots.
- **Two-Stage Commute Flow**:
  1. **Catching E11S**: Tap any of the 3 upcoming E11S departures to project its WHC arrival time and see which connecting buses you can actually catch after the ride.
  2. **Already on E11S**: Tracks live E11S buses approaching WHC BBI (`001629`) so you immediately see the next catchable bus and where to stand.
- **3-Tier Travel-Time Estimator**:
  1. **Tier 1**: Direct E11S trip pairing between Ying Hei Rd (`003443`) and WHC (`001629`).
  2. **Tier 2**: Live corridor calibration measuring `Lantau Link (001854) → WHC (001629)` from active `E11S / E11A / E11B` highway runs.
  3. **Tier 3**: Editable baseline fallback (default `32 min`).
- **WHC Boarding Spot Tags**: Groups connectors by operator (**KMB** vs. **Citybus**) with customizable group and per-route spot labels saved in `localStorage`.
- **Preview Modes**: Switch between **Live · E11S**, **Live Proxy · E11B** (real live Citybus & KMB APIs using all-day routes), and **Demo · Mon 07:35** (simulated weekday peak) anytime.
- **Backup Nearest Stops**: Collapsed drawer at the bottom for all-day Tung Chung North stops (The Visionary `S56`/`E32A`, Caribbean Coast `E11A`/`E11B`/`E21D`, Coastal Skyline).

## Run Locally / GitHub Pages

No build step and no API keys required. Serve statically or publish this folder to GitHub Pages:

```bash
python3 -m http.server 8080
```

See [REQUIREMENTS.md](./REQUIREMENTS.md) for stop IDs, API details, and matching logic.
