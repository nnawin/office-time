(() => {
  const POLL_MS = 15000;
  const STALE_MS = 120000;
  const LL_STOP = "001854"; // Lantau Link BBI (island-bound)
  const WHC_CTB = "001629";
  const WHC_KMB_PEAK = "E18D73287340B634";
  const WHC_KMB_960 = "72F743E4D464E498";
  const WHC_KMB_968 = "466111DE1A3E4656";
  const VISIONARY_KMB_INBOUND = "CC57C2DF592993CB";
  const VISIONARY_KMB_OUTBOUND = "2AA862C9E7E497EE";

  const E11S_WINDOW = { start: 6 * 60 + 20, end: 8 * 60 + 25 };

  const NEARBY_STOPS = [
    { id: "003454", name: "The Visionary, Ying Tung Road", walk: "~3 min", highlight: ["S56", "E32A"] },
    { id: "001882", name: "Caribbean Coast Phase 1", walk: "~4 min", highlight: ["E11A", "E11B", "E21D"] },
    { id: "001880", name: "Caribbean Coast Phase 2", walk: "~6 min", highlight: ["E11A", "S56"] },
    { id: "001878", name: "Coastal Skyline, Man Tung Road", walk: "~8 min", highlight: ["E11A", "E21D"] },
    { id: "003443", name: "Century Link, Ying Hei Road", walk: "Home stop", highlight: ["E11S"] },
  ];

  const DEFAULT_SPOTS = {
    group_kmb: "KMB Island East pole (YT311)",
    group_ctb: "Citybus Island-bound pole (001629)",
    route_960X: "",
    route_968X: "",
    route_960B: "",
    route_955: "",
    route_982C: "",
  };

  const PROFILES = {
    live: {
      id: "live",
      route: "E11S",
      terminusName: "Mun Tung Estate",
      terminusStop: "003566",
      homeName: "Ying Hei Road",
      homeStop: "003443",
      llStop: LL_STOP,
      whcStop: WHC_CTB,
      dirFilter: "O",
      termToHomeRange: [6, 22],
      homeToWhcRange: [20, 48],
      homeToLlRange: [6, 22],
      homeToLlDefault: 12,
      expectedRideMins: 32,
      weekdayOnly: true,
      destLabel: "Tin Hau Station",
      whcHeading: "WHC BBI Connections → North Point School",
      groups: [
        { id: "kmb", co: "kmb", title: "KMB · Quarry Bay / North Point" },
        { id: "ctb", co: "ctb", title: "Citybus · Sai Wan Ho / North Point" },
      ],
      connectors: [
        { route: "960X", group: "kmb", co: "kmb", serviceType: "1", whcStop: WHC_KMB_PEAK, dest: "Quarry Bay via North Point School", headway: "15–20 min", start: 6 * 60 + 40, end: 9 * 60 + 20 },
        { route: "968X", group: "kmb", co: "kmb", serviceType: "1", whcStop: WHC_KMB_PEAK, dest: "Quarry Bay via North Point School", headway: "15–20 min", start: 7 * 60 + 10, end: 9 * 60 + 10 },
        { route: "960B", group: "kmb", co: "kmb", serviceType: "1", whcStop: WHC_KMB_PEAK, dest: "Quarry Bay via North Point School", headway: "15–20 min", start: 7 * 60, end: 9 * 60 + 20 },
        { route: "955", group: "ctb", co: "ctb", whcStop: WHC_CTB, dest: "Sai Wan Ho via King’s Road", headway: "20 min", start: 7 * 60, end: 9 * 60 + 30 },
        { route: "982C", group: "ctb", co: "ctb", whcStop: WHC_CTB, dest: "Sai Wan Ho via King’s Road", headway: "20–30 min", start: 7 * 60, end: 9 * 60 },
      ],
    },
    proxy: {
      id: "proxy",
      route: "E11B",
      terminusName: "Mun Tung Estate",
      terminusStop: "003566",
      homeName: "Caribbean Coast Ph 1",
      homeStop: "001882",
      llStop: LL_STOP,
      whcStop: WHC_CTB,
      dirFilter: "I",
      termToHomeRange: [10, 26],
      homeToWhcRange: [26, 52],
      homeToLlRange: [14, 32],
      homeToLlDefault: 22,
      expectedRideMins: 37,
      weekdayOnly: false,
      destLabel: "Tin Hau Station",
      whcHeading: "WHC BBI Live Proxy Connections (All-Day Routes)",
      groups: [
        { id: "kmb", co: "kmb", title: "KMB · Island-bound (Live Proxy)" },
        { id: "ctb", co: "ctb", title: "Citybus · Island-bound (Live Proxy)" },
      ],
      connectors: [
        { route: "960", group: "kmb", co: "kmb", serviceType: "1", whcStop: WHC_KMB_960, dest: "Exhibition Centre Station", headway: "8–15 min", start: 0, end: 24 * 60 },
        { route: "968", group: "kmb", co: "kmb", serviceType: "1", whcStop: WHC_KMB_968, dest: "Causeway Bay (Tin Hau)", headway: "8–15 min", start: 0, end: 24 * 60 },
        { route: "930", group: "ctb", co: "ctb", whcStop: WHC_CTB, dest: "Exhibition Centre Station", headway: "15–20 min", start: 0, end: 24 * 60 },
        { route: "905", group: "ctb", co: "ctb", whcStop: WHC_CTB, dest: "Exhibition Centre Station", headway: "15–20 min", start: 0, end: 24 * 60 },
        { route: "914", group: "ctb", co: "ctb", whcStop: WHC_CTB, dest: "Tin Hau Station", headway: "15–20 min", start: 0, end: 24 * 60 },
      ],
    },
    demo: {
      id: "demo",
      route: "E11S",
      terminusName: "Mun Tung Estate",
      terminusStop: "003566",
      homeName: "Ying Hei Road",
      homeStop: "003443",
      llStop: LL_STOP,
      whcStop: WHC_CTB,
      dirFilter: "O",
      termToHomeRange: [6, 22],
      homeToWhcRange: [20, 48],
      homeToLlRange: [6, 22],
      homeToLlDefault: 12,
      expectedRideMins: 32,
      weekdayOnly: true,
      destLabel: "Tin Hau Station",
      whcHeading: "WHC BBI Connections → North Point School",
      groups: [
        { id: "kmb", co: "kmb", title: "KMB · Quarry Bay / North Point" },
        { id: "ctb", co: "ctb", title: "Citybus · Sai Wan Ho / North Point" },
      ],
      connectors: [
        { route: "960X", group: "kmb", co: "kmb", serviceType: "1", whcStop: WHC_KMB_PEAK, dest: "Quarry Bay via North Point School", headway: "15–20 min", start: 6 * 60 + 40, end: 9 * 60 + 20 },
        { route: "968X", group: "kmb", co: "kmb", serviceType: "1", whcStop: WHC_KMB_PEAK, dest: "Quarry Bay via North Point School", headway: "15–20 min", start: 7 * 60 + 10, end: 9 * 60 + 10 },
        { route: "960B", group: "kmb", co: "kmb", serviceType: "1", whcStop: WHC_KMB_PEAK, dest: "Quarry Bay via North Point School", headway: "15–20 min", start: 7 * 60, end: 9 * 60 + 20 },
        { route: "955", group: "ctb", co: "ctb", whcStop: WHC_CTB, dest: "Sai Wan Ho via King’s Road", headway: "20 min", start: 7 * 60, end: 9 * 60 + 30 },
        { route: "982C", group: "ctb", co: "ctb", whcStop: WHC_CTB, dest: "Sai Wan Ho via King’s Road", headway: "20–30 min", start: 7 * 60, end: 9 * 60 },
      ],
    },
  };

  const els = {
    routeBadge: document.getElementById("routeBadge"),
    routeKicker: document.getElementById("routeKicker"),
    clock: document.getElementById("clock"),
    modeSelect: document.getElementById("modeSelect"),
    refreshBtn: document.getElementById("refreshBtn"),
    modeBanner: document.getElementById("modeBanner"),
    stageHomeBtn: document.getElementById("stageHomeBtn"),
    stageOnboardBtn: document.getElementById("stageOnboardBtn"),
    stageHomeTitle: document.getElementById("stageHomeTitle"),
    stageHomeSub: document.getElementById("stageHomeSub"),
    stageOnboardTitle: document.getElementById("stageOnboardTitle"),
    e11sHeading: document.getElementById("e11sHeading"),
    e11sSub: document.getElementById("e11sSub"),
    freshness: document.getElementById("freshness"),
    busGrid: document.getElementById("busGrid"),
    detectLegend: document.getElementById("detectLegend"),
    whcHeading: document.getElementById("whcHeading"),
    whcSub: document.getElementById("whcSub"),
    editSpotsBtn: document.getElementById("editSpotsBtn"),
    journeyStrip: document.getElementById("journeyStrip"),
    bestCatch: document.getElementById("bestCatch"),
    spotEditor: document.getElementById("spotEditor"),
    spotFields: document.getElementById("spotFields"),
    resetSpotsBtn: document.getElementById("resetSpotsBtn"),
    saveSpotsBtn: document.getElementById("saveSpotsBtn"),
    connGroups: document.getElementById("connGroups"),
    baselineMins: document.getElementById("baselineMins"),
    xferMins: document.getElementById("xferMins"),
    notifyBtn: document.getElementById("notifyBtn"),
    nearbyDetails: document.getElementById("nearbyDetails"),
    nearbyTabs: document.getElementById("nearbyTabs"),
    nearbyRows: document.getElementById("nearbyRows"),
  };

  function loadSpots() {
    try {
      const saved = JSON.parse(localStorage.getItem("e11s-spots-v2") || "{}");
      return { ...DEFAULT_SPOTS, ...saved };
    } catch {
      return { ...DEFAULT_SPOTS };
    }
  }

  const state = {
    mode: localStorage.getItem("e11s-mode") || "live",
    stage: localStorage.getItem("e11s-stage") || "home", // 'home' | 'onboard'
    selectedHomeIdx: 0,
    selectedOnboardIdx: 0,
    baselineMins: Number(localStorage.getItem("e11s-baseline") || 32),
    xferMins: Number(localStorage.getItem("e11s-xfer") || 1),
    notify: localStorage.getItem("e11s-notify") === "1",
    notifiedFor: null,
    spots: loadSpots(),
    spotsOpen: false,
    nearbyId: localStorage.getItem("e11s-nearby") || "003454",
    nearbyCache: {},
    nearbyLoaded: false,
    e32aRows: [],
    // Live data for active profile
    nowMs: Date.now(),
    homeRows: [],
    terminusRows: [],
    llRows: [],
    whcRows: [],
    corridor: null, // { llToWhcMins, leg1Mins, totalMins, source }
    connections: {}, // route -> classified rows[]
    lastStamp: null,
    lastError: null,
    // Drift tracking across refreshes: key = `${stop}|${route}` -> { stamp, etas: [{ etaMs, drifted, frozenPolls }] }
    driftHistory: {},
    timer: null,
  };

  if (!PROFILES[state.mode]) state.mode = "live";

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function activeProfile() {
    return PROFILES[state.mode];
  }

  function hkDate(ms = Date.now()) {
    return new Date(new Date(ms).toLocaleString("en-US", { timeZone: "Asia/Hong_Kong" }));
  }

  function currentClockMs() {
    if (state.mode === "demo") {
      // Fixed Monday 07:35:00 HKT reference
      return Date.parse("2026-12-14T07:35:00+08:00");
    }
    return Date.now();
  }

  function minutesOfDay(d) {
    return d.getHours() * 60 + d.getMinutes();
  }

  function isWeekday(ms = currentClockMs()) {
    if (state.mode === "demo") return true;
    const day = hkDate(ms).getDay();
    return day >= 1 && day <= 5;
  }

  function inE11sWindow(ms = currentClockMs()) {
    if (state.mode === "demo") return true;
    const mins = minutesOfDay(hkDate(ms));
    return isWeekday(ms) && mins >= E11S_WINDOW.start && mins <= E11S_WINDOW.end;
  }

  function inConnWindow(conn, ms = currentClockMs()) {
    const profile = activeProfile();
    if (!profile.weekdayOnly) return true;
    if (state.mode === "demo") return true;
    const mins = minutesOfDay(hkDate(ms));
    return isWeekday(ms) && mins >= conn.start && mins <= conn.end;
  }

  function clockOf(ms) {
    if (!Number.isFinite(ms)) return "—";
    return new Date(ms).toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Asia/Hong_Kong",
    });
  }

  function minsBetween(targetMs, baseMs) {
    return Math.round((targetMs - baseMs) / 60000);
  }

  function minsFromNow(targetMs, nowMs) {
    return Math.max(0, Math.round((targetMs - nowMs) / 60000));
  }

  function getSpotLabel(route, groupId) {
    const override = (state.spots[`route_${route}`] || "").trim();
    if (override) return override;
    const groupSpot = (state.spots[`group_${groupId}`] || "").trim();
    if (groupSpot) return groupSpot;
    return DEFAULT_SPOTS[`group_${groupId}`] || "";
  }

  async function fetchJson(url, retries = 2) {
    const res = await fetch(url, { cache: "no-store" });
    if (res.status === 429 && retries > 0) {
      const wait = Math.pow(2, 2 - retries) * 1000;
      await new Promise((r) => setTimeout(r, wait));
      return fetchJson(url, retries - 1);
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }

  function ctbEta(stop, route) {
    return fetchJson(`https://rt.data.gov.hk/v2/transport/citybus/eta/CTB/${stop}/${route}`);
  }
  function ctbStopEta(stop) {
    return fetchJson(`https://rt.data.gov.hk/v1/transport/batch/stop-eta/CTB/${stop}`);
  }
  function kmbEta(stop, route, serviceType = "1") {
    return fetchJson(`https://data.etabus.gov.hk/v1/transport/kmb/eta/${stop}/${route}/${serviceType}`);
  }

  function baseClassify(row, nowMs, co = "ctb") {
    const remark = `${row.rmk_en || ""} ${row.rmk_tc || ""} ${row.rmk || ""}`.trim();
    const scheduledRemark = /cycle|scheduled|時段|班次|timetable|原定/i.test(remark);
    const etaMs = row.eta ? Date.parse(row.eta) : NaN;
    const stampMs = row.data_timestamp ? Date.parse(row.data_timestamp) : NaN;
    const dataAge = Number.isFinite(stampMs) ? nowMs - stampMs : Infinity;
    const mins = Number.isFinite(etaMs) ? minsFromNow(etaMs, nowMs) : null;

    let kind = "uncertain";
    let evidence = "";
    if (!row.eta || !Number.isFinite(etaMs)) {
      kind = scheduledRemark ? "scheduled" : "uncertain";
      evidence = remark || "No ETA";
    } else if (scheduledRemark) {
      kind = "scheduled";
      evidence = co === "kmb" ? "KMB scheduled timetable" : (remark || "Scheduled slot");
    } else if (dataAge > STALE_MS) {
      kind = "stale";
      evidence = `Feed ${Math.round(dataAge / 1000)}s old`;
    } else {
      kind = "live";
      evidence = co === "kmb" ? "KMB GPS live" : "Tracking active";
    }

    return {
      co,
      route: row.route,
      dir: row.dir || "",
      seq: row.seq,
      dest: row.dest_en || row.dest || "",
      remark,
      etaMs,
      mins,
      kind,
      evidence,
      dataAge,
      dataTimestamp: row.data_timestamp || "",
      drifted: false,
      frozenPolls: 0,
      terminusEtaMs: null,
    };
  }

  /**
   * Track ETA second-level drift between Citybus data_timestamp ticks (~60s).
   * GPS-tracked buses shift by seconds; scheduled buses stay frozen to the exact second.
   */
  function applyDriftTracking(stopKey, rows) {
    const prev = state.driftHistory[stopKey];
    const currentStamp = rows[0]?.dataTimestamp || "";
    const nextTracked = rows.map((row) => {
      let drifted = false;
      let frozenPolls = 0;
      if (prev) {
        // Match closest previous bus within ±4 minutes
        let best = null;
        let bestDiff = Infinity;
        for (const p of prev.etas) {
          const d = Math.abs(row.etaMs - p.etaMs);
          if (d <= 4 * 60000 && d < bestDiff) {
            best = p;
            bestDiff = d;
          }
        }
        if (best) {
          drifted = best.drifted;
          frozenPolls = best.frozenPolls;
          if (currentStamp && prev.stamp && currentStamp !== prev.stamp) {
            if (bestDiff >= 2000) {
              drifted = true;
              frozenPolls = 0;
            } else if (bestDiff === 0 && !drifted) {
              frozenPolls += 1;
            }
          }
        }
      }
      row.drifted = drifted;
      row.frozenPolls = frozenPolls;
      return { etaMs: row.etaMs, drifted, frozenPolls };
    });

    if (currentStamp) {
      state.driftHistory[stopKey] = { stamp: currentStamp, etas: nextTracked };
    }
  }

  /**
   * Cross-check Citybus home stop ETAs against terminus (seq 1) departures + drift.
   * Gives instant Live (Departed / En route) vs Scheduled (Still at terminus) on first load.
   */
  function annotateCitybusLiveStatus(homeRows, terminusRows, profile, nowMs) {
    applyDriftTracking(`${profile.homeStop}|${profile.route}`, homeRows);

    const [minRun, maxRun] = profile.termToHomeRange;
    const midRun = (minRun + maxRun) / 2;
    const futureTerm = terminusRows.filter((t) => Number.isFinite(t.etaMs) && t.etaMs >= nowMs - 60000);
    const usedTerm = new Set();

    // Pair home ETAs to un-departed terminus departures when offset matches route run time
    homeRows.forEach((h) => {
      let bestIdx = -1;
      let bestScore = Infinity;
      futureTerm.forEach((t, idx) => {
        if (usedTerm.has(idx)) return;
        const deltaMin = (h.etaMs - t.etaMs) / 60000;
        if (deltaMin >= minRun && deltaMin <= maxRun) {
          const score = Math.abs(deltaMin - midRun);
          if (score < bestScore) {
            bestScore = score;
            bestIdx = idx;
          }
        }
      });
      if (bestIdx !== -1) {
        usedTerm.add(bestIdx);
        h.terminusEtaMs = futureTerm[bestIdx].etaMs;
      }
    });

    const earliestTermMs = futureTerm[0]?.etaMs ?? null;

    homeRows.forEach((h) => {
      if (h.kind === "stale" || h.kind === "uncertain") return;
      if (/cycle|scheduled|時段|班次|timetable|原定/i.test(h.remark)) {
        h.kind = "scheduled";
        h.evidence = h.remark || "Scheduled slot";
        return;
      }
      if (h.drifted) {
        h.kind = "live";
        h.evidence = "GPS active · ETA updating";
        return;
      }
      if (h.terminusEtaMs !== null) {
        h.kind = "scheduled";
        h.evidence = `At ${profile.terminusName} · departs ${clockOf(h.terminusEtaMs)}`;
        return;
      }
      if (earliestTermMs !== null && h.etaMs < earliestTermMs + minRun * 60000) {
        h.kind = "live";
        h.evidence = `Departed ${profile.terminusName} · en route`;
        return;
      }
      if (futureTerm.length === 0 && h.mins !== null && h.mins <= 28) {
        h.kind = "live";
        h.evidence = `Departed ${profile.terminusName} · en route`;
        return;
      }
      if (h.frozenPolls >= 1) {
        h.kind = "scheduled";
        h.evidence = "Static ETA across refreshes";
        return;
      }
      h.kind = "live";
      h.evidence = "En route · verifying GPS";
    });
  }

  /**
   * Pair upstream stop ETAs with downstream stop ETAs inside [minMins, maxMins].
   */
  function findBestDeltaPair(upRows, downRows, minMins, maxMins, targetMins) {
    let best = null;
    for (const u of upRows) {
      if (!Number.isFinite(u.etaMs)) continue;
      for (const d of downRows) {
        if (!Number.isFinite(d.etaMs)) continue;
        const diff = (d.etaMs - u.etaMs) / 60000;
        if (diff >= minMins && diff <= maxMins) {
          const score = Math.abs(diff - targetMins);
          if (!best || score < best.score) {
            best = { up: u, down: d, mins: diff, score };
          }
        }
      }
    }
    return best;
  }

  /**
   * 3-Tier Travel-Time Estimator for a specific home bus -> WHC BBI.
   */
  function estimateWhcArrival(bus, profile) {
    if (!bus || !Number.isFinite(bus.etaMs)) return null;

    if (state.stage === "onboard") {
      return {
        whcArrivalMs: bus.etaMs,
        travelMins: null,
        tier: "tier1",
        sourceLabel: `Live ${profile.route} WHC ETA`,
      };
    }

    // Tier 1: Direct trip match between home ETA and live WHC ETA for this exact route
    const [minRide, maxRide] = profile.homeToWhcRange;
    const targetRide = profile.id === "proxy" ? profile.expectedRideMins : state.baselineMins;
    let bestWhc = null;
    let bestScore = Infinity;
    for (const w of state.whcRows) {
      if (!Number.isFinite(w.etaMs)) continue;
      const deltaMin = (w.etaMs - bus.etaMs) / 60000;
      if (deltaMin >= minRide && deltaMin <= maxRide) {
        const score = Math.abs(deltaMin - targetRide);
        if (score < bestScore) {
          bestScore = score;
          bestWhc = { whc: w, mins: deltaMin };
        }
      }
    }
    if (bestWhc) {
      return {
        whcArrivalMs: bestWhc.whc.etaMs,
        travelMins: Math.round(bestWhc.mins),
        tier: "tier1",
        sourceLabel: `Tier 1 · Direct ${profile.route} WHC match`,
      };
    }

    // Tier 2: Live corridor calibration (Lantau Link 001854 -> WHC 001629 via E11S / E11A / E11B)
    if (state.corridor && Number.isFinite(state.corridor.totalMins)) {
      const travelMins = Math.round(state.corridor.totalMins);
      return {
        whcArrivalMs: bus.etaMs + travelMins * 60000,
        travelMins,
        tier: "tier2",
        sourceLabel: `Tier 2 · Live corridor (${state.corridor.source})`,
      };
    }

    // Tier 3: Editable baseline fallback
    const baseline = profile.id === "proxy" ? profile.expectedRideMins : state.baselineMins;
    return {
      whcArrivalMs: bus.etaMs + baseline * 60000,
      travelMins: baseline,
      tier: "tier3",
      sourceLabel: `Tier 3 · Baseline (${baseline} min)`,
    };
  }

  function buildDemoPayload() {
    const nowMs = currentClockMs(); // Mon 07:35:00 HKT
    const at = (minsFromNow) => nowMs + minsFromNow * 60000;

    // 3 E11S buses at Ying Hei Rd: #1 Live (en route), #2 Live (GPS updating), #3 Scheduled (at Mun Tung)
    const homeRows = [
      {
        co: "ctb", route: "E11S", dir: "O", seq: 9, dest: "Tin Hau Station",
        remark: "", etaMs: at(4) + 18000, mins: 4, kind: "live",
        evidence: "Departed Mun Tung · en route", dataAge: 14000, drifted: true, terminusEtaMs: null,
      },
      {
        co: "ctb", route: "E11S", dir: "O", seq: 9, dest: "Tin Hau Station",
        remark: "", etaMs: at(16) + 42000, mins: 17, kind: "live",
        evidence: "GPS active · ETA updating", dataAge: 14000, drifted: true, terminusEtaMs: null,
      },
      {
        co: "ctb", route: "E11S", dir: "O", seq: 9, dest: "Tin Hau Station",
        remark: "", etaMs: at(31), mins: 31, kind: "scheduled",
        evidence: "At Mun Tung · departs 07:54", dataAge: 14000, drifted: false, terminusEtaMs: at(19),
      },
    ];

    // Live E11S buses approaching WHC:
    // - 07:43 (8 min): an earlier E11S you're already riding in Stage 2!
    // - 08:01 (26 min): direct Tier 1 match for Bus #1 (07:39 + 22m = 08:01)
    const whcRows = [
      {
        co: "ctb", route: "E11S", dir: "O", seq: 11, dest: "Tin Hau Station",
        remark: "", etaMs: at(8) + 12000, mins: 8, kind: "live",
        evidence: "Approaching Western Harbour Tunnel", dataAge: 14000,
      },
      {
        co: "ctb", route: "E11S", dir: "O", seq: 11, dest: "Tin Hau Station",
        remark: "", etaMs: at(26) + 25000, mins: 26, kind: "live",
        evidence: "Live E11S approaching WHC", dataAge: 14000,
      },
    ];

    const corridor = { llToWhcMins: 15, leg1Mins: 8, totalMins: 23, source: "E11S / E11A highway" };

    const mk = (co, route, minsList, kinds) =>
      minsList.map((m, i) => ({
        co,
        route,
        dest: "",
        remark: kinds[i] === "scheduled" ? "Scheduled Bus" : "",
        etaMs: at(m),
        mins: m,
        kind: kinds[i],
        evidence: kinds[i] === "scheduled" ? "Scheduled timetable" : "Live GPS",
        dataAge: 12000,
      }));

    const connections = {
      "960X": mk("kmb", "960X", [12, 27, 43], ["live", "live", "scheduled"]),
      "968X": mk("kmb", "968X", [15, 31, 48], ["live", "live", "scheduled"]),
      "960B": mk("kmb", "960B", [19, 36, 54], ["live", "scheduled", "scheduled"]),
      "955":  mk("ctb", "955",  [14, 33, 52], ["live", "live", "scheduled"]),
      "982C": mk("ctb", "982C", [10, 29],     ["live", "scheduled"]),
    };

    return { nowMs, homeRows, whcRows, corridor, connections };
  }

  async function loadCorridorCalibration(profile, nowMs) {
    // Try E11S first (if in live mode), then E11A, then E11B on Lantau Link (001854) -> WHC (001629)
    const candidates = profile.id === "proxy" ? ["E11B", "E11A"] : ["E11S", "E11A", "E11B"];
    let llToWhc = null;
    let source = null;

    for (const r of candidates) {
      try {
        const [llJson, whcJson] = await Promise.all([ctbEta(LL_STOP, r), ctbEta(WHC_CTB, r)]);
        const llRows = (llJson.data || [])
          .filter((row) => (r === "E11S" ? row.dir === "O" : row.dir === "I"))
          .map((row) => baseClassify(row, nowMs, "ctb"))
          .filter((row) => Number.isFinite(row.etaMs));
        const whcRows = (whcJson.data || [])
          .filter((row) => (r === "E11S" ? row.dir === "O" : row.dir === "I"))
          .map((row) => baseClassify(row, nowMs, "ctb"))
          .filter((row) => Number.isFinite(row.etaMs));

        const pair = findBestDeltaPair(llRows, whcRows, 10, 26, 15);
        if (pair) {
          llToWhc = pair.mins;
          source = r;
          break;
        }
      } catch {
        // try next corridor route
      }
    }

    if (llToWhc === null) return null;

    // Also try calibrating Leg 1 (home -> Lantau Link) from active route
    let leg1 = profile.homeToLlDefault;
    const leg1Pair = findBestDeltaPair(
      state.homeRows,
      state.llRows,
      profile.homeToLlRange[0],
      profile.homeToLlRange[1],
      profile.homeToLlDefault
    );
    if (leg1Pair) leg1 = leg1Pair.mins;

    return {
      llToWhcMins: llToWhc,
      leg1Mins: leg1,
      totalMins: leg1 + llToWhc,
      source: `${source} live`,
    };
  }

  async function loadPrimaryData() {
    const profile = activeProfile();
    state.lastError = null;

    if (state.mode === "demo") {
      const demo = buildDemoPayload();
      state.nowMs = demo.nowMs;
      state.homeRows = demo.homeRows;
      state.whcRows = demo.whcRows;
      state.corridor = demo.corridor;
      state.connections = demo.connections;
      state.lastStamp = demo.nowMs;
      return;
    }

    const nowMs = Date.now();
    state.nowMs = nowMs;

    const [homeJson, termJson, llJson, whcJson] = await Promise.all([
      ctbEta(profile.homeStop, profile.route),
      ctbEta(profile.terminusStop, profile.route).catch(() => ({ data: [] })),
      ctbEta(profile.llStop, profile.route).catch(() => ({ data: [] })),
      ctbEta(profile.whcStop, profile.route).catch(() => ({ data: [] })),
    ]);

    const filterDir = (rows) =>
      (rows || []).filter((r) => !profile.dirFilter || !r.dir || r.dir === profile.dirFilter);

    const homeRows = filterDir(homeJson.data)
      .map((r) => baseClassify(r, nowMs, "ctb"))
      .filter((r) => Number.isFinite(r.etaMs))
      .sort((a, b) => a.etaMs - b.etaMs)
      .slice(0, 3);

    const terminusRows = filterDir(termJson.data)
      .filter((r) => r.seq === 1)
      .map((r) => baseClassify(r, nowMs, "ctb"))
      .filter((r) => Number.isFinite(r.etaMs))
      .sort((a, b) => a.etaMs - b.etaMs);

    const llRows = filterDir(llJson.data)
      .map((r) => baseClassify(r, nowMs, "ctb"))
      .filter((r) => Number.isFinite(r.etaMs))
      .sort((a, b) => a.etaMs - b.etaMs);

    const whcRows = filterDir(whcJson.data)
      .map((r) => baseClassify(r, nowMs, "ctb"))
      .filter((r) => Number.isFinite(r.etaMs))
      .sort((a, b) => a.etaMs - b.etaMs)
      .slice(0, 3);

    applyDriftTracking(`${profile.whcStop}|${profile.route}`, whcRows);
    whcRows.forEach((w) => {
      if (w.drifted) w.evidence = "GPS active · approaching WHC";
      else if (w.mins <= 25) w.evidence = "En route to WHC";
      else w.evidence = "Projected arrival at WHC";
    });

    annotateCitybusLiveStatus(homeRows, terminusRows, profile, nowMs);

    state.homeRows = homeRows;
    state.terminusRows = terminusRows;
    state.llRows = llRows;
    state.whcRows = whcRows;

    const stampStr = homeJson.data?.[0]?.data_timestamp || homeJson.generated_timestamp;
    state.lastStamp = stampStr ? Date.parse(stampStr) : nowMs;

    // Fetch WHC connectors + corridor calibration in parallel
    const [corridor] = await Promise.all([
      loadCorridorCalibration(profile, nowMs),
      ...profile.connectors.map(async (conn) => {
        try {
          const json =
            conn.co === "kmb"
              ? await kmbEta(conn.whcStop, conn.route, conn.serviceType)
              : await ctbEta(conn.whcStop, conn.route);
          const rows = (json.data || [])
            .map((r) => baseClassify({ ...r, route: conn.route }, nowMs, conn.co))
            .filter((r) => Number.isFinite(r.etaMs))
            .sort((a, b) => a.etaMs - b.etaMs)
            .slice(0, 3);

          if (conn.co === "ctb") {
            applyDriftTracking(`${conn.whcStop}|${conn.route}`, rows);
            rows.forEach((r) => {
              if (r.kind === "live" && r.drifted) r.evidence = "Citybus GPS live";
              else if (r.kind === "live" && r.frozenPolls >= 1) {
                r.kind = "scheduled";
                r.evidence = "Static ETA (scheduled)";
              }
            });
          }
          state.connections[conn.route] = rows;
        } catch {
          state.connections[conn.route] = [];
        }
      }),
    ]);

    state.corridor = corridor;

    // Keep selected indices valid
    if (state.selectedHomeIdx >= state.homeRows.length) state.selectedHomeIdx = 0;
    if (state.selectedOnboardIdx >= state.whcRows.length) state.selectedOnboardIdx = 0;

    if (state.mode === "live" && state.homeRows[0]) {
      maybeNotify(state.homeRows[0]);
    }
  }

  async function loadNearbyStop(stopId) {
    try {
      const json = await ctbStopEta(stopId);
      const nowMs = Date.now();
      state.nearbyCache[stopId] = (json.data || [])
        .map((r) => baseClassify(r, nowMs, "ctb"))
        .filter((r) => Number.isFinite(r.etaMs))
        .sort((a, b) => a.etaMs - b.etaMs)
        .slice(0, 8);
    } catch {
      state.nearbyCache[stopId] = [];
    }
    if (stopId === state.nearbyId) renderNearbyRows();
  }

  async function loadE32A() {
    try {
      const nowMs = Date.now();
      const [inb, outb] = await Promise.all([
        kmbEta(VISIONARY_KMB_INBOUND, "E32A", "1"),
        kmbEta(VISIONARY_KMB_OUTBOUND, "E32A", "1"),
      ]);
      state.e32aRows = [...(inb.data || []), ...(outb.data || [])]
        .map((r) => baseClassify(r, nowMs, "kmb"))
        .filter((r) => Number.isFinite(r.etaMs))
        .sort((a, b) => a.etaMs - b.etaMs)
        .slice(0, 4);
    } catch {
      state.e32aRows = [];
    }
    if (state.nearbyId === "003454") renderNearbyRows();
  }

  async function refreshNearby() {
    state.nearbyLoaded = true;
    await Promise.all([
      loadNearbyStop(state.nearbyId),
      loadE32A(),
      ...NEARBY_STOPS.filter((s) => s.id !== state.nearbyId).map((s) => loadNearbyStop(s.id)),
    ]);
  }

  function selectedBus() {
    if (state.stage === "onboard") return state.whcRows[state.selectedOnboardIdx] || null;
    return state.homeRows[state.selectedHomeIdx] || null;
  }

  function renderHeaderAndBanner() {
    const profile = activeProfile();
    els.routeBadge.textContent = profile.route;
    els.routeKicker.textContent = `${profile.homeName} (${profile.homeStop}) → WHC BBI`;
    els.modeSelect.value = state.mode;

    els.stageHomeTitle.textContent = `1. Catching ${profile.route}`;
    els.stageHomeSub.textContent = `Pick a bus at ${profile.homeName}`;
    els.stageOnboardTitle.textContent = `2. Already on ${profile.route}`;
    els.stageHomeBtn.classList.toggle("active", state.stage === "home");
    els.stageHomeBtn.setAttribute("aria-selected", String(state.stage === "home"));
    els.stageOnboardBtn.classList.toggle("active", state.stage === "onboard");
    els.stageOnboardBtn.setAttribute("aria-selected", String(state.stage === "onboard"));

    if (state.mode === "proxy") {
      els.modeBanner.hidden = false;
      els.modeBanner.innerHTML = `
        <span><strong>Live Proxy Mode (E11B):</strong> Calling real Citybus &amp; KMB APIs using all-day route E11B (Mun Tung → Caribbean Coast → WHC) + all-day WHC routes.</span>
        <button type="button" id="backLiveBtn">Switch to E11S</button>
      `;
      document.getElementById("backLiveBtn")?.addEventListener("click", () => setMode("live"));
    } else if (state.mode === "demo") {
      els.modeBanner.hidden = false;
      els.modeBanner.innerHTML = `
        <span><strong>Demo Mode (Mon 07:35 HKT):</strong> Simulated weekday morning peak showing live/scheduled badges, 3-tier travel times, and WHC connections.</span>
        <button type="button" id="backLiveBtn">Switch to Live</button>
      `;
      document.getElementById("backLiveBtn")?.addEventListener("click", () => setMode("live"));
    } else {
      els.modeBanner.hidden = true;
    }
  }

  function renderBusSelector() {
    const profile = activeProfile();
    const isOnboard = state.stage === "onboard";
    const rows = isOnboard ? state.whcRows : state.homeRows;
    const selectedIdx = isOnboard ? state.selectedOnboardIdx : state.selectedHomeIdx;

    els.e11sHeading.textContent = isOnboard
      ? `Incoming ${profile.route} at WHC BBI (${profile.whcStop})`
      : `Next 3 ${profile.route} at ${profile.homeName}`;
    els.e11sSub.textContent = isOnboard
      ? "Select the bus you are riding to see which WHC connector to board next"
      : "Tap a departure below to project its Western Harbour Crossing connections";
    els.detectLegend.style.display = isOnboard ? "none" : "flex";

    if (state.lastError) {
      els.freshness.textContent = `Error: ${state.lastError}`;
    } else if (state.mode === "demo") {
      els.freshness.textContent = "Simulated · 07:35:00 HKT";
    } else if (state.lastStamp) {
      const age = Math.max(0, Math.round((Date.now() - state.lastStamp) / 1000));
      els.freshness.textContent = `Updated ${age}s ago`;
    }

    if (!rows.length) {
      const weekday = isWeekday();
      const inWin = inE11sWindow();
      let title = `No ${profile.route} currently reporting`;
      let desc = "";
      if (profile.id === "live") {
        if (!weekday) {
          title = "No E11S service on weekends";
          desc = "E11S runs Monday–Friday mornings only (06:20–08:20 at Ying Hei Road). Try Live Proxy (E11B) or Demo mode above to preview the commute board.";
        } else if (inWin) {
          title = "Inside weekday window — waiting for vehicle ping";
          desc = "No E11S ETA is reporting at stop 003443 yet. Auto-refreshing every 15s.";
        } else {
          title = "Outside E11S morning peak hours";
          desc = "E11S operates Mon–Fri mornings (~06:20–08:20 at Ying Hei Road). Use Live Proxy (E11B) or Demo mode to test anytime.";
        }
      } else {
        desc = `Citybus returned no upcoming ${profile.route} arrivals right now.`;
      }

      els.busGrid.innerHTML = `
        <div class="bus-empty">
          <div>
            <strong>${escapeHtml(title)}</strong>
            <span>${escapeHtml(desc)}</span>
          </div>
          ${
            state.mode === "live"
              ? `<div style="display:flex;gap:8px;flex-wrap:wrap">
                   <button type="button" class="ghost sm" id="tryProxyBtn">Try Live Proxy (E11B)</button>
                   <button type="button" class="primary sm" id="tryDemoBtn">Try Demo (07:35)</button>
                 </div>`
              : ""
          }
        </div>
      `;
      document.getElementById("tryProxyBtn")?.addEventListener("click", () => setMode("proxy"));
      document.getElementById("tryDemoBtn")?.addEventListener("click", () => setMode("demo"));
      return;
    }

    els.busGrid.innerHTML = rows
      .map((bus, idx) => {
        const isSelected = idx === selectedIdx;
        const minsLabel = bus.mins <= 1 ? "Now" : String(bus.mins);
        const unit = bus.mins <= 1 ? "" : `<span class="unit">min</span>`;
        const urgent = bus.mins <= 5 ? " urgent" : "";
        const pillLabel =
          bus.kind === "live" ? "Live" : bus.kind === "scheduled" ? "Scheduled" : bus.kind;
        const dotClass = bus.kind === "live" ? "live" : "scheduled";

        let footerLine = "";
        if (!isOnboard) {
          const est = estimateWhcArrival(bus, profile);
          if (est) {
            const prefix = est.tier === "tier1" ? "WHC live" : "Est. WHC";
            footerLine = `
              <div class="bus-whc-preview">
                <span>${prefix} ${clockOf(est.whcArrivalMs)}</span>
                <span>~${est.travelMins}m ride</span>
              </div>
            `;
          }
        } else {
          footerLine = `
            <div class="bus-whc-preview">
              <span>WHC BBI (${profile.whcStop})</span>
              <span>${bus.kind === "live" ? "Tracking" : "Scheduled"}</span>
            </div>
          `;
        }

        return `
          <button type="button" class="bus-card${isSelected ? " selected" : ""}" data-bus-idx="${idx}">
            <div class="bus-card-top">
              <span class="slot-tag">${isOnboard ? `Arriving #${idx + 1}` : `Bus #${idx + 1}`}</span>
              <span class="status-pill ${bus.kind}"><span class="dot ${dotClass}"></span>${escapeHtml(pillLabel)}</span>
            </div>
            <div class="bus-mins-row">
              <div class="bus-mins${urgent}">${minsLabel}${unit}</div>
              <div class="bus-clock">${clockOf(bus.etaMs)}</div>
            </div>
            <div class="bus-evidence">${escapeHtml(bus.evidence)}</div>
            ${footerLine}
          </button>
        `;
      })
      .join("");

    els.busGrid.querySelectorAll(".bus-card").forEach((card) => {
      card.addEventListener("click", () => {
        const idx = Number(card.dataset.busIdx);
        if (isOnboard) state.selectedOnboardIdx = idx;
        else state.selectedHomeIdx = idx;
        renderBusSelector();
        renderWhcSection();
      });
    });
  }

  function renderSpotEditor() {
    const profile = activeProfile();
    els.spotEditor.hidden = !state.spotsOpen;
    if (!state.spotsOpen) return;

    const fields = [
      { key: "group_kmb", label: "KMB Group Default Spot (960X / 968X / 960B)", placeholder: DEFAULT_SPOTS.group_kmb },
      { key: "group_ctb", label: "Citybus Group Default Spot (955 / 982C)", placeholder: DEFAULT_SPOTS.group_ctb },
      ...profile.connectors.map((c) => ({
        key: `route_${c.route}`,
        label: `Override for ${c.route} (optional)`,
        placeholder: `Inherits ${c.co.toUpperCase()} group spot`,
      })),
    ];

    els.spotFields.innerHTML = fields
      .map(
        (f) => `
          <div class="spot-field">
            <label for="spot_${escapeHtml(f.key)}">${escapeHtml(f.label)}</label>
            <input id="spot_${escapeHtml(f.key)}" data-spot-key="${escapeHtml(f.key)}" type="text"
              value="${escapeHtml(state.spots[f.key] || "")}"
              placeholder="${escapeHtml(f.placeholder)}" />
          </div>
        `
      )
      .join("");
  }

  function evaluateConnector(conn, projection, profile) {
    const rows = (state.connections[conn.route] || []).filter((r) => Number.isFinite(r.etaMs));
    const windowOn = inConnWindow(conn);
    const weekday = isWeekday();

    if (profile.weekdayOnly && !weekday) {
      return { status: "off", label: "Weekend", detail: "Mon–Fri morning peak only", rows, catchable: null, tight: null };
    }

    if (!projection) {
      // No E11S selected / running: show raw next WHC arrival if available
      const first = rows[0] || null;
      if (first) {
        return {
          status: "live-only",
          label: `${first.mins} min`,
          detail: `Next at WHC ${clockOf(first.etaMs)} (${first.kind}) · select a bus above to match transfer`,
          rows,
          catchable: first,
          tight: null,
        };
      }
      return {
        status: "off",
        label: windowOn ? "No vehicle" : "Off window",
        detail: windowOn ? "Inside peak window, no vehicle reporting at WHC yet" : `Peak headway ~${conn.headway}`,
        rows,
        catchable: null,
        tight: null,
      };
    }

    const whcArrivalMs = projection.whcArrivalMs;
    const readyAtMs = whcArrivalMs + state.xferMins * 60000;

    // Find first bus at or after readyAtMs, plus any tight bus between whcArrivalMs and readyAtMs
    const catchable = rows.find((r) => r.etaMs >= readyAtMs) || null;
    const tight = rows.find((r) => r.etaMs >= whcArrivalMs && r.etaMs < readyAtMs) || null;

    if (catchable) {
      const waitFromAlight = Math.max(0, minsBetween(catchable.etaMs, whcArrivalMs));
      const slackAfterWalk = Math.max(0, minsBetween(catchable.etaMs, readyAtMs));
      return {
        status: "catchable",
        label: `Wait ${waitFromAlight} min`,
        waitFromAlight,
        slackAfterWalk,
        detail: `${clockOf(catchable.etaMs)} · +${slackAfterWalk} min after ${state.xferMins}m walk${tight ? ` (tight ${clockOf(tight.etaMs)} if fast)` : ""}`,
        rows,
        catchable,
        tight,
      };
    }

    if (tight) {
      const gap = Math.max(0, Math.floor((tight.etaMs - whcArrivalMs) / 60000));
      return {
        status: "tight",
        label: `Tight (${gap}m)`,
        waitFromAlight: gap,
        detail: `${clockOf(tight.etaMs)} arrives ~${gap} min after ${profile.route} — under your ${state.xferMins}m walk buffer`,
        rows,
        catchable: null,
        tight,
      };
    }

    if (rows.length > 0) {
      const last = rows[rows.length - 1];
      return {
        status: "horizon",
        label: "Later bus",
        detail: `Live feed only reaches ${clockOf(last.etaMs)} (before your ${clockOf(whcArrivalMs)} arrival) · typical headway ~${conn.headway}`,
        rows,
        catchable: null,
        tight: null,
      };
    }

    return {
      status: "off",
      label: windowOn ? "No vehicle" : "Off window",
      detail: windowOn ? "Inside peak window, no vehicle reporting at WHC yet" : `Peak headway ~${conn.headway}`,
      rows,
      catchable: null,
      tight: null,
    };
  }

  function renderWhcSection() {
    const profile = activeProfile();
    els.whcHeading.textContent = profile.whcHeading;
    const bus = selectedBus();
    const projection = estimateWhcArrival(bus, profile);

    // 1. Journey Projection Strip
    if (!bus || !projection) {
      const offMsg =
        profile.weekdayOnly && !isWeekday()
          ? "Weekend: E11S and all 5 peak WHC connectors are off today."
          : `No ${profile.route} selected yet. Showing current WHC status below.`;
      els.journeyStrip.innerHTML = `<span style="color:var(--muted);font-size:13px">${escapeHtml(offMsg)}</span>`;
      els.bestCatch.hidden = true;
    } else {
      const readyAtMs = projection.whcArrivalMs + state.xferMins * 60000;
      const whcEtaMins = minsFromNow(projection.whcArrivalMs, state.nowMs);

      if (state.stage === "onboard") {
        els.journeyStrip.innerHTML = `
          <div class="journey-nodes">
            <div class="j-node">
              <span class="j-label">On ${escapeHtml(profile.route)}</span>
              <span class="j-val">In ${whcEtaMins} min</span>
            </div>
            <div class="j-arrow">──▶<small>alighting</small></div>
            <div class="j-node">
              <span class="j-label">WHC BBI</span>
              <span class="j-val">${clockOf(projection.whcArrivalMs)}</span>
            </div>
            <div class="j-arrow">──▶<small>+${state.xferMins}m walk</small></div>
            <div class="j-node target">
              <span class="j-label">Ready to board</span>
              <span class="j-val">${clockOf(readyAtMs)}</span>
            </div>
          </div>
          <span class="tier-chip ${projection.tier}">${escapeHtml(projection.sourceLabel)}</span>
        `;
      } else {
        els.journeyStrip.innerHTML = `
          <div class="journey-nodes">
            <div class="j-node">
              <span class="j-label">${escapeHtml(profile.homeName)}</span>
              <span class="j-val">${clockOf(bus.etaMs)}</span>
            </div>
            <div class="j-arrow">──▶<small>~${projection.travelMins}m ride</small></div>
            <div class="j-node">
              <span class="j-label">WHC BBI</span>
              <span class="j-val">${clockOf(projection.whcArrivalMs)}</span>
            </div>
            <div class="j-arrow">──▶<small>+${state.xferMins}m walk</small></div>
            <div class="j-node target">
              <span class="j-label">Ready to board</span>
              <span class="j-val">${clockOf(readyAtMs)}</span>
            </div>
          </div>
          <span class="tier-chip ${projection.tier}">${escapeHtml(projection.sourceLabel)}</span>
        `;
      }
    }

    // 2. Evaluate every connector
    const evaluated = profile.connectors.map((conn) => ({
      conn,
      result: evaluateConnector(conn, projection, profile),
    }));

    // 3. Best Catch Recommendation Callout
    const catchables = evaluated
      .filter((item) => item.result.status === "catchable" && item.result.catchable)
      .sort((a, b) => a.result.catchable.etaMs - b.result.catchable.etaMs);

    if (projection && catchables.length > 0) {
      const best = catchables[0];
      const runnerUp = catchables[1] || null;
      const spot = getSpotLabel(best.conn.route, best.conn.group);
      const nextTime = clockOf(best.result.catchable.etaMs);
      const kindWord = best.result.catchable.kind === "live" ? "Live GPS" : "Scheduled";
      const runnerText = runnerUp
        ? ` · Next alt: ${runnerUp.conn.route} at ${clockOf(runnerUp.result.catchable.etaMs)} (+${runnerUp.result.waitFromAlight}m)`
        : "";

      els.bestCatch.hidden = false;
      els.bestCatch.innerHTML = `
        <div class="best-catch-main">
          <div class="best-route">${escapeHtml(best.conn.route)}</div>
          <div class="best-copy">
            <strong>Best catch at ${nextTime} · wait ~${best.result.waitFromAlight} min (${kindWord})</strong>
            <span>${escapeHtml(best.conn.dest)}${escapeHtml(runnerText)}</span>
          </div>
        </div>
        <div class="best-spot">Spot: ${escapeHtml(spot)}</div>
      `;
    } else {
      els.bestCatch.hidden = true;
    }

    // 4. Render Grouped by Operator / Boarding Area
    const whcArrivalMs = projection?.whcArrivalMs ?? null;
    const readyAtMs = whcArrivalMs !== null ? whcArrivalMs + state.xferMins * 60000 : null;

    els.connGroups.innerHTML = profile.groups
      .map((group) => {
        const items = evaluated
          .filter((e) => e.conn.group === group.id)
          .sort((a, b) => {
            const rank = { catchable: 0, tight: 1, "live-only": 2, horizon: 3, off: 4 };
            const rDiff = (rank[a.result.status] ?? 9) - (rank[b.result.status] ?? 9);
            if (rDiff !== 0) return rDiff;
            const ta = a.result.catchable?.etaMs ?? a.result.tight?.etaMs ?? Infinity;
            const tb = b.result.catchable?.etaMs ?? b.result.tight?.etaMs ?? Infinity;
            return ta - tb;
          });

        const groupSpot = (state.spots[`group_${group.id}`] || DEFAULT_SPOTS[`group_${group.id}`] || "").trim();

        const rowsHtml = items
          .map(({ conn, result }) => {
            const routeOverride = (state.spots[`route_${conn.route}`] || "").trim();
            const rowClass =
              result.status === "catchable"
                ? "catchable"
                : result.status === "tight"
                ? "tight"
                : result.status === "off"
                ? "off"
                : "";

            // Render upcoming departure time chips for this route
            const chipsHtml = result.rows.length
              ? `<div class="conn-chips">${result.rows
                  .map((r) => {
                    let cls = "eta-chip";
                    if (result.catchable && r.etaMs === result.catchable.etaMs) cls += " primary";
                    else if (result.tight && r.etaMs === result.tight.etaMs) cls += " tight";
                    else if (whcArrivalMs !== null && r.etaMs < whcArrivalMs) cls += " past";
                    const tag = r.kind === "scheduled" ? " sched" : "";
                    return `<span class="${cls}">${clockOf(r.etaMs)}${tag}</span>`;
                  })
                  .join("")}</div>`
              : "";

            const primaryBus = result.catchable || result.tight;
            const badgeKind = primaryBus ? primaryBus.kind : "uncertain";
            const badgeText = primaryBus ? (primaryBus.kind === "live" ? "Live" : "Scheduled") : "—";
            const waitClass =
              result.status === "catchable" ? "" : result.status === "tight" ? " tight" : " muted";

            return `
              <div class="conn-row ${rowClass}">
                <div class="conn-route-col">
                  <span class="conn-route">${escapeHtml(conn.route)}</span>
                  ${routeOverride ? `<span class="conn-sub-spot">${escapeHtml(routeOverride)}</span>` : ""}
                </div>
                <div class="conn-mid">
                  <div class="conn-dest">${escapeHtml(conn.dest)}</div>
                  <div class="conn-detail">${escapeHtml(result.detail)}</div>
                  ${chipsHtml}
                </div>
                <div class="conn-right">
                  <span class="wait-big${waitClass}">${escapeHtml(result.label)}</span>
                  ${
                    primaryBus
                      ? `<span class="status-pill ${badgeKind}"><span class="dot ${
                          badgeKind === "live" ? "live" : "scheduled"
                        }"></span>${badgeText}</span>`
                      : ""
                  }
                </div>
              </div>
            `;
          })
          .join("");

        return `
          <div class="conn-group">
            <div class="conn-group-head">
              <span class="op-tag"><span class="op-dot ${group.co}"></span>${escapeHtml(group.title)}</span>
              <span class="spot-pill">Spot: ${escapeHtml(groupSpot)}</span>
            </div>
            <div class="conn-list">${rowsHtml}</div>
          </div>
        `;
      })
      .join("");
  }

  function renderNearbyTabs() {
    els.nearbyTabs.innerHTML = "";
    NEARBY_STOPS.forEach((stop) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tab" + (stop.id === state.nearbyId ? " active" : "");
      btn.innerHTML = `<b>${escapeHtml(stop.name.split(",")[0])}</b><span>${escapeHtml(stop.walk)} · ${escapeHtml(stop.highlight.join(" "))}</span>`;
      btn.addEventListener("click", () => {
        state.nearbyId = stop.id;
        localStorage.setItem("e11s-nearby", stop.id);
        renderNearbyTabs();
        renderNearbyRows();
        loadNearbyStop(stop.id);
      });
      els.nearbyTabs.appendChild(btn);
    });
  }

  function renderNearbyRows() {
    const stop = NEARBY_STOPS.find((s) => s.id === state.nearbyId);
    let rows = [...(state.nearbyCache[state.nearbyId] || [])];
    if (state.nearbyId === "003454" && state.e32aRows.length) {
      rows = [...rows, ...state.e32aRows].sort((a, b) => a.etaMs - b.etaMs).slice(0, 8);
    }

    if (!rows.length) {
      els.nearbyRows.innerHTML = `<li class="row"><div class="mins">—</div><div>${escapeHtml(
        stop ? `No predictions at ${stop.name} right now.` : "No predictions."
      )}</div><div></div></li>`;
      return;
    }

    els.nearbyRows.innerHTML = rows
      .map((row) => {
        const mins = row.mins <= 1 ? "Now" : `${row.mins}m`;
        const dot = row.kind === "live" ? "live" : "scheduled";
        return `
          <li class="row">
            <div class="mins">${mins}</div>
            <div>
              <div><strong>${escapeHtml(row.route)}</strong> · ${escapeHtml(row.dest || "—")}</div>
              <div class="meta">${clockOf(row.etaMs)}${row.remark ? " · " + escapeHtml(row.remark) : ""}</div>
            </div>
            <span class="status-pill ${row.kind}"><span class="dot ${dot}"></span>${escapeHtml(row.kind)}</span>
          </li>
        `;
      })
      .join("");
  }

  function renderAll() {
    renderHeaderAndBanner();
    renderBusSelector();
    renderSpotEditor();
    renderWhcSection();
  }

  async function refresh() {
    els.refreshBtn.classList.add("spinning");
    try {
      await loadPrimaryData();
      if (els.nearbyDetails.open) {
        await refreshNearby();
      }
    } catch (err) {
      state.lastError = err.message || "Network error";
    } finally {
      els.refreshBtn.classList.remove("spinning");
      renderAll();
    }
  }

  function setMode(mode) {
    if (!PROFILES[mode]) return;
    state.mode = mode;
    state.selectedHomeIdx = 0;
    state.selectedOnboardIdx = 0;
    state.connections = {};
    state.corridor = null;
    localStorage.setItem("e11s-mode", mode);
    renderAll();
    refresh();
  }

  function setStage(stage) {
    state.stage = stage;
    localStorage.setItem("e11s-stage", stage);
    renderAll();
  }

  function maybeNotify(first) {
    if (!state.notify || !first || first.mins > 3) return;
    if (state.notifiedFor === first.etaMs) return;
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    state.notifiedFor = first.etaMs;
    try {
      new Notification("Century Link Board", {
        body: `E11S at Ying Hei Road in ${first.mins} min (${first.kind})`,
      });
    } catch {
      // ignore notification errors
    }
  }

  function tickClock() {
    if (state.mode === "demo") {
      els.clock.textContent = "07:35:00 HKT (Demo)";
      return;
    }
    els.clock.textContent =
      new Date().toLocaleTimeString("en-GB", { hour12: false, timeZone: "Asia/Hong_Kong" }) + " HKT";
  }

  // Wire controls
  els.baselineMins.value = String(state.baselineMins);
  els.xferMins.value = String(state.xferMins);
  els.notifyBtn.textContent = state.notify ? "Alerts on (3 min)" : "Alert at 3 min";

  els.modeSelect.addEventListener("change", () => setMode(els.modeSelect.value));
  els.refreshBtn.addEventListener("click", refresh);
  els.stageHomeBtn.addEventListener("click", () => setStage("home"));
  els.stageOnboardBtn.addEventListener("click", () => setStage("onboard"));

  els.baselineMins.addEventListener("change", () => {
    state.baselineMins = Number(els.baselineMins.value);
    localStorage.setItem("e11s-baseline", String(state.baselineMins));
    renderBusSelector();
    renderWhcSection();
  });

  els.xferMins.addEventListener("change", () => {
    state.xferMins = Number(els.xferMins.value);
    localStorage.setItem("e11s-xfer", String(state.xferMins));
    renderWhcSection();
  });

  els.editSpotsBtn.addEventListener("click", () => {
    state.spotsOpen = !state.spotsOpen;
    els.editSpotsBtn.textContent = state.spotsOpen ? "Close" : "Edit spots";
    renderSpotEditor();
  });

  els.saveSpotsBtn.addEventListener("click", () => {
    els.spotFields.querySelectorAll("input[data-spot-key]").forEach((input) => {
      state.spots[input.dataset.spotKey] = input.value.trim();
    });
    localStorage.setItem("e11s-spots-v2", JSON.stringify(state.spots));
    state.spotsOpen = false;
    els.editSpotsBtn.textContent = "Edit spots";
    renderSpotEditor();
    renderWhcSection();
  });

  els.resetSpotsBtn.addEventListener("click", () => {
    state.spots = { ...DEFAULT_SPOTS };
    localStorage.removeItem("e11s-spots-v2");
    renderSpotEditor();
    renderWhcSection();
  });

  els.notifyBtn.addEventListener("click", async () => {
    if (!("Notification" in window)) return;
    if (Notification.permission !== "granted") {
      const perm = await Notification.requestPermission();
      if (perm !== "granted") return;
    }
    state.notify = !state.notify;
    localStorage.setItem("e11s-notify", state.notify ? "1" : "0");
    els.notifyBtn.textContent = state.notify ? "Alerts on (3 min)" : "Alert at 3 min";
  });

  els.nearbyDetails.addEventListener("toggle", () => {
    if (els.nearbyDetails.open && !state.nearbyLoaded) {
      refreshNearby();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      clearInterval(state.timer);
      state.timer = null;
    } else if (!state.timer) {
      refresh();
      state.timer = setInterval(refresh, POLL_MS);
    }
  });

  renderNearbyTabs();
  renderAll();
  tickClock();
  setInterval(tickClock, 1000);
  refresh();
  state.timer = setInterval(refresh, POLL_MS);
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(() => {});
})();
