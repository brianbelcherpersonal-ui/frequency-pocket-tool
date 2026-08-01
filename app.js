(() => {
  const SESSION_KEY = "ws_user_session";
  const ALLOWED_MODES = new Set(["frequency", "range", "location", "model"]);

  function readSession() {
    try {
      return JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null");
    } catch (_) {
      return null;
    }
  }

  const session = readSession();
  if (!session || !session.firstName || !session.lastName || !session.email) {
    window.location.replace("index.html");
    return;
  }

  const models = Array.isArray(window.WIRELESS_MODELS) ? window.WIRELESS_MODELS : [];
  const licenseData = window.LICENSE_DATA || { national: [], byState: {}, cities: [] };
  const usStates = Array.isArray(window.US_STATES) ? window.US_STATES : [];

  const els = {
    form: document.getElementById("search-form"),
    freqInput: document.getElementById("freq-input"),
    rangeLowInput: document.getElementById("range-low-input"),
    rangeHighInput: document.getElementById("range-high-input"),
    rangeFitSelect: document.getElementById("range-fit-select"),
    modelInput: document.getElementById("model-input"),
    manufacturerSelect: document.getElementById("manufacturer-select"),
    modelSelect: document.getElementById("model-select"),
    bandSelect: document.getElementById("band-select"),
    typeFilter: document.getElementById("type-filter"),
    typeFilterRange: document.getElementById("type-filter-range"),
    stateSelect: document.getElementById("state-select"),
    cityInput: document.getElementById("city-input"),
    zipInput: document.getElementById("zip-input"),
    radiusSelect: document.getElementById("radius-select"),
    citySuggestions: document.getElementById("city-suggestions"),
    licenseServiceFilter: document.getElementById("license-service-filter"),
    clearBtn: document.getElementById("clear-btn"),
    clearLocationBtn: document.getElementById("clear-location-btn"),
    activeLocationBar: document.getElementById("active-location-bar"),
    activeLocationLabel: document.getElementById("active-location-label"),
    licenseConflictBanner: document.getElementById("license-conflict-banner"),
    results: document.getElementById("results"),
    resultsTitle: document.getElementById("results-title"),
    resultsSubtitle: document.getElementById("results-subtitle"),
    manufacturerSummary: document.getElementById("manufacturer-summary"),
    modelDetail: document.getElementById("model-detail"),
    catalogCount: document.getElementById("catalog-count"),
    userChip: document.getElementById("user-chip"),
    spectrum: document.getElementById("spectrum"),
    spectrumToolbar: document.getElementById("spectrum-toolbar"),
    spectrumStage: document.getElementById("spectrum-stage"),
    spectrumTrack: document.getElementById("spectrum-track"),
    spectrumBands: document.getElementById("spectrum-bands"),
    spectrumZone: document.getElementById("spectrum-zone"),
    spectrumMarker: document.getElementById("spectrum-marker"),
    markerLabel: document.getElementById("marker-label"),
    spectrumRangeLabel: document.getElementById("spectrum-range-label"),
    spectrumZoomMeta: document.getElementById("spectrum-zoom-meta"),
    tvChannelRuler: document.getElementById("tv-channel-ruler"),
    militaryBandRuler: document.getElementById("military-band-ruler"),
    spectrumZoomIn: document.getElementById("spectrum-zoom-in"),
    spectrumZoomOut: document.getElementById("spectrum-zoom-out"),
    spectrumZoomReset: document.getElementById("spectrum-zoom-reset"),
    spectrumZoomHint: document.getElementById("spectrum-zoom-hint"),
    spectrumPopoutBtn: document.getElementById("spectrum-popout-btn"),
    spectrumMount: document.getElementById("spectrum-mount"),
    spectrumDockPlaceholder: document.getElementById("spectrum-dock-placeholder"),
    spectrumDockBtn: document.getElementById("spectrum-dock-btn"),
    spectrumWindow: document.getElementById("spectrum-window"),
    spectrumWindowBody: document.getElementById("spectrum-window-body"),
    spectrumWindowChrome: document.getElementById("spectrum-window-chrome"),
    spectrumWindowClose: document.getElementById("spectrum-window-close"),
    spectrumAxisTicks: document.getElementById("spectrum-axis-ticks"),
    spectrumGrid: document.getElementById("spectrum-grid"),
    spectrumMarquee: document.getElementById("spectrum-marquee"),
    spectrumCursorReadout: document.getElementById("spectrum-cursor-readout"),
    axisMin: document.getElementById("axis-min"),
    axisMid: document.getElementById("axis-mid"),
    axisMax: document.getElementById("axis-max"),
    showScansCheckbox: document.getElementById("show-scans-checkbox"),
    scanSelect: document.getElementById("scan-select"),
    showNationalAllocCheckbox: document.getElementById("show-national-alloc-checkbox"),
    nationalAllocLayer: document.getElementById("national-alloc-layer"),
    nationalAllocLegend: document.getElementById("national-alloc-legend"),
    showLicensedTransmitCheckbox: document.getElementById("show-licensed-transmit-checkbox"),
    licensedTransmitLayer: document.getElementById("licensed-transmit-layer"),
    licensedTransmitLegend: document.getElementById("licensed-transmit-legend"),
    scanWaveform: document.getElementById("scan-waveform"),
    scanCaption: document.getElementById("scan-caption"),
    freqFields: document.querySelector(".frequency-fields"),
    rangeFields: document.querySelector(".range-fields"),
    locationFields: document.querySelector(".location-fields"),
    modelFields: document.querySelector(".model-fields"),
    modeButtons: [...document.querySelectorAll(".mode-btn")],
    hint: document.getElementById("freq-hint"),
    unitCallout: document.getElementById("unit-range-callout"),
    unitRangeValue: document.getElementById("unit-range-value"),
    unitRangeMeta: document.getElementById("unit-range-meta"),
  };

  if (els.userChip) {
    els.userChip.hidden = false;
    els.userChip.textContent = `${session.firstName} ${session.lastName} · ${session.email}`;
  }

  const params = new URLSearchParams(window.location.search);
  const startMode = ALLOWED_MODES.has(params.get("mode"))
    ? params.get("mode")
    : ALLOWED_MODES.has(session.intent)
      ? session.intent
      : "frequency";

  let mode = startMode;
  /** @type {null | { city: string, state: string, label: string, matchedCity: object | null, licenses: object[] }} */
  let activeLocation = null;

  const RADIUS_OPTIONS = [25, 50, 75, 100, 150, 200];
  const zipCentroids = window.ZIP_CENTROIDS || {};

  function selectedRadiusMiles() {
    const raw = els.radiusSelect ? Number(els.radiusSelect.value) : 25;
    return RADIUS_OPTIONS.includes(raw) ? raw : 25;
  }
  const localScans = Array.isArray(window.LOCAL_SCANS) ? window.LOCAL_SCANS : [];
  const nationalAllocations = Array.isArray(window.NATIONAL_ALLOCATIONS) ? window.NATIONAL_ALLOCATIONS : [];
  const licensedTransmitBands = Array.isArray(window.LICENSED_TRANSMIT_BANDS)
    ? window.LICENSED_TRANSMIT_BANDS
    : [];
  let lastSpectrumArgs = null;
  let spectrumBase = { min: 470, max: 700 };
  /** @type {null | { min: number, max: number }} */
  let spectrumZoom = null;
  const MIN_ZOOM_SPAN_MHZ = 1;
  let spectrumPan = null;
  /** @type {null | { pointerId: number, startX: number, startMhz: number }} */
  let spectrumMarquee = null;
  let spectrumPoppedOut = false;
  let spectrumWindowDrag = null;
  /** Service / equipment type names the user has toggled off in results + spectrum */
  const hiddenServiceTypes = new Set();
  let lastToggleKeys = [];
  let selectedModelId = null;
  let lastCardMatches = [];
  let lastCardOptions = {};

  els.catalogCount.textContent = String(models.length);

  function uniqueSorted(values) {
    return [...new Set(values)].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  }

  function fillSelect(select, values, placeholder, selected = "") {
    const options = [`<option value="">${escapeHtml(placeholder)}</option>`].concat(
      values.map(
        (v) =>
          `<option value="${escapeHtml(v)}"${v === selected ? " selected" : ""}>${escapeHtml(v)}</option>`
      )
    );
    select.innerHTML = options.join("");
  }

  function populateStates() {
    const previous = els.stateSelect.value;
    els.stateSelect.innerHTML =
      `<option value="">Select state</option>` +
      usStates
        .map(
          (s) =>
            `<option value="${escapeHtml(s.code)}"${s.code === previous ? " selected" : ""}>${escapeHtml(s.code)} — ${escapeHtml(s.name)}</option>`
        )
        .join("");
  }

  function refreshCitySuggestions() {
    const state = els.stateSelect.value;
    const cities = (licenseData.cities || [])
      .filter((c) => !state || c.state === state)
      .map((c) => c.city);
    els.citySuggestions.innerHTML = uniqueSorted(cities)
      .map((city) => `<option value="${escapeHtml(city)}"></option>`)
      .join("");
  }

  function populateManufacturers() {
    fillSelect(
      els.manufacturerSelect,
      uniqueSorted(models.map((m) => m.manufacturer)),
      "All manufacturers",
      els.manufacturerSelect.value
    );
  }

  function refreshModelOptions() {
    const manufacturer = els.manufacturerSelect.value;
    const previous = els.modelSelect.value;

    if (!manufacturer) {
      els.modelSelect.disabled = true;
      fillSelect(els.modelSelect, [], "Select manufacturer first");
      refreshBandOptions();
      return;
    }

    const families = uniqueSorted(
      models.filter((m) => m.manufacturer === manufacturer).map((m) => m.family)
    );
    els.modelSelect.disabled = false;
    const keep = families.includes(previous) ? previous : "";
    fillSelect(els.modelSelect, families, "All models", keep);
    refreshBandOptions();
  }

  function refreshBandOptions() {
    const manufacturer = els.manufacturerSelect.value;
    const family = els.modelSelect.value;
    const previous = els.bandSelect.value;

    if (!manufacturer || !family) {
      els.bandSelect.disabled = true;
      fillSelect(
        els.bandSelect,
        [],
        manufacturer ? "Select model first" : "Select manufacturer first"
      );
      return;
    }

    const bands = uniqueSorted(
      models
        .filter((m) => m.manufacturer === manufacturer && m.family === family)
        .map((m) => m.band)
    );
    els.bandSelect.disabled = false;
    const keep = bands.includes(previous) ? previous : "";
    fillSelect(els.bandSelect, bands, "All bands", keep);
  }

  function parseFrequency(raw) {
    if (raw == null) return null;
    const cleaned = String(raw).trim().replace(/,/g, "").replace(/\s*mhz$/i, "");
    if (!cleaned) return null;
    const value = Number(cleaned);
    if (!Number.isFinite(value) || value <= 0) return null;
    return value;
  }

  function formatMHz(value) {
    if (value >= 1000) return value.toFixed(1);
    return value
      .toFixed(3)
      .replace(/\.?0+$/, (m) => (m.includes(".") ? m.replace(/0+$/, "").replace(/\.$/, "") : m));
  }

  function formatRange(min, max) {
    if (Math.abs(min - max) < 0.0005) return `${formatMHz(min)} MHz`;
    return `${formatMHz(min)} – ${formatMHz(max)} MHz`;
  }

  /** Distinct swatches for equipment types and license services shown in calculations */
  const SERVICE_COLORS = {
    "Wireless Mic": { hex: "#f59e0b", rgba: "rgba(245, 158, 11, 0.55)" },
    IEM: { hex: "#2dd4bf", rgba: "rgba(45, 212, 191, 0.55)" },
    IFB: { hex: "#fb7185", rgba: "rgba(251, 113, 133, 0.55)" },
    Instrument: { hex: "#a3e635", rgba: "rgba(163, 230, 53, 0.55)" },
    "Two-Way Radio": { hex: "#3b82f6", rgba: "rgba(59, 130, 246, 0.55)" },
    "Broadcast TV": { hex: "#f43f5e", rgba: "rgba(244, 63, 94, 0.55)" },
    "Public Safety": { hex: "#38bdf8", rgba: "rgba(56, 189, 248, 0.55)" },
    "Land Mobile": { hex: "#14b8a6", rgba: "rgba(20, 184, 166, 0.55)" },
    Aviation: { hex: "#67e8f9", rgba: "rgba(103, 232, 249, 0.5)" },
    Marine: { hex: "#0ea5e9", rgba: "rgba(14, 165, 233, 0.55)" },
    Weather: { hex: "#4ade80", rgba: "rgba(74, 222, 128, 0.5)" },
    RNSS: { hex: "#94a3b8", rgba: "rgba(148, 163, 184, 0.55)" },
    "ISM caution": { hex: "#fbbf24", rgba: "rgba(251, 191, 36, 0.5)" },
    "UNII / DFS": { hex: "#fb923c", rgba: "rgba(251, 146, 60, 0.5)" },
    "BAS / Part 74": { hex: "#eab308", rgba: "rgba(234, 179, 8, 0.5)" },
    "Part 74 / Event": { hex: "#84cc16", rgba: "rgba(132, 204, 22, 0.5)" },
    GMRS: { hex: "#e879f9", rgba: "rgba(232, 121, 249, 0.45)" },
    FRS: { hex: "#c084fc", rgba: "rgba(192, 132, 252, 0.42)" },
    "FRS / GMRS": { hex: "#e879f9", rgba: "rgba(232, 121, 249, 0.45)" },
    MURS: { hex: "#d6d3d1", rgba: "rgba(214, 211, 209, 0.45)" },
    CB: { hex: "#a8a29e", rgba: "rgba(168, 162, 158, 0.5)" },
    Military: { hex: "#94a3b8", rgba: "rgba(148, 163, 184, 0.55)" },
    "Fire / Rescue": { hex: "#ef4444", rgba: "rgba(239, 68, 68, 0.55)" },
    Amateur: { hex: "#22c55e", rgba: "rgba(34, 197, 94, 0.5)" },
    Railroad: { hex: "#f97316", rgba: "rgba(249, 115, 22, 0.5)" },
  };

  function serviceColor(name) {
    return SERVICE_COLORS[name] || { hex: "#94a3b8", rgba: "rgba(148, 163, 184, 0.5)" };
  }

  function typeColor(type) {
    return serviceColor(type).rgba;
  }

  function isServiceTypeVisible(name) {
    return !hiddenServiceTypes.has(name);
  }

  function typePill(label) {
    const tone = serviceColor(label).hex;
    return `<span class="type-pill" data-type="${escapeHtml(label)}" style="--swatch:${tone};color:${tone};border-color:${tone};background:color-mix(in srgb, ${tone} 18%, transparent)"><span class="type-swatch" style="background:${tone}" aria-hidden="true"></span>${escapeHtml(label)}</span>`;
  }

  function serviceSummaryChip(name, count, { interactive = false } = {}) {
    const tone = serviceColor(name).hex;
    const hidden = !isServiceTypeVisible(name);
    const classes = `summary-chip service-chip${interactive ? " is-toggle" : ""}${hidden ? " is-toggled-off" : ""}`;
    if (!interactive) {
      return `<span class="${classes}" data-type="${escapeHtml(name)}" style="--swatch:${tone}"><span class="type-swatch" aria-hidden="true"></span><strong>${escapeHtml(name)}</strong><em>${count}</em></span>`;
    }
    const shown = !hidden;
    return `<button type="button" class="${classes}" data-toggle-service="${escapeHtml(name)}" data-type="${escapeHtml(name)}" style="--swatch:${tone}" aria-pressed="${shown ? "true" : "false"}" title="${shown ? "Hide" : "Show"} ${escapeHtml(name)}"><span class="type-swatch" aria-hidden="true"></span><strong>${escapeHtml(name)}</strong><em>${count}</em></button>`;
  }

  function serviceVisibilityControls(keys) {
    lastToggleKeys = [...keys];
    if (!keys.length) return "";
    const hiddenCount = keys.filter((k) => !isServiceTypeVisible(k)).length;
    return `
      <div class="service-visibility-bar">
        <span class="service-visibility-hint">Click a type to hide or show · ${keys.length - hiddenCount} of ${keys.length} visible</span>
        <div class="service-visibility-actions">
          <button type="button" class="btn-ghost btn-tiny" data-service-visibility="all">Show all</button>
          <button type="button" class="btn-ghost btn-tiny" data-service-visibility="none">Hide all</button>
        </div>
      </div>
    `;
  }

  function applyServiceVisibilityChange() {
    runSearch();
  }

  function toggleServiceVisibility(name) {
    if (!name) return;
    if (hiddenServiceTypes.has(name)) hiddenServiceTypes.delete(name);
    else hiddenServiceTypes.add(name);
    applyServiceVisibilityChange();
  }

  function setAllServiceVisibility(visible) {
    if (visible) {
      hiddenServiceTypes.clear();
    } else {
      lastToggleKeys.forEach((k) => hiddenServiceTypes.add(k));
    }
    applyServiceVisibilityChange();
  }

  function coversFrequency(model, mhz) {
    return mhz >= model.minMHz && mhz <= model.maxMHz;
  }

  function overlapMHz(model, low, high) {
    const start = Math.max(model.minMHz, low);
    const end = Math.min(model.maxMHz, high);
    return Math.max(0, end - start);
  }

  function rangeFit(model, low, high) {
    const overlaps = model.maxMHz >= low && model.minMHz <= high;
    const covers = model.minMHz <= low && model.maxMHz >= high;
    const inside = model.minMHz >= low && model.maxMHz <= high;
    return { overlaps, covers, inside, overlap: overlapMHz(model, low, high) };
  }

  function matchesRangeRule(model, low, high, rule) {
    const fit = rangeFit(model, low, high);
    if (rule === "covers") return fit.covers;
    if (rule === "inside") return fit.inside;
    return fit.overlaps;
  }

  function matchesQuery(model, query) {
    if (!query) return true;
    const hay = `${model.manufacturer} ${model.family} ${model.band} ${model.type} ${model.notes}`.toLowerCase();
    return query
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)
      .every((token) => hay.includes(token));
  }

  function filterByType(list, typeValue) {
    if (!typeValue || typeValue === "all") return list;
    return list.filter((m) => m.type === typeValue);
  }

  function sortByRelevance(list, mhz) {
    return [...list].sort((a, b) => {
      if (mhz != null) {
        const aCenter = (a.minMHz + a.maxMHz) / 2;
        const bCenter = (b.minMHz + b.maxMHz) / 2;
        const aSpan = a.maxMHz - a.minMHz;
        const bSpan = b.maxMHz - b.minMHz;
        const aDist = Math.abs(aCenter - mhz);
        const bDist = Math.abs(bCenter - mhz);
        if (aDist !== bDist) return aDist - bDist;
        if (aSpan !== bSpan) return aSpan - bSpan;
      }
      return (
        a.manufacturer.localeCompare(b.manufacturer) ||
        a.family.localeCompare(b.family) ||
        a.band.localeCompare(b.band, undefined, { numeric: true })
      );
    });
  }

  function sortByRangeFit(list, low, high) {
    const windowSpan = Math.max(high - low, 0.0001);
    return [...list].sort((a, b) => {
      const fa = rangeFit(a, low, high);
      const fb = rangeFit(b, low, high);
      if (fa.covers !== fb.covers) return fa.covers ? -1 : 1;
      if (fb.overlap !== fa.overlap) return fb.overlap - fa.overlap;
      const aCoverage = fa.overlap / windowSpan;
      const bCoverage = fb.overlap / windowSpan;
      if (bCoverage !== aCoverage) return bCoverage - aCoverage;
      return (
        a.manufacturer.localeCompare(b.manufacturer) ||
        a.family.localeCompare(b.family) ||
        a.band.localeCompare(b.band, undefined, { numeric: true })
      );
    });
  }

  function normalizeCity(value) {
    return String(value || "")
      .trim()
      .toLowerCase()
      .replace(/\./g, "")
      .replace(/\s+/g, " ");
  }

  function findCityRecord(cityName, stateCode) {
    const needle = normalizeCity(cityName);
    if (!needle || !stateCode) return null;
    return (
      (licenseData.cities || []).find((c) => {
        if (c.state !== stateCode) return false;
        const names = [c.city, ...(c.aliases || [])].map(normalizeCity);
        return names.includes(needle) || names.some((n) => n.includes(needle) || needle.includes(n));
      }) || null
    );
  }

  function collectLicensesForLocation(cityName, stateCode) {
    const matchedCity = findCityRecord(cityName, stateCode);
    const licenses = [];
    const seen = new Set();

    function pushAll(list, scope, extra = {}) {
      (list || []).forEach((lic) => {
        if (seen.has(lic.id)) return;
        seen.add(lic.id);
        licenses.push({ ...lic, scope, ...extra });
      });
    }

    if (matchedCity) {
      pushAll(matchedCity.licenses, "city", {
        nearCity: matchedCity.city,
        nearState: matchedCity.state,
        milesAway: 0,
      });
    }
    pushAll((licenseData.byState || {})[stateCode] || [], "state");
    pushAll(licenseData.national || [], "national");

    return { matchedCity, licenses, nearbyCities: matchedCity ? [matchedCity] : [] };
  }

  function haversineMiles(lat1, lon1, lat2, lon2) {
    const R = 3958.7613;
    const toRad = (d) => (d * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(a)));
  }

  function normalizeZip(raw) {
    const digits = String(raw || "").replace(/\D/g, "");
    if (digits.length >= 5) return digits.slice(0, 5);
    return "";
  }

  function collectLicensesWithinRadius(lat, lon, radiusMiles) {
    const licenses = [];
    const seen = new Set();
    const nearbyCities = [];
    const states = new Set();

    (licenseData.cities || []).forEach((city) => {
      if (!Number.isFinite(city.lat) || !Number.isFinite(city.lon)) return;
      const miles = haversineMiles(lat, lon, city.lat, city.lon);
      if (miles > radiusMiles) return;
      nearbyCities.push({ ...city, milesAway: miles });
      states.add(city.state);
      (city.licenses || []).forEach((lic) => {
        const key = `${lic.id}@${city.city}`;
        if (seen.has(key)) return;
        seen.add(key);
        licenses.push({
          ...lic,
          id: key,
          scope: "radius",
          nearCity: city.city,
          nearState: city.state,
          milesAway: miles,
        });
      });
    });

    nearbyCities.sort((a, b) => a.milesAway - b.milesAway);

    states.forEach((stateCode) => {
      ((licenseData.byState || {})[stateCode] || []).forEach((lic) => {
        if (seen.has(lic.id)) return;
        seen.add(lic.id);
        licenses.push({ ...lic, scope: "state", nearState: stateCode });
      });
    });

    (licenseData.national || []).forEach((lic) => {
      if (seen.has(lic.id)) return;
      seen.add(lic.id);
      licenses.push({ ...lic, scope: "national" });
    });

    return { licenses, nearbyCities };
  }

  async function resolveZipLocation(zip) {
    const local = zipCentroids[zip];
    if (local) {
      return {
        zip,
        lat: local.lat,
        lon: local.lon,
        city: local.city,
        state: local.state,
        displayName: `${local.city}, ${local.state} ${zip}`,
        source: "local",
      };
    }

    try {
      const url = `https://nominatim.openstreetmap.org/search?postalcode=${encodeURIComponent(zip)}&country=US&format=json&addressdetails=1&limit=1`;
      const res = await fetch(url, { headers: { Accept: "application/json" } });
      if (!res.ok) return null;
      const data = await res.json();
      if (!data.length) return null;
      const hit = data[0];
      const addr = hit.address || {};
      const stateCode =
        (usStates.find((s) => s.name.toLowerCase() === String(addr.state || "").toLowerCase()) || {}).code ||
        String(addr.state || "").slice(0, 2).toUpperCase();
      return {
        zip,
        lat: Number(hit.lat),
        lon: Number(hit.lon),
        city: addr.city || addr.town || addr.village || addr.county || "ZIP area",
        state: stateCode,
        displayName: hit.display_name,
        source: "geocode",
      };
    } catch (_) {
      return null;
    }
  }

  function filterLicenses(licenses, serviceFilter) {
    if (!serviceFilter || serviceFilter === "all") return licenses;
    if (serviceFilter === "Caution") {
      return licenses.filter((l) => l.status === "Caution" || /caution|shared|ISM|UNII|DFS/i.test(l.service));
    }
    return licenses.filter((l) => l.service === serviceFilter);
  }

  function conflictsWithLicenses(minMHz, maxMHz, licenses) {
    return (licenses || []).filter((lic) => lic.maxMHz >= minMHz && lic.minMHz <= maxMHz);
  }

  function updateActiveLocationBar() {
    if (!activeLocation) {
      els.activeLocationBar.hidden = true;
      els.activeLocationLabel.textContent = "";
      return;
    }
    els.activeLocationBar.hidden = false;
    els.activeLocationLabel.textContent = activeLocation.label;
  }

  function setActiveLocation(label, details) {
    activeLocation = {
      city: details.city || "",
      state: details.state || "",
      zip: details.zip || "",
      label,
      matchedCity: details.matchedCity || null,
      licenses: details.licenses || [],
      nearbyCities: details.nearbyCities || [],
    };
    updateActiveLocationBar();
  }

  function clearActiveLocation() {
    activeLocation = null;
    updateActiveLocationBar();
    els.licenseConflictBanner.hidden = true;
    els.licenseConflictBanner.innerHTML = "";
  }

  function renderConflictBanner(conflicts, contextLabel) {
    if (!conflicts.length || !activeLocation) {
      els.licenseConflictBanner.hidden = true;
      els.licenseConflictBanner.innerHTML = "";
      return;
    }
    const avoidCount = conflicts.filter((c) => c.status === "Avoid").length;
    const byService = new Map();
    conflicts.forEach((c) => byService.set(c.service, (byService.get(c.service) || 0) + 1));
    const servicePills = [...byService.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => serviceSummaryChip(name, count))
      .join("");

    els.licenseConflictBanner.hidden = false;
    els.licenseConflictBanner.innerHTML = `
      <strong>${avoidCount || conflicts.length} location conflict${conflicts.length === 1 ? "" : "s"}</strong>
      <span>${escapeHtml(contextLabel)} overlaps licensed/protected frequencies for ${escapeHtml(activeLocation.label)}.</span>
      <div class="summary-chips conflict-service-chips">${servicePills}</div>
      <button type="button" class="btn-ghost btn-tiny" id="jump-location-btn">Review city / state list</button>
    `;
    const jump = document.getElementById("jump-location-btn");
    if (jump) jump.addEventListener("click", () => setMode("location"));
  }

  function ulsSearchUrl(city, state) {
    const q = encodeURIComponent(`${city} ${state}`);
    return `https://www.fcc.gov/wireless/systems-utilities/universal-licensing-system`;
  }

  function modeHint(next) {
    if (next === "frequency") return "Enter a center frequency to see which model bands cover it.";
    if (next === "range")
      return "Mark a low and high frequency to get manufacturer / model suggestions that work in that window.";
    if (next === "location")
      return `Enter a ZIP code to list avoid frequencies within ${selectedRadiusMiles()} miles, or search by city and state.`;
    return "Choose manufacturer, model, and band nomenclature to see that unit’s frequency range.";
  }

  function setMode(next) {
    mode = next;
    els.modeButtons.forEach((btn) => {
      const active = btn.dataset.mode === mode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    els.freqFields.classList.toggle("is-hidden", mode !== "frequency");
    els.rangeFields.classList.toggle("is-hidden", mode !== "range");
    els.locationFields.classList.toggle("is-hidden", mode !== "location");
    els.modelFields.classList.toggle("is-hidden", mode !== "model");
    els.hint.textContent = modeHint(mode);

    if (mode !== "model") {
      els.unitCallout.hidden = true;
      selectedModelId = null;
      hideModelDetail();
    }

    if (mode === "frequency") els.freqInput.focus();
    else if (mode === "range") {
      els.rangeLowInput.focus();
      runSearch();
    }     else if (mode === "location") {
      els.zipInput.focus();
      runSearch();
    } else {
      els.manufacturerSelect.focus();
      runSearch();
    }
  }

  function renderEmpty(title, detail) {
    els.manufacturerSummary.hidden = true;
    els.manufacturerSummary.innerHTML = "";
    if (els.results) els.results.hidden = false;
    els.results.innerHTML = `
      <div class="empty-state">
        <strong>${title}</strong>
        ${detail}
      </div>
    `;
  }

  function renderManufacturerSummary(matches) {
    if (!matches.length) {
      els.manufacturerSummary.hidden = true;
      els.manufacturerSummary.innerHTML = "";
      return;
    }

    const counts = new Map();
    const typeCounts = new Map();
    matches.forEach((m) => {
      counts.set(m.manufacturer, (counts.get(m.manufacturer) || 0) + 1);
      typeCounts.set(m.type, (typeCounts.get(m.type) || 0) + 1);
    });

    const ranked = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    const typeRanked = [...typeCounts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

    els.manufacturerSummary.hidden = false;
    els.manufacturerSummary.innerHTML = `
      <div class="summary-label">Suggested manufacturers</div>
      <div class="summary-chips">
        ${ranked
          .map(
            ([name, count]) =>
              `<span class="summary-chip"><strong>${escapeHtml(name)}</strong><em>${count}</em></span>`
          )
          .join("")}
      </div>
      <div class="summary-label summary-label-spaced">Types in this calculation</div>
      ${serviceVisibilityControls(typeRanked.map(([name]) => name))}
      <div class="summary-chips">
        ${typeRanked.map(([name, count]) => serviceSummaryChip(name, count, { interactive: true })).join("")}
      </div>
    `;
  }

  function fitBadge(model, low, high) {
    if (low == null || high == null) return "";
    const fit = rangeFit(model, low, high);
    const windowSpan = Math.max(high - low, 0.0001);
    const pct = Math.round((fit.overlap / windowSpan) * 100);
    let label = `${pct}% of window`;
    let kind = "partial";
    if (fit.covers) {
      label = "Covers full window";
      kind = "covers";
    } else if (fit.inside) {
      label = "Fits inside window";
      kind = "inside";
    }
    return `<span class="fit-badge fit-${kind}">${label}</span>`;
  }

  function licenseConflictBadge(item) {
    if (!activeLocation) return "";
    const hits = conflictsWithLicenses(item.minMHz, item.maxMHz, activeLocation.licenses);
    if (!hits.length) return "";
    const avoid = hits.some((h) => h.status === "Avoid");
    return `<span class="fit-badge ${avoid ? "fit-avoid" : "fit-caution"}">${avoid ? "License conflict" : "License caution"}</span>`;
  }

  function renderCards(matches, options = {}) {
    lastCardMatches = matches;
    lastCardOptions = options;

    if (!matches.length) {
      selectedModelId = null;
      hideModelDetail();
      renderEmpty(
        options.emptyTitle || "No matches",
        options.emptyDetail || "Try another frequency or clear the filters."
      );
      return;
    }

    const typeCounts = new Map();
    matches.forEach((m) => typeCounts.set(m.type, (typeCounts.get(m.type) || 0) + 1));
    const typeRanked = [...typeCounts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

    if (options.showManufacturerSummary) {
      renderManufacturerSummary(matches);
    } else if (typeRanked.length) {
      els.manufacturerSummary.hidden = false;
      els.manufacturerSummary.innerHTML = `
        <div class="summary-label">Types in this calculation</div>
        ${serviceVisibilityControls(typeRanked.map(([name]) => name))}
        <div class="summary-chips">
          ${typeRanked.map(([name, count]) => serviceSummaryChip(name, count, { interactive: true })).join("")}
        </div>
      `;
    } else {
      els.manufacturerSummary.hidden = true;
      els.manufacturerSummary.innerHTML = "";
    }

    const visible = matches.filter((m) => isServiceTypeVisible(m.type));
    if (!visible.length) {
      hideModelDetail();
      els.results.innerHTML = `
        <div class="empty-state">
          <strong>All types are hidden</strong>
          Click a type chip above to show it again, or use Show all.
        </div>
      `;
      return;
    }

    if (selectedModelId && !visible.some((m) => m.id === selectedModelId)) {
      selectedModelId = null;
      hideModelDetail();
    }

    const selectedId = selectedModelId || options.selectedId || null;
    const low = options.rangeLow;
    const high = options.rangeHigh;

    if (els.results) els.results.hidden = !!selectedModelId;
    els.results.innerHTML = visible
      .map((m, index) => {
        const tone = serviceColor(m.type);
        const isSelected = selectedId && m.id === selectedId;
        return `
      <article class="result-card has-type-color is-clickable${isSelected ? " is-selected" : ""}" data-type="${escapeHtml(m.type)}" data-model-id="${escapeHtml(m.id)}" role="button" tabindex="0" aria-pressed="${isSelected ? "true" : "false"}" style="--swatch:${tone.hex};--swatch-soft:${tone.rgba};animation-delay: ${Math.min(index, 12) * 0.03}s">
        <div class="card-top">
          <div>
            <p class="manufacturer">${escapeHtml(m.manufacturer)}</p>
            <p class="family">${escapeHtml(m.family)}</p>
          </div>
          <span class="band-code" style="color:${tone.hex}">${escapeHtml(m.band)}</span>
        </div>
        <div class="card-tags">
          ${typePill(m.type)}
          ${fitBadge(m, low, high)}
          ${licenseConflictBadge(m)}
        </div>
        <p class="range">${formatRange(m.minMHz, m.maxMHz)}</p>
        <p class="notes">${escapeHtml(m.notes || "")}</p>
        <p class="card-open-hint">View channel breakdown</p>
        ${options.showCoverage ? '<div class="coverage" aria-hidden="true"><span></span></div>' : ""}
      </article>
    `;
      })
      .join("");

    if (selectedModelId) {
      const selected =
        visible.find((m) => m.id === selectedModelId) || models.find((m) => m.id === selectedModelId);
      if (selected) renderModelDetail(selected);
    }
  }

  function hideModelDetail() {
    if (!els.modelDetail) return;
    els.modelDetail.hidden = true;
    els.modelDetail.innerHTML = "";
    if (els.results) els.results.hidden = false;
  }

  function tvChannelsForRange(minMHz, maxMHz) {
    return allUsTvChannels()
      .filter((c) => c.maxMHz > minMHz && c.minMHz < maxMHz)
      .map((c) => {
        const overlap = Math.max(0, Math.min(c.maxMHz, maxMHz) - Math.max(c.minMHz, minMHz));
        return { ...c, overlapMHz: overlap };
      });
  }

  function familyBandVariants(model) {
    return models
      .filter((m) => m.manufacturer === model.manufacturer && m.family === model.family)
      .sort((a, b) => a.minMHz - b.minMHz || a.band.localeCompare(b.band, undefined, { numeric: true }));
  }

  function openModelDetail(modelId) {
    const model = models.find((m) => m.id === modelId);
    if (!model) return;
    selectedModelId = modelId;
    renderModelDetail(model);

    const family = familyBandVariants(model);
    updateSpectrum(family, null, model.minMHz, model.maxMHz);

    if (mode === "model") {
      els.manufacturerSelect.value = model.manufacturer;
      refreshModelOptions();
      els.modelSelect.value = model.family;
      refreshBandOptions();
      els.bandSelect.value = model.band;
      updateUnitCallout([model]);
    }

    if (els.modelDetail) {
      els.modelDetail.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function closeModelDetail() {
    selectedModelId = null;
    hideModelDetail();
    if (!lastCardMatches.length) return;
    renderCards(lastCardMatches, lastCardOptions);
    if (mode === "frequency") {
      updateSpectrum(lastCardMatches, parseFrequency(els.freqInput.value));
    } else if (mode === "range") {
      updateSpectrum(
        lastCardMatches.slice(0, 40),
        null,
        lastCardOptions.rangeLow,
        lastCardOptions.rangeHigh
      );
    } else {
      updateSpectrum(lastCardMatches.slice(0, 24), null);
    }
  }

  function renderModelDetail(model) {
    if (!els.modelDetail) return;
    const tone = serviceColor(model.type);
    const span = Math.max(model.maxMHz - model.minMHz, 0.001);
    const channels = tvChannelsForRange(model.minMHz, model.maxMHz);
    const family = familyBandVariants(model);
    const familyMin = Math.min(...family.map((m) => m.minMHz));
    const familyMax = Math.max(...family.map((m) => m.maxMHz));
    const familySpan = Math.max(familyMax - familyMin, 0.001);

    const channelRows = channels.length
      ? channels
          .map((c) => {
            const pct = Math.round((c.overlapMHz / span) * 1000) / 10;
            return `
          <tr>
            <td><strong>TV ${c.channel}</strong></td>
            <td>${escapeHtml(c.band)}</td>
            <td class="mono">${escapeHtml(formatRange(c.minMHz, c.maxMHz))}</td>
            <td class="mono">${formatMHz(c.overlapMHz)} MHz</td>
            <td>
              <div class="channel-overlap-bar" title="${pct}% of this band">
                <span style="width:${Math.max(pct, 2)}%;background:${tone.hex}"></span>
              </div>
              <em>${pct}%</em>
            </td>
          </tr>`;
          })
          .join("")
      : `<tr><td colspan="5" class="detail-empty">No US broadcast TV channels overlap this tuning window${
          model.notes ? ` · ${escapeHtml(model.notes)}` : ""
        }.</td></tr>`;

    const familyChart = family
      .map((m) => {
        const left = ((m.minMHz - familyMin) / familySpan) * 100;
        const width = ((m.maxMHz - m.minMHz) / familySpan) * 100;
        const active = m.id === model.id;
        return `<button type="button" class="family-band-chip${active ? " is-active" : ""}" data-model-id="${escapeHtml(m.id)}" style="left:${left}%;width:${Math.max(width, 1.2)}%;--swatch:${serviceColor(m.type).hex}" title="${escapeHtml(m.band)} · ${escapeHtml(formatRange(m.minMHz, m.maxMHz))}"><span>${escapeHtml(m.band)}</span></button>`;
      })
      .join("");

    const familyRows = family
      .map((m) => {
        const active = m.id === model.id;
        return `
        <tr class="${active ? "is-active-row" : ""}" data-model-id="${escapeHtml(m.id)}" tabindex="0">
          <td><strong>${escapeHtml(m.band)}</strong>${active ? ' <span class="fit-badge fit-covers">Selected</span>' : ""}</td>
          <td class="mono">${escapeHtml(formatRange(m.minMHz, m.maxMHz))}</td>
          <td class="mono">${formatMHz(m.maxMHz - m.minMHz)} MHz</td>
          <td>${escapeHtml(m.notes || "—")}</td>
        </tr>`;
      })
      .join("");

    els.modelDetail.hidden = false;
    if (els.results) els.results.hidden = true;
    els.modelDetail.innerHTML = `
      <div class="model-detail-card" style="--swatch:${tone.hex}">
        <div class="model-detail-toolbar">
          <button type="button" class="btn-ghost btn-tiny" id="model-detail-back">← Back to catalog</button>
          <span class="model-detail-kicker">Manufacturer channel breakdown</span>
        </div>
        <div class="model-detail-hero">
          <div>
            <p class="manufacturer">${escapeHtml(model.manufacturer)}</p>
            <h3 class="model-detail-title">${escapeHtml(model.family)} · Band ${escapeHtml(model.band)}</h3>
            <div class="card-tags">${typePill(model.type)}</div>
          </div>
          <div class="model-detail-range-block">
            <span class="unit-range-label">Published tuning window</span>
            <p class="unit-range-value">${escapeHtml(formatRange(model.minMHz, model.maxMHz))}</p>
            <p class="unit-range-meta">${formatMHz(span)} MHz wide${model.notes ? ` · ${escapeHtml(model.notes)}` : ""}</p>
          </div>
        </div>
        <div class="model-detail-grid">
          <section>
            <h4 class="summary-label">Unit specs</h4>
            <dl class="spec-list">
              <div><dt>Manufacturer</dt><dd>${escapeHtml(model.manufacturer)}</dd></div>
              <div><dt>Model / series</dt><dd>${escapeHtml(model.family)}</dd></div>
              <div><dt>Band code</dt><dd>${escapeHtml(model.band)}</dd></div>
              <div><dt>Equipment type</dt><dd>${escapeHtml(model.type)}</dd></div>
              <div><dt>Low / high</dt><dd class="mono">${formatMHz(model.minMHz)} – ${formatMHz(model.maxMHz)} MHz</dd></div>
              <div><dt>Bandwidth</dt><dd class="mono">${formatMHz(span)} MHz</dd></div>
              <div><dt>Notes</dt><dd>${escapeHtml(model.notes || "—")}</dd></div>
            </dl>
          </section>
          <section>
            <h4 class="summary-label">${escapeHtml(model.manufacturer)} ${escapeHtml(model.family)} band map</h4>
            <p class="detail-caption">${family.length} published band variant${family.length === 1 ? "" : "s"} · click a band to switch</p>
            <div class="family-band-track" aria-label="Family band map">
              <div class="family-band-axis">
                <span>${formatMHz(familyMin)}</span>
                <span>${formatMHz((familyMin + familyMax) / 2)}</span>
                <span>${formatMHz(familyMax)} MHz</span>
              </div>
              <div class="family-band-layer">${familyChart}</div>
            </div>
            <div class="detail-table-wrap">
              <table class="detail-table">
                <thead>
                  <tr><th>Band</th><th>Range</th><th>Width</th><th>Notes</th></tr>
                </thead>
                <tbody>${familyRows}</tbody>
              </table>
            </div>
          </section>
        </div>
        <section class="model-detail-channels">
          <h4 class="summary-label">TV channel breakdown in this band</h4>
          <p class="detail-caption">${
            channels.length
              ? `${channels.length} US RF TV channel${channels.length === 1 ? "" : "s"} overlap ${escapeHtml(formatRange(model.minMHz, model.maxMHz))}`
              : "This window does not map onto US broadcast TV channel blocks."
          }</p>
          <div class="detail-table-wrap">
            <table class="detail-table">
              <thead>
                <tr><th>Channel</th><th>Segment</th><th>Occupied</th><th>Overlap</th><th>Of band</th></tr>
              </thead>
              <tbody>${channelRows}</tbody>
            </table>
          </div>
        </section>
      </div>
    `;

    els.resultsTitle.textContent = `${model.manufacturer} ${model.family}`;
    els.resultsSubtitle.textContent = `Band ${model.band} channel breakdown · ${formatRange(model.minMHz, model.maxMHz)}`;
  }

  function renderLicenseCards(licenses, options = {}) {
    selectedModelId = null;
    hideModelDetail();
    if (!licenses.length) {
      renderEmpty(
        options.emptyTitle || "No licenses listed",
        options.emptyDetail || "Try another city, ZIP, or clear the service filter."
      );
      return;
    }

    els.manufacturerSummary.hidden = false;
    const byService = new Map();
    licenses.forEach((l) => byService.set(l.service, (byService.get(l.service) || 0) + 1));
    const serviceKeys = [...byService.entries()].sort((a, b) => b[1] - a[1]).map(([name]) => name);
    const nearbyNote = options.nearbySummary
      ? `<p class="summary-nearby">${escapeHtml(options.nearbySummary)}</p>`
      : "";
    els.manufacturerSummary.innerHTML = `
      <div class="summary-label">Services flagged near this location</div>
      ${nearbyNote}
      ${serviceVisibilityControls(serviceKeys)}
      <div class="summary-chips">
        ${[...byService.entries()]
          .sort((a, b) => b[1] - a[1])
          .map(([name, count]) => serviceSummaryChip(name, count, { interactive: true }))
          .join("")}
      </div>
    `;

    const visible = licenses.filter((l) => isServiceTypeVisible(l.service));
    if (!visible.length) {
      els.results.innerHTML = `
        <div class="empty-state">
          <strong>All service types are hidden</strong>
          Click a service chip above to show it again, or use Show all.
        </div>
      `;
      return;
    }

    els.results.innerHTML = visible
      .map((l, index) => {
        const scopeLabel =
          l.scope === "national"
            ? "National"
            : l.scope === "state"
              ? "State"
              : l.scope === "radius"
                ? `${l.nearCity || "Metro"}, ${l.nearState || ""}`
                : "Local";
        const distance =
          Number.isFinite(l.milesAway)
            ? `<span class="fit-badge fit-partial">${l.milesAway < 0.05 ? "At ZIP" : `${l.milesAway.toFixed(1)} mi`}</span>`
            : "";
        const tone = serviceColor(l.service).hex;
        return `
      <article class="result-card license-card has-type-color status-${escapeHtml((l.status || "Avoid").toLowerCase())}" data-type="${escapeHtml(l.service)}" style="--swatch:${tone};animation-delay: ${Math.min(index, 12) * 0.03}s">
        <div class="card-top">
          <div>
            <p class="manufacturer">${escapeHtml(scopeLabel)}</p>
            <p class="family">${escapeHtml(l.licensee || "Licensed user")}</p>
          </div>
          <span class="band-code" style="color:${tone}">${escapeHtml(l.callsign || "—")}</span>
        </div>
        <div class="card-tags">
          ${typePill(l.service)}
          <span class="fit-badge ${l.status === "Caution" ? "fit-caution" : "fit-avoid"}">${escapeHtml(l.status || "Avoid")}</span>
          ${distance}
        </div>
        <p class="range">${formatRange(l.minMHz, l.maxMHz)}</p>
        <p class="notes">${escapeHtml(l.notes || "")}</p>
      </article>
    `;
      })
      .join("");
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function populateScanSelect() {
    if (!els.scanSelect) return;
    if (!localScans.length) {
      els.scanSelect.hidden = true;
      if (els.showScansCheckbox) els.showScansCheckbox.disabled = true;
      return;
    }
    els.scanSelect.innerHTML = localScans
      .map(
        (s, i) =>
          `<option value="${escapeHtml(s.id)}"${i === 0 ? " selected" : ""}>${escapeHtml(s.name)}${s.capturedAt ? ` (${escapeHtml(s.capturedAt)})` : ""}</option>`
      )
      .join("");
    syncScanControls();
  }

  function scansVisible() {
    return !!(els.showScansCheckbox && els.showScansCheckbox.checked && localScans.length);
  }

  function syncScanControls() {
    if (!els.scanSelect) return;
    els.scanSelect.hidden = !scansVisible();
  }

  function nationalAllocVisible() {
    return !els.showNationalAllocCheckbox || els.showNationalAllocCheckbox.checked;
  }

  function licensedTransmitVisible() {
    return !els.showLicensedTransmitCheckbox || els.showLicensedTransmitCheckbox.checked;
  }

  function clearLicensedTransmitOverlay() {
    if (els.licensedTransmitLayer) {
      els.licensedTransmitLayer.hidden = true;
      els.licensedTransmitLayer.innerHTML = "";
      els.licensedTransmitLayer.setAttribute("aria-hidden", "true");
    }
    if (els.licensedTransmitLegend) {
      els.licensedTransmitLegend.hidden = true;
      els.licensedTransmitLegend.innerHTML = "";
    }
  }

  function renderLicensedTransmitOverlay(minMhz, maxMhz) {
    if (!els.licensedTransmitLayer) return;
    if (!licensedTransmitVisible() || !licensedTransmitBands.length) {
      clearLicensedTransmitOverlay();
      return;
    }

    const span = Math.max(maxMhz - minMhz, 0.001);
    const inView = licensedTransmitBands.filter((a) => a.maxMHz >= minMhz && a.minMHz <= maxMhz);

    if (!inView.length) {
      clearLicensedTransmitOverlay();
      return;
    }

    els.licensedTransmitLayer.hidden = false;
    els.licensedTransmitLayer.setAttribute("aria-hidden", "false");
    els.licensedTransmitLayer.innerHTML = inView
      .map((a) => {
        const leftEdge = Math.max(a.minMHz, minMhz);
        const rightEdge = Math.min(a.maxMHz, maxMhz);
        const leftPct = ((leftEdge - minMhz) / span) * 100;
        const widthPct = ((rightEdge - leftEdge) / span) * 100;
        const showLabel = widthPct >= 3.5;
        const title = `LICENSE REQUIRED · ${a.service} · ${formatRange(a.minMHz, a.maxMHz)} · ${a.authority || "FCC"}${a.notes ? ` · ${a.notes}` : ""}`;
        return `<div class="licensed-transmit-band" style="left:${leftPct}%;width:${Math.max(widthPct, 0.4)}%;" title="${escapeHtml(title)}">${
          showLabel
            ? `<span class="licensed-transmit-label"><span class="licensed-transmit-badge">License req’d</span>${escapeHtml(a.label || a.service)}</span>`
            : `<span class="licensed-transmit-mark" aria-hidden="true"></span>`
        }</div>`;
      })
      .join("");

    if (els.licensedTransmitLegend) {
      const byService = new Map();
      inView.forEach((a) => {
        if (!byService.has(a.service)) byService.set(a.service, a);
      });
      els.licensedTransmitLegend.hidden = false;
      els.licensedTransmitLegend.innerHTML = `
        <div class="licensed-transmit-legend-head">
          <span class="licensed-transmit-badge">License req’d</span>
          <span class="summary-label">Zones where a license is required to transmit</span>
        </div>
        <div class="summary-chips">
          ${[...byService.values()]
            .map(
              (a) =>
                `<span class="legend-item licensed-legend-item"><span class="type-swatch licensed-swatch" aria-hidden="true"></span>${escapeHtml(a.service)}${a.authority ? ` · ${escapeHtml(a.authority)}` : ""}</span>`
            )
            .join("")}
        </div>
      `;
    }
  }

  function renderNationalAllocOverlay(minMhz, maxMhz) {
    if (!els.nationalAllocLayer) return;
    if (!nationalAllocVisible() || !nationalAllocations.length) {
      els.nationalAllocLayer.hidden = true;
      els.nationalAllocLayer.innerHTML = "";
      els.nationalAllocLayer.setAttribute("aria-hidden", "true");
      if (els.nationalAllocLegend) {
        els.nationalAllocLegend.hidden = true;
        els.nationalAllocLegend.innerHTML = "";
      }
      return;
    }

    const span = Math.max(maxMhz - minMhz, 0.001);
    const inView = nationalAllocations.filter(
      (a) => isServiceTypeVisible(a.service) && a.maxMHz >= minMhz && a.minMHz <= maxMhz
    );

    if (!inView.length) {
      els.nationalAllocLayer.hidden = true;
      els.nationalAllocLayer.innerHTML = "";
      els.nationalAllocLayer.setAttribute("aria-hidden", "true");
      if (els.nationalAllocLegend) {
        els.nationalAllocLegend.hidden = true;
        els.nationalAllocLegend.innerHTML = "";
      }
      return;
    }

    els.nationalAllocLayer.hidden = false;
    els.nationalAllocLayer.setAttribute("aria-hidden", "false");
    els.nationalAllocLayer.innerHTML = inView
      .map((a) => {
        const leftPct = ((Math.max(a.minMHz, minMhz) - minMhz) / span) * 100;
        const rightEdge = Math.min(a.maxMHz, maxMhz);
        const leftEdge = Math.max(a.minMHz, minMhz);
        const widthPct = ((rightEdge - leftEdge) / span) * 100;
        const tone = serviceColor(a.service);
        const isMilitary = String(a.service || "").toLowerCase().includes("military");
        const showLabel = isMilitary || widthPct >= 2.2;
        const labelText = isMilitary
          ? `Military · ${a.label || "MIL"}`
          : a.label || a.service;
        return `<div class="national-alloc-band${isMilitary ? " is-military" : ""}" style="left:${leftPct}%;width:${Math.max(widthPct, 0.35)}%;--swatch:${tone.hex};background:${tone.rgba};" title="${escapeHtml(a.service)} · ${escapeHtml(formatRange(a.minMHz, a.maxMHz))} · ${escapeHtml(a.notes || "")}">${
          showLabel ? `<span class="national-alloc-label">${escapeHtml(labelText)}</span>` : ""
        }</div>`;
      })
      .join("");

    if (els.nationalAllocLegend) {
      const byService = new Map();
      inView.forEach((a) => {
        if (!byService.has(a.service)) byService.set(a.service, a);
      });
      els.nationalAllocLegend.hidden = false;
      els.nationalAllocLegend.innerHTML = `
        <span class="summary-label">National allocations in view</span>
        <div class="summary-chips">
          ${[...byService.values()]
            .map((a) => {
              const tone = serviceColor(a.service).hex;
              return `<span class="legend-item" style="--swatch:${tone}"><span class="type-swatch" aria-hidden="true"></span>${escapeHtml(a.service)}</span>`;
            })
            .join("")}
        </div>
      `;
    }
  }

  function getActiveScan() {
    if (!scansVisible()) return null;
    const id = els.scanSelect ? els.scanSelect.value : "";
    return localScans.find((s) => s.id === id) || localScans[0] || null;
  }

  function renderScanWaveform(scan, minMhz, maxMhz) {
    if (!els.scanWaveform) return;
    if (!scan || !Array.isArray(scan.points) || !scan.points.length) {
      els.scanWaveform.hidden = true;
      els.scanWaveform.innerHTML = "";
      if (els.scanCaption) {
        els.scanCaption.hidden = true;
        els.scanCaption.textContent = "";
      }
      return;
    }

    const span = Math.max(maxMhz - minMhz, 0.001);
    const inWindow = scan.points.filter(([mhz]) => mhz >= minMhz && mhz <= maxMhz);
    const pts = inWindow.length ? inWindow : scan.points;
    const dbValues = pts.map((p) => p[1]);
    const dbMin = Math.min(...dbValues);
    const dbMax = Math.max(...dbValues);
    const dbSpan = Math.max(dbMax - dbMin, 1);

    const width = 1000;
    const height = 100;
    const coords = pts.map(([mhz, dbm]) => {
      const x = ((mhz - minMhz) / span) * width;
      // stronger signals (less negative) draw higher
      const y = height - ((dbm - dbMin) / dbSpan) * (height * 0.82) - height * 0.08;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    });

    const line = coords.join(" ");
    const area = `0,${height} ${line} ${width},${height}`;

    els.scanWaveform.hidden = false;
    els.scanWaveform.setAttribute("viewBox", `0 0 ${width} ${height}`);
    els.scanWaveform.innerHTML = `
      <polygon class="scan-fill" points="${area}"></polygon>
      <polyline class="scan-line" points="${line}" fill="none"></polyline>
    `;

    if (els.scanCaption) {
      els.scanCaption.hidden = false;
      els.scanCaption.textContent = `${scan.name}${scan.location ? ` · ${scan.location}` : ""}${scan.capturedAt ? ` · ${scan.capturedAt}` : ""} · ${pts.length} pts shown`;
    }
  }

  function refreshSpectrumFromCache() {
    if (!lastSpectrumArgs) {
      if (scansVisible()) {
        updateSpectrum([], null, null, null, []);
      }
      return;
    }
    updateSpectrum(...lastSpectrumArgs);
  }

  function usTvChannelBand(channel) {
    if (channel >= 2 && channel <= 4) {
      const minMHz = 54 + (channel - 2) * 6;
      return { channel, minMHz, maxMHz: minMHz + 6, band: "VHF-Lo" };
    }
    if (channel === 5 || channel === 6) {
      const minMHz = 76 + (channel - 5) * 6;
      return { channel, minMHz, maxMHz: minMHz + 6, band: "VHF-Lo" };
    }
    if (channel >= 7 && channel <= 13) {
      const minMHz = 174 + (channel - 7) * 6;
      return { channel, minMHz, maxMHz: minMHz + 6, band: "VHF-Hi" };
    }
    if (channel >= 14 && channel <= 69) {
      const minMHz = 470 + (channel - 14) * 6;
      return { channel, minMHz, maxMHz: minMHz + 6, band: "UHF" };
    }
    return null;
  }

  function allUsTvChannels() {
    const list = [];
    for (let ch = 2; ch <= 69; ch += 1) {
      const band = usTvChannelBand(ch);
      if (!band) continue;
      if (ch === 37) {
        list.push({
          ...band,
          band: "Radio astronomy",
          reserved: true,
          notes: "Channel 37 reserved · radio astronomy guard band",
        });
      } else {
        list.push(band);
      }
    }
    return list;
  }

  function updateMilitaryBandRuler(minMhz, maxMhz) {
    if (!els.militaryBandRuler) return;
    const span = Math.max(maxMhz - minMhz, 0.001);
    const military = nationalAllocations.filter(
      (a) =>
        String(a.service || "").toLowerCase().includes("military") &&
        a.maxMHz > minMhz &&
        a.minMHz < maxMhz
    );

    if (!military.length) {
      els.militaryBandRuler.hidden = true;
      els.militaryBandRuler.innerHTML = "";
      els.militaryBandRuler.classList.add("is-empty");
      return;
    }

    els.militaryBandRuler.hidden = false;
    els.militaryBandRuler.classList.remove("is-empty");
    els.militaryBandRuler.innerHTML = military
      .map((a) => {
        const leftMhz = Math.max(a.minMHz, minMhz);
        const rightMhz = Math.min(a.maxMHz, maxMhz);
        const left = ((leftMhz - minMhz) / span) * 100;
        const width = ((rightMhz - leftMhz) / span) * 100;
        const widthPct = Math.max(width, 0.35);
        const compact = widthPct < 8;
        const title = `Military · ${a.label || a.service} · ${formatRange(a.minMHz, a.maxMHz)}${a.notes ? ` · ${a.notes}` : ""}`;
        const label = compact ? a.label || "MIL" : `Military · ${a.label || "MIL"}`;
        return `<div class="military-band-cell${compact ? " is-compact" : ""}" style="left:${left}%;width:${widthPct}%;" title="${escapeHtml(title)}">
          <span class="military-band-label">${escapeHtml(label)}</span>
          <span class="military-band-range">${escapeHtml(formatRange(a.minMHz, a.maxMHz))}</span>
        </div>`;
      })
      .join("");
  }

  function updateTvChannelRuler(minMhz, maxMhz) {
    if (!els.tvChannelRuler) return;
    const span = Math.max(maxMhz - minMhz, 0.001);
    const visible = allUsTvChannels().filter((c) => c.maxMHz > minMhz && c.minMHz < maxMhz);

    if (!visible.length) {
      els.tvChannelRuler.innerHTML =
        '<span class="tv-ruler-empty">No TV channels in this window</span>';
      els.tvChannelRuler.classList.add("is-empty");
      return;
    }

    els.tvChannelRuler.classList.remove("is-empty");
    // Always mark and label every visible channel. Switch to vertical numerals when cells are narrow.
    const avgWidthPct = (6 / span) * 100;
    const dense = avgWidthPct < 2.4;
    const veryDense = avgWidthPct < 1.35;

    els.tvChannelRuler.classList.toggle("is-dense", dense);
    els.tvChannelRuler.classList.toggle("is-very-dense", veryDense);
    els.tvChannelRuler.innerHTML = visible
      .map((c) => {
        const leftMhz = Math.max(c.minMHz, minMhz);
        const rightMhz = Math.min(c.maxMHz, maxMhz);
        const left = ((leftMhz - minMhz) / span) * 100;
        const width = ((rightMhz - leftMhz) / span) * 100;
        const title = c.reserved
          ? `TV ${c.channel} · ${c.notes || "Reserved"} · ${formatRange(c.minMHz, c.maxMHz)}`
          : `TV ${c.channel} · ${c.band} · ${formatRange(c.minMHz, c.maxMHz)}`;
        const reservedClass = c.reserved ? " is-reserved" : "";
        return `<div class="tv-channel-cell${reservedClass}" style="left:${left}%;width:${Math.max(width, 0.12)}%;" title="${escapeHtml(title)}">
          <span class="tv-channel-label">${c.channel}</span>
        </div>`;
      })
      .join("");
  }

  function niceTickStep(spanMhz) {
    const raw = spanMhz / 7;
    const pow = Math.pow(10, Math.floor(Math.log10(Math.max(raw, 0.001))));
    const norm = raw / pow;
    let step;
    if (norm <= 1.2) step = 1;
    else if (norm <= 2.5) step = 2;
    else if (norm <= 6) step = 5;
    else step = 10;
    return step * pow;
  }

  function updateSpectrumAxis(minMhz, maxMhz) {
    const span = Math.max(maxMhz - minMhz, 0.001);
    const step = niceTickStep(span);
    const start = Math.ceil(minMhz / step) * step;
    const ticks = [];
    for (let v = start; v <= maxMhz + step * 0.001; v += step) {
      if (v < minMhz - step * 0.001) continue;
      if (v > maxMhz + step * 0.001) break;
      ticks.push(v);
    }
    if (!ticks.length || ticks[0] > minMhz + step * 0.15) ticks.unshift(minMhz);
    if (ticks[ticks.length - 1] < maxMhz - step * 0.15) ticks.push(maxMhz);

    if (els.spectrumAxisTicks) {
      els.spectrumAxisTicks.innerHTML = ticks
        .map((v) => {
          const pct = ((v - minMhz) / span) * 100;
          const edge = pct < 2 ? "is-start" : pct > 98 ? "is-end" : "";
          return `<span class="spectrum-tick ${edge}" style="left:${pct}%"><span class="spectrum-tick-label">${formatMHz(v)}</span></span>`;
        })
        .join("");
    }

    if (els.spectrumGrid) {
      els.spectrumGrid.innerHTML = ticks
        .map((v) => {
          const pct = ((v - minMhz) / span) * 100;
          return `<span class="spectrum-grid-line" style="left:${pct}%"></span>`;
        })
        .join("");
    }

    if (els.axisMin) els.axisMin.textContent = formatMHz(minMhz);
    if (els.axisMid) els.axisMid.textContent = formatMHz((minMhz + maxMhz) / 2);
    if (els.axisMax) els.axisMax.textContent = formatMHz(maxMhz);
  }

  function formatZoomMeta(min, max, zoomed) {
    const span = Math.max(max - min, 0.001);
    const baseSpan = Math.max(spectrumBase.max - spectrumBase.min, 0.001);
    if (!zoomed) {
      return `Full view · ${formatMHz(span)} MHz wide`;
    }
    const factor = baseSpan / span;
    const factorLabel = factor >= 10 ? `${Math.round(factor)}×` : `${factor.toFixed(1)}×`;
    return `Zoomed ${factorLabel} · ${formatMHz(span)} MHz window`;
  }

  function pickSpectrumWindow(matches, markerMhz, rangeLow, rangeHigh, licenseOverlays) {
    let min = 470;
    let max = 700;
    const pool = [...(matches || []), ...(licenseOverlays || [])];

    if (pool.length) {
      min = Math.min(...pool.map((m) => m.minMHz));
      max = Math.max(...pool.map((m) => m.maxMHz));
    }

    if (markerMhz != null) {
      min = Math.min(min, markerMhz);
      max = Math.max(max, markerMhz);
    }

    if (rangeLow != null && rangeHigh != null) {
      min = Math.min(min, rangeLow);
      max = Math.max(max, rangeHigh);
    }

    const uhfOnly =
      pool.length &&
      pool.every((m) => m.minMHz >= 470 && m.maxMHz <= 718) &&
      (markerMhz == null || (markerMhz >= 470 && markerMhz <= 718)) &&
      (rangeLow == null || (rangeLow >= 470 && rangeHigh <= 718));

    if (uhfOnly) {
      min = Math.min(...pool.map((m) => m.minMHz));
      max = Math.max(...pool.map((m) => m.maxMHz));
      if (markerMhz != null) {
        min = Math.min(min, markerMhz);
        max = Math.max(max, markerMhz);
      }
      if (rangeLow != null && rangeHigh != null) {
        min = Math.min(min, rangeLow);
        max = Math.max(max, rangeHigh);
      }
    }

    // Keep spectrum readable when national 5 GHz caution bands are included alone
    if (max > 3000 && markerMhz == null && (rangeLow == null || rangeHigh < 1000)) {
      const uhfPool = pool.filter((m) => m.maxMHz <= 1000);
      if (uhfPool.length) {
        min = Math.min(...uhfPool.map((m) => m.minMHz));
        max = Math.max(...uhfPool.map((m) => m.maxMHz));
        if (rangeLow != null && rangeHigh != null && rangeHigh <= 1000) {
          min = Math.min(min, rangeLow);
          max = Math.max(max, rangeHigh);
        }
      }
    }

    const pad = Math.max((max - min) * 0.06, max > 2000 ? 20 : 4);
    min = Math.max(0, min - pad);
    max = max + pad;
    if (max <= min) max = min + 10;
    return { min, max };
  }

  function getVisibleSpectrumWindow(baseMin, baseMax) {
    spectrumBase = { min: baseMin, max: baseMax };
    const baseSpan = Math.max(baseMax - baseMin, MIN_ZOOM_SPAN_MHZ);

    if (!spectrumZoom) return { min: baseMin, max: baseMax, zoomed: false };

    let min = spectrumZoom.min;
    let max = spectrumZoom.max;
    let span = max - min;

    if (span < MIN_ZOOM_SPAN_MHZ) {
      const mid = (min + max) / 2;
      min = mid - MIN_ZOOM_SPAN_MHZ / 2;
      max = mid + MIN_ZOOM_SPAN_MHZ / 2;
      span = MIN_ZOOM_SPAN_MHZ;
    }

    if (span >= baseSpan - 0.001) {
      spectrumZoom = null;
      return { min: baseMin, max: baseMax, zoomed: false };
    }

    // Keep the zoom window inside the current base context
    if (min < baseMin) {
      max += baseMin - min;
      min = baseMin;
    }
    if (max > baseMax) {
      min -= max - baseMax;
      max = baseMax;
    }
    min = Math.max(baseMin, min);
    max = Math.min(baseMax, max);
    if (max - min < MIN_ZOOM_SPAN_MHZ) {
      spectrumZoom = null;
      return { min: baseMin, max: baseMax, zoomed: false };
    }

    spectrumZoom = { min, max };
    return { min, max, zoomed: true };
  }

  function setSpectrumZoom(min, max) {
    const baseSpan = spectrumBase.max - spectrumBase.min;
    let span = max - min;
    if (span >= baseSpan - 0.001) {
      spectrumZoom = null;
    } else {
      if (span < MIN_ZOOM_SPAN_MHZ) span = MIN_ZOOM_SPAN_MHZ;
      let nextMin = min;
      let nextMax = min + span;
      if (nextMin < spectrumBase.min) {
        nextMax += spectrumBase.min - nextMin;
        nextMin = spectrumBase.min;
      }
      if (nextMax > spectrumBase.max) {
        nextMin -= nextMax - spectrumBase.max;
        nextMax = spectrumBase.max;
      }
      nextMin = Math.max(spectrumBase.min, nextMin);
      nextMax = Math.min(spectrumBase.max, nextMax);
      if (nextMax - nextMin >= baseSpan - 0.001) {
        spectrumZoom = null;
      } else {
        spectrumZoom = { min: nextMin, max: nextMax };
      }
    }
    syncZoomControls();
    refreshSpectrumFromCache();
  }

  function zoomSpectrum(factor, centerMhz = null) {
    const current = spectrumZoom || spectrumBase;
    const span = current.max - current.min;
    const center = centerMhz != null ? centerMhz : (current.min + current.max) / 2;
    let newSpan = span * factor;
    newSpan = Math.max(MIN_ZOOM_SPAN_MHZ, Math.min(newSpan, spectrumBase.max - spectrumBase.min));
    let min = center - newSpan / 2;
    let max = center + newSpan / 2;
    if (min < spectrumBase.min) {
      max += spectrumBase.min - min;
      min = spectrumBase.min;
    }
    if (max > spectrumBase.max) {
      min -= max - spectrumBase.max;
      max = spectrumBase.max;
    }
    setSpectrumZoom(min, max);
  }

  function resetSpectrumZoom() {
    spectrumZoom = null;
    syncZoomControls();
    refreshSpectrumFromCache();
  }

  function syncZoomControls() {
    const zoomed = !!spectrumZoom;
    const currentSpan = (spectrumZoom || spectrumBase).max - (spectrumZoom || spectrumBase).min;
    const atMinZoom = currentSpan <= MIN_ZOOM_SPAN_MHZ + 0.001;
    const atFullView = !zoomed;

    if (els.spectrumTrack) {
      els.spectrumTrack.classList.toggle("is-zoomed", zoomed);
    }

    const applyBtnState = (btn, disabled, title) => {
      if (!btn) return;
      btn.disabled = disabled;
      if (title) btn.title = title;
    };

    applyBtnState(
      els.spectrumZoomIn,
      atMinZoom,
      atMinZoom ? "Maximum zoom reached" : "Zoom in"
    );
    // Keep − / Reset clickable so they never feel “dead”; no-op / hint when already at full view
    applyBtnState(
      els.spectrumZoomOut,
      false,
      atFullView ? "Already at full context — zoom in first" : "Zoom out"
    );
    applyBtnState(
      els.spectrumZoomReset,
      false,
      atFullView ? "Already at full context" : "Reset zoom"
    );

    document.querySelectorAll("[data-spectrum-action]").forEach((btn) => {
      const action = btn.getAttribute("data-spectrum-action");
      if (action === "zoom-in") applyBtnState(btn, atMinZoom, atMinZoom ? "Maximum zoom reached" : "Zoom in");
      if (action === "zoom-out")
        applyBtnState(btn, false, atFullView ? "Already at full context — zoom in first" : "Zoom out");
      if (action === "zoom-reset")
        applyBtnState(btn, false, atFullView ? "Already at full context" : "Reset zoom");
    });

    if (els.spectrumZoomHint) {
      els.spectrumZoomHint.textContent = zoomed
        ? "Drag to pan · drag with Shift to select a tighter range · double-click to zoom in · Reset for full view"
        : "Drag across the plot to zoom into a range · scroll or use Zoom in · double-click a point to zoom there";
    }
    if (els.spectrumZoomMeta) {
      const current = spectrumZoom || spectrumBase;
      els.spectrumZoomMeta.textContent = formatZoomMeta(current.min, current.max, zoomed);
      els.spectrumZoomMeta.classList.toggle("is-zoomed", zoomed);
    }
  }

  function mhzFromSpectrumPointer(clientX) {
    if (!els.spectrumTrack) return null;
    const rect = els.spectrumTrack.getBoundingClientRect();
    if (rect.width <= 0) return null;
    const pct = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const current = spectrumZoom || spectrumBase;
    return current.min + pct * (current.max - current.min);
  }

  function syncSpectrumPopoutUi() {
    const spectrumVisible = !!(els.spectrum && !els.spectrum.hidden);
    if (els.spectrumPopoutBtn) {
      els.spectrumPopoutBtn.hidden = spectrumPoppedOut;
      els.spectrumPopoutBtn.disabled = spectrumPoppedOut || !spectrumVisible;
      els.spectrumPopoutBtn.title = spectrumPoppedOut
        ? "Already popped out"
        : !spectrumVisible
          ? "Show the spectrum first"
          : "Open in its own window";
    }
    if (els.spectrumDockPlaceholder) {
      els.spectrumDockPlaceholder.hidden = !spectrumPoppedOut;
    }
    if (els.spectrumWindow) {
      els.spectrumWindow.hidden = !spectrumPoppedOut;
      els.spectrumWindow.setAttribute("aria-hidden", spectrumPoppedOut ? "false" : "true");
      if (spectrumPoppedOut) els.spectrumWindow.removeAttribute("inert");
      else els.spectrumWindow.setAttribute("inert", "");
    }
    if (els.spectrum) {
      els.spectrum.classList.toggle("is-popped-out", spectrumPoppedOut);
    }
    document.body.classList.toggle("spectrum-window-open", spectrumPoppedOut);
    const toolbarControls = document.getElementById("spectrum-toolbar-controls");
    if (toolbarControls) {
      toolbarControls.hidden = !spectrumVisible && !spectrumPoppedOut;
    }
  }

  function openSpectrumWindow() {
    if (spectrumPoppedOut || !els.spectrumStage || !els.spectrumWindowBody) return;
    if (els.spectrum?.hidden) return;

    // Keep docked zoom/popout controls in .spectrum-controls; only the plot stage floats
    if (els.spectrumToolbar && els.spectrumDockPlaceholder) {
      els.spectrumToolbar.after(els.spectrumDockPlaceholder);
    }
    els.spectrumWindowBody.appendChild(els.spectrumStage);
    els.spectrumStage.classList.add("is-in-window");
    spectrumPoppedOut = true;
    syncSpectrumPopoutUi();
    refreshSpectrumFromCache();
    if (els.spectrumWindowClose) els.spectrumWindowClose.focus();
  }

  function closeSpectrumWindow() {
    if (!spectrumPoppedOut || !els.spectrumStage || !els.spectrum) return;

    const wasHidden = els.spectrum.hidden;
    els.spectrumStage.classList.remove("is-in-window");
    if (els.spectrumToolbar) {
      els.spectrumToolbar.after(els.spectrumStage);
    } else {
      els.spectrum.appendChild(els.spectrumStage);
    }
    if (els.spectrumMount && els.spectrumDockPlaceholder) {
      els.spectrumMount.appendChild(els.spectrumDockPlaceholder);
    }
    spectrumPoppedOut = false;
    if (els.spectrumWindow) {
      els.spectrumWindow.style.left = "";
      els.spectrumWindow.style.top = "";
      els.spectrumWindow.style.transform = "";
    }
    syncSpectrumPopoutUi();
    els.spectrum.hidden = wasHidden;
    if (!wasHidden) refreshSpectrumFromCache();
  }

  function handleSpectrumAction(action) {
    if (!action) return false;
    if (action === "zoom-in") {
      zoomSpectrum(0.55);
      return true;
    }
    if (action === "zoom-out") {
      if (!spectrumZoom) {
        if (els.spectrumZoomHint) {
          els.spectrumZoomHint.textContent =
            "Already at full context — drag a range on the plot, or press Zoom in";
        }
        return true;
      }
      zoomSpectrum(1.8);
      return true;
    }
    if (action === "zoom-reset") {
      resetSpectrumZoom();
      return true;
    }
    if (action === "popout") {
      openSpectrumWindow();
      return true;
    }
    if (action === "dock" || action === "close") {
      closeSpectrumWindow();
      return true;
    }
    return false;
  }

  function updateSpectrum(matches, markerMhz = null, rangeLow = null, rangeHigh = null, licenseOverlays = null) {
    lastSpectrumArgs = [matches, markerMhz, rangeLow, rangeHigh, licenseOverlays];

    const licenses =
      licenseOverlays ||
      (activeLocation ? activeLocation.licenses.filter((l) => l.maxMHz <= 1000 || mode === "location") : []);
    const scan = getActiveScan();
    const showScan = !!scan;
    const zoneLow = rangeLow;
    const zoneHigh = rangeHigh;

    if (
      !matches.length &&
      markerMhz == null &&
      (rangeLow == null || rangeHigh == null) &&
      !licenses.length &&
      !showScan
    ) {
      els.spectrum.hidden = true;
      renderScanWaveform(null);
      renderLicensedTransmitOverlay(0, 0);
      renderNationalAllocOverlay(0, 0);
      if (els.tvChannelRuler) els.tvChannelRuler.innerHTML = "";
      if (els.militaryBandRuler) {
        els.militaryBandRuler.innerHTML = "";
        els.militaryBandRuler.hidden = true;
      }
      if (spectrumPoppedOut) closeSpectrumWindow();
      else syncSpectrumPopoutUi();
      return;
    }

    let fitLow = rangeLow;
    let fitHigh = rangeHigh;
    if (showScan && !matches.length && !licenses.length && markerMhz == null && rangeLow == null) {
      const mhzVals = scan.points.map((p) => p[0]);
      fitLow = Math.min(...mhzVals);
      fitHigh = Math.max(...mhzVals);
    }

    const natural = pickSpectrumWindow(matches, markerMhz, fitLow, fitHigh, licenses);
    const { min, max, zoomed } = getVisibleSpectrumWindow(natural.min, natural.max);
    const span = Math.max(max - min, 0.001);
    syncZoomControls();

    els.spectrum.hidden = false;
    syncSpectrumPopoutUi();
    els.spectrumRangeLabel.textContent = `${formatMHz(min)} – ${formatMHz(max)} MHz`;
    if (els.spectrumZoomMeta) {
      els.spectrumZoomMeta.textContent = formatZoomMeta(min, max, zoomed);
      els.spectrumZoomMeta.classList.toggle("is-zoomed", zoomed);
    }
    updateSpectrumAxis(min, max);
    updateMilitaryBandRuler(min, max);
    updateTvChannelRuler(min, max);

    if (zoneLow != null && zoneHigh != null && zoneHigh > zoneLow) {
      const left = ((zoneLow - min) / span) * 100;
      const width = ((zoneHigh - zoneLow) / span) * 100;
      els.spectrumZone.hidden = false;
      els.spectrumZone.style.left = `${left}%`;
      els.spectrumZone.style.width = `${Math.max(width, 0.35)}%`;
    } else {
      els.spectrumZone.hidden = true;
    }

    renderScanWaveform(showScan ? scan : null, min, max);
    renderLicensedTransmitOverlay(min, max);
    renderNationalAllocOverlay(min, max);

    const licenseChips = licenses
      .filter((l) => isServiceTypeVisible(l.service) && l.maxMHz >= min && l.minMHz <= max)
      .slice(0, 40)
      .map((l) => {
        const left = ((l.minMHz - min) / span) * 100;
        const width = ((l.maxMHz - l.minMHz) / span) * 100;
        const tone = serviceColor(l.service);
        const statusClass = l.status === "Caution" ? "caution" : "avoid";
        return `<div class="license-chip ${statusClass}" style="left:${left}%;width:${Math.max(width, 0.35)}%;--swatch:${tone.hex};background:${tone.rgba};" title="${escapeHtml(l.service)} · ${escapeHtml(l.status || "Avoid")} · ${escapeHtml(formatRange(l.minMHz, l.maxMHz))}"></div>`;
      })
      .join("");

    const visibleMatches = matches.filter(
      (m) => isServiceTypeVisible(m.type || m.service) && m.maxMHz >= min && m.minMHz <= max
    );
    const limited = visibleMatches.slice(0, 50);
    const modelChips = limited
      .map((m) => {
        const left = ((m.minMHz - min) / span) * 100;
        const width = ((m.maxMHz - m.minMHz) / span) * 100;
        const isMatch =
          (markerMhz != null && coversFrequency(m, markerMhz)) ||
          (zoneLow != null && zoneHigh != null && rangeFit(m, zoneLow, zoneHigh).overlaps);
        return `<div class="band-chip${isMatch ? " is-match" : ""}" style="left:${left}%;width:${Math.max(width, 0.35)}%;background:${typeColor(m.type || m.service)}" title="${escapeHtml(m.manufacturer || m.licensee || "")} ${escapeHtml(m.family || m.service || "")} ${escapeHtml(m.band || m.callsign || "")}"></div>`;
      })
      .join("");

    els.spectrumBands.innerHTML =
      `<div class="spectrum-lane spectrum-lane-models">${modelChips}</div>` +
      `<div class="spectrum-lane spectrum-lane-licenses">${licenseChips}</div>`;


    if (markerMhz != null && markerMhz >= min && markerMhz <= max) {
      const pct = ((markerMhz - min) / span) * 100;
      els.spectrumMarker.hidden = false;
      els.spectrumMarker.style.left = `${pct}%`;
      els.markerLabel.textContent = `${formatMHz(markerMhz)} MHz`;
    } else {
      els.spectrumMarker.hidden = true;
    }
  }

  function updateUnitCallout(matches) {
    const manufacturer = els.manufacturerSelect.value;
    const family = els.modelSelect.value;
    const band = els.bandSelect.value;

    if (!(manufacturer && family && band) || matches.length !== 1) {
      els.unitCallout.hidden = true;
      return null;
    }

    const unit = matches[0];
    els.unitCallout.hidden = false;
    els.unitRangeValue.textContent = formatRange(unit.minMHz, unit.maxMHz);
    els.unitRangeMeta.textContent = `${unit.manufacturer} · ${unit.family} · Band ${unit.band} · ${unit.type}${unit.notes ? ` · ${unit.notes}` : ""}`;
    return unit;
  }

  async function geocodeHint(city, state) {
    try {
      const stateName = (usStates.find((s) => s.code === state) || {}).name || state;
      const url = `https://nominatim.openstreetmap.org/search?city=${encodeURIComponent(city)}&state=${encodeURIComponent(stateName)}&country=US&format=json&limit=1`;
      const res = await fetch(url, {
        headers: { Accept: "application/json" },
      });
      if (!res.ok) return null;
      const data = await res.json();
      if (!data.length) return null;
      return {
        displayName: data[0].display_name,
        lat: Number(data[0].lat),
        lon: Number(data[0].lon),
      };
    } catch (_) {
      return null;
    }
  }

  async function runLocationSearch() {
    els.unitCallout.hidden = true;
    const state = els.stateSelect.value;
    const city = els.cityInput.value.trim();
    const zip = normalizeZip(els.zipInput.value);
    const service = els.licenseServiceFilter.value;

    if (zip) {
      if (zip.length !== 5) {
        els.resultsTitle.textContent = "ZIP radius search";
        els.resultsSubtitle.textContent = "Enter a valid 5-digit US ZIP code.";
        renderEmpty("Need a valid ZIP", "Example: 37203");
        updateSpectrum([], null, null, null, []);
        return;
      }

      els.resultsTitle.textContent = "ZIP radius search";
      els.resultsSubtitle.textContent = `Resolving ZIP ${zip}…`;

      const resolved = await resolveZipLocation(zip);
      if (!resolved || !Number.isFinite(resolved.lat) || !Number.isFinite(resolved.lon)) {
        renderEmpty(
          "ZIP not found",
          "Try a metro ZIP from the seed set (e.g. 37203 Nashville, 30309 Atlanta, 10001 NYC) or check your connection for live geocoding."
        );
        updateSpectrum([], null, null, null, []);
        return;
      }

      // Ignore stale results if the user kept typing
      if (normalizeZip(els.zipInput.value) !== zip) return;

      const radiusMiles = selectedRadiusMiles();
      const { licenses: allLicenses, nearbyCities } = collectLicensesWithinRadius(
        resolved.lat,
        resolved.lon,
        radiusMiles
      );
      const licenses = filterLicenses(allLicenses, service).sort((a, b) => {
        if (a.status !== b.status) return a.status === "Avoid" ? -1 : 1;
        const da = Number.isFinite(a.milesAway) ? a.milesAway : 9999;
        const db = Number.isFinite(b.milesAway) ? b.milesAway : 9999;
        if (da !== db) return da - db;
        return a.minMHz - b.minMHz;
      });

      const label = `ZIP ${zip} · ${radiusMiles} mi${resolved.city ? ` · ${resolved.city}, ${resolved.state}` : ""}`;
      setActiveLocation(label, {
        city: resolved.city,
        state: resolved.state,
        zip,
        licenses: allLicenses,
        nearbyCities,
        matchedCity: nearbyCities[0] || null,
      });

      const metroList = nearbyCities.length
        ? nearbyCities.map((c) => `${c.city}, ${c.state} (${c.milesAway.toFixed(1)} mi)`).join(" · ")
        : `No seeded metros inside ${radiusMiles} miles — national / state bands only`;

      els.resultsTitle.textContent = `${licenses.length} frequency${licenses.length === 1 ? "" : "ies"} to avoid / watch`;
      els.resultsSubtitle.textContent = `Within ${radiusMiles} miles of ZIP ${zip}. Verify on FCC ULS before use.`;
      els.licenseConflictBanner.hidden = true;

      renderLicenseCards(licenses, {
        nearbySummary: `Metros in range: ${metroList}`,
        emptyTitle: `No seeded licenses in this ${radiusMiles}-mile window`,
        emptyDetail: `No catalog metros fall within ${radiusMiles} miles of this ZIP. National protected bands may still apply — or try a nearby major-city ZIP / a larger radius.`,
      });

      updateSpectrum(
        [],
        null,
        null,
        null,
        licenses.filter((l) => l.maxMHz <= 1000)
      );
      return;
    }

    if (!state || !city) {
      els.resultsTitle.textContent = "Location licenses";
      els.resultsSubtitle.textContent = "Enter a ZIP code, or select a state and city.";
      renderEmpty("Need a ZIP or city / state", "Example ZIP: 37203 — or Nashville, TN");
      updateSpectrum([], null, null, null, []);
      return;
    }

    const { matchedCity, licenses: allLicenses, nearbyCities } = collectLicensesForLocation(city, state);
    const licenses = filterLicenses(allLicenses, service).sort((a, b) => {
      if (a.status !== b.status) return a.status === "Avoid" ? -1 : 1;
      return a.minMHz - b.minMHz;
    });

    const stateName = (usStates.find((s) => s.code === state) || {}).name || state;
    setActiveLocation(`${city}, ${state} (${stateName})`, {
      city,
      state,
      matchedCity,
      licenses: allLicenses,
      nearbyCities,
    });

    let geoNote = matchedCity
      ? `Matched seed metro data for ${matchedCity.city}, ${matchedCity.state}.`
      : `No metro-specific seed list for “${city}, ${state}” — showing state + national protected bands.`;

    const geo = await geocodeHint(city, state);
    if (geo) geoNote += ` Located near ${geo.displayName.split(",").slice(0, 3).join(",").trim()}.`;

    els.resultsTitle.textContent = `${licenses.length} frequency${licenses.length === 1 ? "" : "ies"} to avoid / watch`;
    els.resultsSubtitle.textContent = `${geoNote} Verify on FCC ULS before use.`;
    els.licenseConflictBanner.hidden = true;

    renderLicenseCards(licenses, {
      emptyTitle: "No seeded licenses for this filter",
      emptyDetail: matchedCity
        ? "Try clearing the service filter."
        : `Add a known metro (e.g. Nashville) or check <a href="${ulsSearchUrl(city, state)}" target="_blank" rel="noopener noreferrer">FCC ULS</a> directly.`,
    });

    updateSpectrum(
      [],
      null,
      null,
      null,
      licenses.filter((l) => l.maxMHz <= 1000)
    );
  }

  function runRangeSearch() {
    els.unitCallout.hidden = true;
    const low = parseFrequency(els.rangeLowInput.value);
    const high = parseFrequency(els.rangeHighInput.value);
    const type = els.typeFilterRange.value;
    const rule = els.rangeFitSelect.value;

    if (low == null || high == null) {
      els.resultsTitle.textContent = "Range suggestions";
      els.resultsSubtitle.textContent = "Enter both a low and high frequency in MHz.";
      renderEmpty("Need a low and high mark", "Example: 450.000 to 512.000");
      updateSpectrum([], null, low, high);
      return;
    }

    if (high <= low) {
      els.resultsTitle.textContent = "Range suggestions";
      els.resultsSubtitle.textContent = "High frequency must be greater than low frequency.";
      renderEmpty("Invalid window", "Set high above low — e.g. 136 to 174 for VHF.");
      updateSpectrum([], null, null, null);
      return;
    }

    let matches = models.filter((m) => matchesRangeRule(m, low, high, rule));
    matches = filterByType(matches, type);
    matches = sortByRangeFit(matches, low, high);

    const ruleLabel =
      rule === "covers" ? "fully covering" : rule === "inside" ? "fitting inside" : "overlapping";

    if (activeLocation) {
      renderConflictBanner(
        conflictsWithLicenses(low, high, activeLocation.licenses),
        `Window ${formatRange(low, high)}`
      );
    } else {
      els.licenseConflictBanner.hidden = true;
    }

    els.resultsTitle.textContent = `${matches.length} suggestion${matches.length === 1 ? "" : "s"}`;
    els.resultsSubtitle.textContent = `Manufacturers & models ${ruleLabel} ${formatRange(low, high)}`;
    renderCards(matches, {
      showManufacturerSummary: true,
      rangeLow: low,
      rangeHigh: high,
      emptyTitle: "No models in this window",
      emptyDetail: "Try widening the range, changing the match rule, or clearing the type filter.",
    });
    updateSpectrum(matches.slice(0, 40), null, low, high);
  }

  function runSearch(event) {
    if (event) event.preventDefault();

    if (mode === "frequency") {
      els.unitCallout.hidden = true;
      const mhz = parseFrequency(els.freqInput.value);
      const type = els.typeFilter.value;

      if (mhz == null) {
        els.resultsTitle.textContent = "Suggestions";
        els.resultsSubtitle.textContent = "Enter a valid frequency in MHz.";
        renderEmpty("Need a frequency", "Example: 572.000");
        updateSpectrum([], null);
        return;
      }

      let matches = models.filter((m) => coversFrequency(m, mhz));
      matches = filterByType(matches, type);
      matches = sortByRelevance(matches, mhz);

      if (activeLocation) {
        renderConflictBanner(
          conflictsWithLicenses(mhz, mhz, activeLocation.licenses),
          `${formatMHz(mhz)} MHz`
        );
      } else {
        els.licenseConflictBanner.hidden = true;
      }

      els.resultsTitle.textContent = `${matches.length} match${matches.length === 1 ? "" : "es"}`;
      els.resultsSubtitle.textContent = `Model types covering ${formatMHz(mhz)} MHz`;
      renderCards(matches, {
        showCoverage: true,
        emptyTitle: "No covering bands",
        emptyDetail: `Nothing in the catalog spans ${formatMHz(mhz)} MHz with the current filters.`,
      });
      updateSpectrum(matches, mhz);
      return;
    }

    if (mode === "range") {
      runRangeSearch();
      return;
    }

    if (mode === "location") {
      runLocationSearch();
      return;
    }

    els.licenseConflictBanner.hidden = true;
    const manufacturer = els.manufacturerSelect.value;
    const family = els.modelSelect.value;
    const band = els.bandSelect.value;
    const query = els.modelInput.value.trim();

    let matches = models.filter((m) => {
      if (manufacturer && m.manufacturer !== manufacturer) return false;
      if (family && m.family !== family) return false;
      if (band && m.band !== band) return false;
      return matchesQuery(m, query);
    });
    matches = sortByRelevance(matches, null);

    const selectedUnit = updateUnitCallout(matches);

    if (selectedUnit) {
      els.resultsTitle.textContent = "Unit frequency range";
      els.resultsSubtitle.textContent = `${selectedUnit.manufacturer} ${selectedUnit.family} band ${selectedUnit.band}`;
      if (activeLocation) {
        renderConflictBanner(
          conflictsWithLicenses(selectedUnit.minMHz, selectedUnit.maxMHz, activeLocation.licenses),
          `${selectedUnit.family} ${selectedUnit.band}`
        );
      }
    } else if (manufacturer || family || band || query) {
      els.resultsTitle.textContent = `${matches.length} result${matches.length === 1 ? "" : "s"}`;
      const parts = [manufacturer, family, band ? `band ${band}` : "", query ? `“${query}”` : ""].filter(
        Boolean
      );
      els.resultsSubtitle.textContent = `Looking up ${parts.join(" · ")}`;
    } else {
      els.resultsTitle.textContent = "Catalog";
      els.resultsSubtitle.textContent = "Pick a manufacturer, model, and band — or browse the full list.";
    }

    renderCards(matches, {
      selectedId: selectedUnit ? selectedUnit.id : null,
      emptyTitle: "No units found",
      emptyDetail: "Try another manufacturer, model, or band nomenclature.",
    });
    updateSpectrum(matches.slice(0, 24), null);
  }

  function clearSearch() {
    els.freqInput.value = "";
    els.rangeLowInput.value = "";
    els.rangeHighInput.value = "";
    els.rangeFitSelect.value = "overlap";
    els.modelInput.value = "";
    els.typeFilter.value = "all";
    els.typeFilterRange.value = "all";
    els.licenseServiceFilter.value = "all";
    els.manufacturerSelect.value = "";
    if (mode === "location") {
      // keep state/city unless fully clearing elsewhere
    } else {
      // no-op
    }
    refreshModelOptions();
    els.unitCallout.hidden = true;
    els.manufacturerSummary.hidden = true;
    els.manufacturerSummary.innerHTML = "";
    els.licenseConflictBanner.hidden = true;
    selectedModelId = null;
    hideModelDetail();
    els.resultsTitle.textContent = "Suggestions";
    els.resultsSubtitle.textContent = "Search a frequency, range, location, or manufacturer / model / band.";
    els.results.innerHTML = "";
    els.spectrum.hidden = true;
    lastSpectrumArgs = null;
    spectrumZoom = null;
    hiddenServiceTypes.clear();
    lastToggleKeys = [];
    syncZoomControls();
    renderScanWaveform(null);
    if (scansVisible()) refreshSpectrumFromCache();
    if (mode === "frequency") els.freqInput.focus();
    else if (mode === "range") els.rangeLowInput.focus();
    else if (mode === "location") {
      els.cityInput.value = "";
      els.zipInput.value = "";
      els.stateSelect.value = "";
      clearActiveLocation();
      refreshCitySuggestions();
      els.zipInput.focus();
    } else {
      els.manufacturerSelect.focus();
      runSearch();
    }
  }

  els.modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => setMode(btn.dataset.mode));
  });

  els.form.addEventListener("submit", runSearch);
  els.clearBtn.addEventListener("click", clearSearch);
  els.clearLocationBtn.addEventListener("click", () => {
    clearActiveLocation();
    if (mode === "location") runSearch();
    else runSearch();
  });

  els.manufacturerSelect.addEventListener("change", () => {
    refreshModelOptions();
    runSearch();
  });
  els.modelSelect.addEventListener("change", () => {
    refreshBandOptions();
    runSearch();
  });
  els.bandSelect.addEventListener("change", runSearch);

  els.stateSelect.addEventListener("change", () => {
    refreshCitySuggestions();
    runSearch();
  });
  els.licenseServiceFilter.addEventListener("change", runSearch);

  if (els.manufacturerSummary) {
    els.manufacturerSummary.addEventListener("click", (event) => {
      const toggle = event.target.closest("[data-toggle-service]");
      if (toggle) {
        event.preventDefault();
        toggleServiceVisibility(toggle.getAttribute("data-toggle-service"));
        return;
      }
      const bulk = event.target.closest("[data-service-visibility]");
      if (bulk) {
        event.preventDefault();
        setAllServiceVisibility(bulk.getAttribute("data-service-visibility") === "all");
      }
    });
  }

  if (els.results) {
    els.results.addEventListener("click", (event) => {
      const card = event.target.closest("[data-model-id]");
      if (!card || !els.results.contains(card)) return;
      openModelDetail(card.getAttribute("data-model-id"));
    });
    els.results.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const card = event.target.closest("[data-model-id]");
      if (!card || !els.results.contains(card)) return;
      event.preventDefault();
      openModelDetail(card.getAttribute("data-model-id"));
    });
  }

  if (els.modelDetail) {
    els.modelDetail.addEventListener("click", (event) => {
      if (event.target.closest("#model-detail-back")) {
        event.preventDefault();
        closeModelDetail();
        return;
      }
      const bandTarget = event.target.closest("[data-model-id]");
      if (!bandTarget || !els.modelDetail.contains(bandTarget)) return;
      const id = bandTarget.getAttribute("data-model-id");
      if (id && id !== selectedModelId) openModelDetail(id);
    });
    els.modelDetail.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const bandTarget = event.target.closest("tr[data-model-id]");
      if (!bandTarget || !els.modelDetail.contains(bandTarget)) return;
      event.preventDefault();
      const id = bandTarget.getAttribute("data-model-id");
      if (id) openModelDetail(id);
    });
  }

  let frame = 0;
  const scheduleSearch = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => runSearch());
  };

  els.freqInput.addEventListener("input", scheduleSearch);
  els.rangeLowInput.addEventListener("input", scheduleSearch);
  els.rangeHighInput.addEventListener("input", scheduleSearch);
  els.rangeFitSelect.addEventListener("change", scheduleSearch);
  els.typeFilterRange.addEventListener("change", scheduleSearch);
  els.modelInput.addEventListener("input", scheduleSearch);
  els.typeFilter.addEventListener("change", scheduleSearch);
  els.cityInput.addEventListener("input", scheduleSearch);
  els.cityInput.addEventListener("change", scheduleSearch);
  els.zipInput.addEventListener("input", scheduleSearch);
  els.zipInput.addEventListener("change", scheduleSearch);
  if (els.radiusSelect) {
    els.radiusSelect.addEventListener("change", () => {
      if (els.hint && mode === "location") els.hint.textContent = modeHint("location");
      scheduleSearch();
    });
  }

  if (els.showScansCheckbox) {
    els.showScansCheckbox.addEventListener("change", () => {
      syncScanControls();
      refreshSpectrumFromCache();
    });
  }
  if (els.scanSelect) {
    els.scanSelect.addEventListener("change", () => refreshSpectrumFromCache());
  }
  if (els.showNationalAllocCheckbox) {
    els.showNationalAllocCheckbox.addEventListener("change", () => refreshSpectrumFromCache());
  }
  if (els.showLicensedTransmitCheckbox) {
    els.showLicensedTransmitCheckbox.addEventListener("change", () => refreshSpectrumFromCache());
  }

  // Event delegation so zoom / pop-out keep working even if nodes move
  document.addEventListener("click", (event) => {
    const actionEl = event.target.closest("[data-spectrum-action]");
    if (!actionEl) return;
    if (actionEl.disabled) return;
    event.preventDefault();
    handleSpectrumAction(actionEl.getAttribute("data-spectrum-action"));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && spectrumPoppedOut) {
      event.preventDefault();
      closeSpectrumWindow();
    }
  });

  if (els.spectrumWindowChrome && els.spectrumWindow) {
    els.spectrumWindowChrome.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      if (event.target.closest("button")) return;
      const rect = els.spectrumWindow.getBoundingClientRect();
      spectrumWindowDrag = {
        pointerId: event.pointerId,
        offsetX: event.clientX - rect.left,
        offsetY: event.clientY - rect.top,
      };
      els.spectrumWindow.style.transform = "none";
      els.spectrumWindow.style.left = `${rect.left}px`;
      els.spectrumWindow.style.top = `${rect.top}px`;
      els.spectrumWindowChrome.setPointerCapture(event.pointerId);
      els.spectrumWindow.classList.add("is-dragging");
    });

    els.spectrumWindowChrome.addEventListener("pointermove", (event) => {
      if (!spectrumWindowDrag || event.pointerId !== spectrumWindowDrag.pointerId) return;
      const maxLeft = Math.max(12, window.innerWidth - els.spectrumWindow.offsetWidth - 12);
      const maxTop = Math.max(12, window.innerHeight - 64);
      const left = Math.min(maxLeft, Math.max(12, event.clientX - spectrumWindowDrag.offsetX));
      const top = Math.min(maxTop, Math.max(12, event.clientY - spectrumWindowDrag.offsetY));
      els.spectrumWindow.style.left = `${left}px`;
      els.spectrumWindow.style.top = `${top}px`;
    });

    const endWindowDrag = (event) => {
      if (!spectrumWindowDrag || event.pointerId !== spectrumWindowDrag.pointerId) return;
      spectrumWindowDrag = null;
      els.spectrumWindow.classList.remove("is-dragging");
    };
    els.spectrumWindowChrome.addEventListener("pointerup", endWindowDrag);
    els.spectrumWindowChrome.addEventListener("pointercancel", endWindowDrag);
  }

  if (els.spectrumTrack) {
    const hideMarquee = () => {
      spectrumMarquee = null;
      if (els.spectrumMarquee) els.spectrumMarquee.hidden = true;
      els.spectrumTrack.classList.remove("is-selecting");
    };

    const updateMarqueeVisual = (clientX) => {
      if (!spectrumMarquee || !els.spectrumMarquee) return;
      const rect = els.spectrumTrack.getBoundingClientRect();
      if (rect.width <= 0) return;
      const x0 = Math.min(spectrumMarquee.startX, clientX);
      const x1 = Math.max(spectrumMarquee.startX, clientX);
      const left = ((x0 - rect.left) / rect.width) * 100;
      const width = ((x1 - x0) / rect.width) * 100;
      els.spectrumMarquee.hidden = false;
      els.spectrumMarquee.style.left = `${Math.max(0, left)}%`;
      els.spectrumMarquee.style.width = `${Math.min(100 - left, Math.max(width, 0.2))}%`;
    };

    const showCursorReadout = (clientX) => {
      if (!els.spectrumCursorReadout || els.spectrum.hidden) return;
      const mhz = mhzFromSpectrumPointer(clientX);
      if (mhz == null) {
        els.spectrumCursorReadout.hidden = true;
        return;
      }
      const rect = els.spectrumTrack.getBoundingClientRect();
      const pct = ((clientX - rect.left) / rect.width) * 100;
      els.spectrumCursorReadout.hidden = false;
      els.spectrumCursorReadout.textContent = `${formatMHz(mhz)} MHz`;
      els.spectrumCursorReadout.style.left = `${Math.min(92, Math.max(8, pct))}%`;
    };

    els.spectrumTrack.addEventListener(
      "wheel",
      (event) => {
        if (els.spectrum.hidden) return;
        event.preventDefault();
        const center = mhzFromSpectrumPointer(event.clientX);
        const factor = event.deltaY < 0 ? 0.72 : 1.35;
        zoomSpectrum(factor, center);
      },
      { passive: false }
    );

    els.spectrumTrack.addEventListener("pointerdown", (event) => {
      if (els.spectrum.hidden) return;
      if (event.button !== 0) return;
      if (event.target.closest("button")) return;

      // Shift+drag always selects a zoom range; otherwise pan when zoomed, select when not
      const selectMode = event.shiftKey || !spectrumZoom;
      if (selectMode) {
        spectrumPan = null;
        spectrumMarquee = {
          pointerId: event.pointerId,
          startX: event.clientX,
          startMhz: mhzFromSpectrumPointer(event.clientX),
        };
        els.spectrumTrack.classList.add("is-selecting");
        els.spectrumTrack.setPointerCapture(event.pointerId);
        updateMarqueeVisual(event.clientX);
        event.preventDefault();
        return;
      }

      spectrumPan = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startMin: spectrumZoom.min,
        startMax: spectrumZoom.max,
      };
      els.spectrumTrack.classList.add("is-panning");
      els.spectrumTrack.setPointerCapture(event.pointerId);
    });

    els.spectrumTrack.addEventListener("pointermove", (event) => {
      if (spectrumMarquee && event.pointerId === spectrumMarquee.pointerId) {
        updateMarqueeVisual(event.clientX);
        showCursorReadout(event.clientX);
        return;
      }
      if (spectrumPan && event.pointerId === spectrumPan.pointerId) {
        const rect = els.spectrumTrack.getBoundingClientRect();
        if (rect.width <= 0) return;
        const span = spectrumPan.startMax - spectrumPan.startMin;
        const deltaMhz = ((event.clientX - spectrumPan.startX) / rect.width) * span;
        let min = spectrumPan.startMin - deltaMhz;
        let max = spectrumPan.startMax - deltaMhz;
        if (min < spectrumBase.min) {
          max += spectrumBase.min - min;
          min = spectrumBase.min;
        }
        if (max > spectrumBase.max) {
          min -= max - spectrumBase.max;
          max = spectrumBase.max;
        }
        spectrumZoom = { min, max };
        refreshSpectrumFromCache();
        return;
      }
      showCursorReadout(event.clientX);
    });

    const endTrackPointer = (event) => {
      if (spectrumMarquee && event.pointerId === spectrumMarquee.pointerId) {
        const startMhz = spectrumMarquee.startMhz;
        const endMhz = mhzFromSpectrumPointer(event.clientX);
        const dx = Math.abs(event.clientX - spectrumMarquee.startX);
        hideMarquee();
        if (startMhz != null && endMhz != null && dx >= 12) {
          const lo = Math.min(startMhz, endMhz);
          const hi = Math.max(startMhz, endMhz);
          if (hi - lo >= MIN_ZOOM_SPAN_MHZ * 0.5) {
            setSpectrumZoom(lo, hi);
          }
        }
        return;
      }
      if (!spectrumPan || event.pointerId !== spectrumPan.pointerId) return;
      spectrumPan = null;
      els.spectrumTrack.classList.remove("is-panning");
      syncZoomControls();
    };
    els.spectrumTrack.addEventListener("pointerup", endTrackPointer);
    els.spectrumTrack.addEventListener("pointercancel", endTrackPointer);

    els.spectrumTrack.addEventListener("pointerleave", () => {
      if (!spectrumMarquee && !spectrumPan && els.spectrumCursorReadout) {
        els.spectrumCursorReadout.hidden = true;
      }
    });

    els.spectrumTrack.addEventListener("dblclick", (event) => {
      if (els.spectrum.hidden) return;
      event.preventDefault();
      const center = mhzFromSpectrumPointer(event.clientX);
      zoomSpectrum(0.45, center);
    });

    els.spectrumTrack.addEventListener("keydown", (event) => {
      if (els.spectrum.hidden) return;
      if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        zoomSpectrum(0.55);
      } else if (event.key === "-" || event.key === "_") {
        event.preventDefault();
        zoomSpectrum(1.8);
      } else if (event.key === "0") {
        event.preventDefault();
        resetSpectrumZoom();
      } else if (event.key === "Escape" && spectrumZoom) {
        event.preventDefault();
        resetSpectrumZoom();
      } else if (spectrumZoom && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
        event.preventDefault();
        const span = spectrumZoom.max - spectrumZoom.min;
        const step = span * (event.shiftKey ? 0.35 : 0.15) * (event.key === "ArrowLeft" ? -1 : 1);
        setSpectrumZoom(spectrumZoom.min + step, spectrumZoom.max + step);
      }
    });
  }

  syncZoomControls();
  syncSpectrumPopoutUi();

  populateStates();
  refreshCitySuggestions();
  populateManufacturers();
  refreshModelOptions();
  populateScanSelect();
  setMode(startMode);
})();
