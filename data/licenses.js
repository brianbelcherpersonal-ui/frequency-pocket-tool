/**
 * Seed location license index for coordination planning.
 * Not a live ULS dump — representative avoid frequencies by metro / state / national.
 * Always verify against FCC ULS before deployment.
 */
window.US_STATES = [
  { code: "AL", name: "Alabama" }, { code: "AK", name: "Alaska" }, { code: "AZ", name: "Arizona" },
  { code: "AR", name: "Arkansas" }, { code: "CA", name: "California" }, { code: "CO", name: "Colorado" },
  { code: "CT", name: "Connecticut" }, { code: "DE", name: "Delaware" }, { code: "DC", name: "District of Columbia" },
  { code: "FL", name: "Florida" }, { code: "GA", name: "Georgia" }, { code: "HI", name: "Hawaii" },
  { code: "ID", name: "Idaho" }, { code: "IL", name: "Illinois" }, { code: "IN", name: "Indiana" },
  { code: "IA", name: "Iowa" }, { code: "KS", name: "Kansas" }, { code: "KY", name: "Kentucky" },
  { code: "LA", name: "Louisiana" }, { code: "ME", name: "Maine" }, { code: "MD", name: "Maryland" },
  { code: "MA", name: "Massachusetts" }, { code: "MI", name: "Michigan" }, { code: "MN", name: "Minnesota" },
  { code: "MS", name: "Mississippi" }, { code: "MO", name: "Missouri" }, { code: "MT", name: "Montana" },
  { code: "NE", name: "Nebraska" }, { code: "NV", name: "Nevada" }, { code: "NH", name: "New Hampshire" },
  { code: "NJ", name: "New Jersey" }, { code: "NM", name: "New Mexico" }, { code: "NY", name: "New York" },
  { code: "NC", name: "North Carolina" }, { code: "ND", name: "North Dakota" }, { code: "OH", name: "Ohio" },
  { code: "OK", name: "Oklahoma" }, { code: "OR", name: "Oregon" }, { code: "PA", name: "Pennsylvania" },
  { code: "RI", name: "Rhode Island" }, { code: "SC", name: "South Carolina" }, { code: "SD", name: "South Dakota" },
  { code: "TN", name: "Tennessee" }, { code: "TX", name: "Texas" }, { code: "UT", name: "Utah" },
  { code: "VT", name: "Vermont" }, { code: "VA", name: "Virginia" }, { code: "WA", name: "Washington" },
  { code: "WV", name: "West Virginia" }, { code: "WI", name: "Wisconsin" }, { code: "WY", name: "Wyoming" },
];

/** Convert US broadcast TV RF channel to occupied MHz window (6 MHz). */
function tvChannelRange(channel) {
  if (channel >= 2 && channel <= 4) return { minMHz: 54 + (channel - 2) * 6, maxMHz: 60 + (channel - 2) * 6 };
  if (channel === 5 || channel === 6) return { minMHz: 76 + (channel - 5) * 6, maxMHz: 82 + (channel - 5) * 6 };
  if (channel >= 7 && channel <= 13) return { minMHz: 174 + (channel - 7) * 6, maxMHz: 180 + (channel - 7) * 6 };
  if (channel >= 14 && channel <= 36) return { minMHz: 470 + (channel - 14) * 6, maxMHz: 476 + (channel - 14) * 6 };
  return null;
}

function tvLicense(cityKey, callsign, channel, licensee, notes) {
  const range = tvChannelRange(channel);
  return {
    id: `${cityKey}-${callsign.toLowerCase()}`,
    service: "Broadcast TV",
    licensee: licensee,
    callsign: callsign,
    minMHz: range.minMHz,
    maxMHz: range.maxMHz,
    status: "Avoid",
    notes: notes || `RF channel ${channel} (6 MHz occupied)`,
  };
}

window.LICENSE_DATA = {
  national: [
    { id: "nat-airband", service: "Aviation", licensee: "National protected", callsign: "—", minMHz: 118.0, maxMHz: 137.0, status: "Avoid", notes: "Civil airband — do not use for entertainment wireless" },
    { id: "nat-marine-distress", service: "Marine", licensee: "National protected", callsign: "—", minMHz: 156.8, maxMHz: 156.8, status: "Avoid", notes: "Channel 16 distress / calling" },
    { id: "nat-noaa", service: "Weather", licensee: "NOAA", callsign: "—", minMHz: 162.4, maxMHz: 162.55, status: "Avoid", notes: "NOAA weather radio" },
    { id: "nat-gps-l1", service: "RNSS", licensee: "National protected", callsign: "—", minMHz: 1575.42, maxMHz: 1575.42, status: "Avoid", notes: "GPS L1 — keep clear of strong transmitters nearby" },
    { id: "nat-ism-guard", service: "ISM caution", licensee: "National shared", callsign: "—", minMHz: 2400.0, maxMHz: 2483.5, status: "Caution", notes: "Crowded 2.4 GHz ISM — coordinate carefully" },
    { id: "nat-unii-dfs", service: "UNII / DFS", licensee: "National shared", callsign: "—", minMHz: 5250.0, maxMHz: 5725.0, status: "Caution", notes: "DFS radar bands — dynamic restrictions possible" },
  ],

  byState: {
    TN: [
      { id: "tn-ps-700", service: "Public Safety", licensee: "TN statewide / regional PS", callsign: "—", minMHz: 769.0, maxMHz: 775.0, status: "Avoid", notes: "700 MHz public safety block (representative)" },
      { id: "tn-ps-800", service: "Public Safety", licensee: "TN statewide / regional PS", callsign: "—", minMHz: 851.0, maxMHz: 861.0, status: "Avoid", notes: "800 MHz public safety (representative)" },
    ],
    GA: [
      { id: "ga-ps-700", service: "Public Safety", licensee: "GA public safety", callsign: "—", minMHz: 769.0, maxMHz: 775.0, status: "Avoid", notes: "700 MHz public safety block (representative)" },
    ],
    TX: [
      { id: "tx-ps-700", service: "Public Safety", licensee: "TX public safety", callsign: "—", minMHz: 769.0, maxMHz: 775.0, status: "Avoid", notes: "700 MHz public safety block (representative)" },
    ],
    CA: [
      { id: "ca-ps-700", service: "Public Safety", licensee: "CA public safety", callsign: "—", minMHz: 769.0, maxMHz: 775.0, status: "Avoid", notes: "700 MHz public safety block (representative)" },
    ],
    NY: [
      { id: "ny-ps-700", service: "Public Safety", licensee: "NY public safety", callsign: "—", minMHz: 769.0, maxMHz: 775.0, status: "Avoid", notes: "700 MHz public safety block (representative)" },
    ],
  },

  cities: [
    {
      city: "Nashville",
      state: "TN",
      aliases: ["Nashville-Davidson", "Music City"],
      lat: 36.1627,
      lon: -86.7816,
      licenses: [
        tvLicense("nash", "WSMV", 10, "Meredith / local TV", "VHF high TV — avoid occupied channel"),
        tvLicense("nash", "WTVF", 5, "Scripps / local TV", "VHF TV"),
        tvLicense("nash", "WKRN", 27, "Nexstar / local TV", "UHF TV RF 27"),
        tvLicense("nash", "WNPT", 8, "Nashville Public TV", "VHF TV"),
        tvLicense("nash", "WZTV", 20, "Sinclair / local TV", "UHF TV RF 20"),
        { id: "nash-lm-451", service: "Land Mobile", licensee: "Business / industrial (seed)", callsign: "—", minMHz: 451.0, maxMHz: 454.0, status: "Avoid", notes: "Dense UHF business pairs — verify ULS before use" },
        { id: "nash-lm-460", service: "Land Mobile", licensee: "Business / industrial (seed)", callsign: "—", minMHz: 460.0, maxMHz: 465.0, status: "Avoid", notes: "Common UHF land-mobile activity" },
        { id: "nash-ps-800", service: "Public Safety", licensee: "Metro Nashville / Davidson Co.", callsign: "—", minMHz: 851.0, maxMHz: 860.0, status: "Avoid", notes: "Local public safety 800 MHz (representative)" },
        { id: "nash-studio", service: "BAS / Part 74", licensee: "Studio / venue wireless (seed)", callsign: "—", minMHz: 944.0, maxMHz: 952.0, status: "Caution", notes: "Studio-transmitter / aural BAS neighborhood" },
      ],
    },
    {
      city: "Memphis",
      state: "TN",
      lat: 35.1495,
      lon: -90.049,
      licenses: [
        tvLicense("mem", "WMC", 5, "Local TV", "VHF TV"),
        tvLicense("mem", "WREG", 28, "Local TV", "UHF TV"),
        tvLicense("mem", "WHBQ", 13, "Local TV", "VHF TV"),
        { id: "mem-lm-460", service: "Land Mobile", licensee: "Business / industrial (seed)", callsign: "—", minMHz: 460.0, maxMHz: 465.0, status: "Avoid", notes: "UHF land-mobile activity" },
        { id: "mem-ps-800", service: "Public Safety", licensee: "Shelby County / Memphis PS", callsign: "—", minMHz: 851.0, maxMHz: 860.0, status: "Avoid", notes: "Public safety 800 MHz (representative)" },
      ],
    },
    {
      city: "Knoxville",
      state: "TN",
      lat: 35.9606,
      lon: -83.9207,
      licenses: [
        tvLicense("knox", "WBIR", 10, "Local TV", "VHF TV"),
        tvLicense("knox", "WATE", 26, "Local TV", "UHF TV"),
        { id: "knox-lm-451", service: "Land Mobile", licensee: "Business (seed)", callsign: "—", minMHz: 451.0, maxMHz: 454.0, status: "Avoid", notes: "UHF business pairs" },
      ],
    },
    {
      city: "Atlanta",
      state: "GA",
      lat: 33.749,
      lon: -84.388,
      licenses: [
        tvLicense("atl", "WSB", 32, "Local TV", "UHF TV"),
        tvLicense("atl", "WAGA", 27, "Local TV", "UHF TV"),
        tvLicense("atl", "WGCL", 19, "Local TV", "UHF TV"),
        { id: "atl-lm-460", service: "Land Mobile", licensee: "Business / industrial (seed)", callsign: "—", minMHz: 460.0, maxMHz: 470.0, status: "Avoid", notes: "Heavy UHF land-mobile market" },
        { id: "atl-ps-800", service: "Public Safety", licensee: "Atlanta metro PS", callsign: "—", minMHz: 851.0, maxMHz: 861.0, status: "Avoid", notes: "Public safety 800 MHz" },
      ],
    },
    {
      city: "Chicago",
      state: "IL",
      lat: 41.8781,
      lon: -87.6298,
      licenses: [
        tvLicense("chi", "WLS", 22, "Local TV", "UHF TV"),
        tvLicense("chi", "WMAQ", 33, "Local TV", "UHF TV"),
        tvLicense("chi", "WBBM", 12, "Local TV", "VHF TV"),
        { id: "chi-lm-470", service: "Land Mobile", licensee: "Business / industrial (seed)", callsign: "—", minMHz: 470.0, maxMHz: 488.0, status: "Avoid", notes: "T-band / dense UHF activity — verify carefully" },
        { id: "chi-ps-800", service: "Public Safety", licensee: "Chicago metro PS", callsign: "—", minMHz: 851.0, maxMHz: 861.0, status: "Avoid", notes: "Public safety 800 MHz" },
      ],
    },
    {
      city: "New York",
      state: "NY",
      aliases: ["New York City", "NYC", "Manhattan"],
      lat: 40.7128,
      lon: -74.006,
      licenses: [
        tvLicense("nyc", "WCBS", 22, "Local TV", "UHF TV"),
        tvLicense("nyc", "WNBC", 35, "Local TV", "UHF TV"),
        tvLicense("nyc", "WNYW", 27, "Local TV", "UHF TV"),
        { id: "nyc-lm-470", service: "Land Mobile", licensee: "Business / industrial (seed)", callsign: "—", minMHz: 470.0, maxMHz: 488.0, status: "Avoid", notes: "Extremely dense UHF / T-band environment" },
        { id: "nyc-ps-800", service: "Public Safety", licensee: "NYC metro PS", callsign: "—", minMHz: 851.0, maxMHz: 861.0, status: "Avoid", notes: "Public safety 800 MHz" },
      ],
    },
    {
      city: "Los Angeles",
      state: "CA",
      aliases: ["LA", "L.A."],
      lat: 34.0522,
      lon: -118.2437,
      licenses: [
        tvLicense("la", "KCBS", 31, "Local TV", "UHF TV"),
        tvLicense("la", "KNBC", 36, "Local TV", "UHF TV"),
        tvLicense("la", "KABC", 7, "Local TV", "VHF TV"),
        { id: "la-lm-460", service: "Land Mobile", licensee: "Business / industrial (seed)", callsign: "—", minMHz: 460.0, maxMHz: 470.0, status: "Avoid", notes: "Dense UHF land-mobile" },
        { id: "la-ps-800", service: "Public Safety", licensee: "LA metro PS", callsign: "—", minMHz: 851.0, maxMHz: 861.0, status: "Avoid", notes: "Public safety 800 MHz" },
      ],
    },
    {
      city: "Dallas",
      state: "TX",
      aliases: ["Dallas-Fort Worth", "DFW"],
      lat: 32.7767,
      lon: -96.797,
      licenses: [
        tvLicense("dal", "WFAA", 8, "Local TV", "VHF TV"),
        tvLicense("dal", "KDFW", 35, "Local TV", "UHF TV"),
        tvLicense("dal", "KXAS", 24, "Local TV", "UHF TV"),
        { id: "dal-lm-451", service: "Land Mobile", licensee: "Business (seed)", callsign: "—", minMHz: 451.0, maxMHz: 454.0, status: "Avoid", notes: "UHF business pairs" },
        { id: "dal-ps-800", service: "Public Safety", licensee: "DFW metro PS", callsign: "—", minMHz: 851.0, maxMHz: 861.0, status: "Avoid", notes: "Public safety 800 MHz" },
      ],
    },
    {
      city: "Houston",
      state: "TX",
      lat: 29.7604,
      lon: -95.3698,
      licenses: [
        tvLicense("hou", "KPRC", 35, "Local TV", "UHF TV"),
        tvLicense("hou", "KHOU", 11, "Local TV", "VHF TV"),
        { id: "hou-lm-460", service: "Land Mobile", licensee: "Business (seed)", callsign: "—", minMHz: 460.0, maxMHz: 465.0, status: "Avoid", notes: "UHF land-mobile" },
      ],
    },
    {
      city: "Denver",
      state: "CO",
      lat: 39.7392,
      lon: -104.9903,
      licenses: [
        tvLicense("den", "KUSA", 9, "Local TV", "VHF TV"),
        tvLicense("den", "KMGH", 7, "Local TV", "VHF TV"),
        { id: "den-lm-451", service: "Land Mobile", licensee: "Business (seed)", callsign: "—", minMHz: 451.0, maxMHz: 454.0, status: "Avoid", notes: "UHF business pairs" },
      ],
    },
    {
      city: "Miami",
      state: "FL",
      lat: 25.7617,
      lon: -80.1918,
      licenses: [
        tvLicense("mia", "WSVN", 7, "Local TV", "VHF TV"),
        tvLicense("mia", "WFOR", 22, "Local TV", "UHF TV"),
        { id: "mia-lm-460", service: "Land Mobile", licensee: "Business (seed)", callsign: "—", minMHz: 460.0, maxMHz: 465.0, status: "Avoid", notes: "UHF land-mobile" },
      ],
    },
    {
      city: "Seattle",
      state: "WA",
      lat: 47.6062,
      lon: -122.3321,
      licenses: [
        tvLicense("sea", "KING", 25, "Local TV", "UHF TV (verify current RF channel)"),
        tvLicense("sea", "KOMO", 30, "Local TV", "UHF TV (verify current RF channel)"),
        { id: "sea-lm-451", service: "Land Mobile", licensee: "Business (seed)", callsign: "—", minMHz: 451.0, maxMHz: 454.0, status: "Avoid", notes: "UHF business pairs" },
      ],
    },
    {
      city: "Boston",
      state: "MA",
      lat: 42.3601,
      lon: -71.0589,
      licenses: [
        tvLicense("bos", "WBZ", 20, "Local TV", "UHF TV"),
        tvLicense("bos", "WCVB", 20, "Local TV", "Shared / verify RF assignment"),
        { id: "bos-lm-470", service: "Land Mobile", licensee: "Business (seed)", callsign: "—", minMHz: 470.0, maxMHz: 476.0, status: "Avoid", notes: "UHF / T-band neighborhood" },
      ],
    },
    {
      city: "Las Vegas",
      state: "NV",
      lat: 36.1699,
      lon: -115.1398,
      licenses: [
        tvLicense("vegas", "KSNV", 15, "Local TV", "UHF TV"),
        tvLicense("vegas", "KLAS", 7, "Local TV", "VHF TV"),
        { id: "vegas-lm-460", service: "Land Mobile", licensee: "Hospitality / business (seed)", callsign: "—", minMHz: 460.0, maxMHz: 470.0, status: "Avoid", notes: "Heavy venue / hospitality radio use" },
        { id: "vegas-event", service: "Part 74 / Event", licensee: "Show / production (seed)", callsign: "—", minMHz: 470.0, maxMHz: 608.0, status: "Caution", notes: "High wireless-mic density — coordinate aggressively" },
      ],
    },
    {
      city: "Austin",
      state: "TX",
      lat: 30.2672,
      lon: -97.7431,
      licenses: [
        tvLicense("aus", "KXAN", 21, "Local TV", "UHF TV"),
        tvLicense("aus", "KTBC", 7, "Local TV", "VHF TV"),
        { id: "aus-lm-451", service: "Land Mobile", licensee: "Business (seed)", callsign: "—", minMHz: 451.0, maxMHz: 454.0, status: "Avoid", notes: "UHF business pairs" },
      ],
    },
    {
      city: "New Orleans",
      state: "LA",
      lat: 29.9511,
      lon: -90.0715,
      licenses: [
        tvLicense("nola", "WWL", 27, "Local TV", "UHF TV"),
        tvLicense("nola", "WDSU", 6, "Local TV", "VHF TV"),
        { id: "nola-lm-460", service: "Land Mobile", licensee: "Business (seed)", callsign: "—", minMHz: 460.0, maxMHz: 465.0, status: "Avoid", notes: "UHF land-mobile" },
      ],
    },
  ],
};

// Fix Seattle channel 48 if out of ATSC 3.0 post-repack range helper — clamp invalid TV helper
(function fixInvalidTv() {
  window.LICENSE_DATA.cities.forEach((city) => {
    city.licenses = city.licenses.filter((lic) => Number.isFinite(lic.minMHz) && Number.isFinite(lic.maxMHz));
  });
})();
