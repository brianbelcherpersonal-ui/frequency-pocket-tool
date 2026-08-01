/**
 * US ZIP centroids used for 25-mile radius license lookups.
 * Seed set around catalog metros + common nearby ZIPs (approx).
 * Live geocode (Nominatim) is attempted first when online.
 */
window.ZIP_CENTROIDS = {
  // Nashville / Middle TN
  "37027": { lat: 35.956, lon: -86.823, city: "Brentwood", state: "TN" },
  "37064": { lat: 35.925, lon: -86.869, city: "Franklin", state: "TN" },
  "37067": { lat: 35.933, lon: -86.82, city: "Franklin", state: "TN" },
  "37115": { lat: 36.25, lon: -86.72, city: "Madison", state: "TN" },
  "37129": { lat: 35.85, lon: -86.39, city: "Murfreesboro", state: "TN" },
  "37130": { lat: 35.846, lon: -86.39, city: "Murfreesboro", state: "TN" },
  "37201": { lat: 36.167, lon: -86.778, city: "Nashville", state: "TN" },
  "37203": { lat: 36.152, lon: -86.79, city: "Nashville", state: "TN" },
  "37204": { lat: 36.12, lon: -86.777, city: "Nashville", state: "TN" },
  "37205": { lat: 36.115, lon: -86.87, city: "Nashville", state: "TN" },
  "37206": { lat: 36.18, lon: -86.74, city: "Nashville", state: "TN" },
  "37207": { lat: 36.22, lon: -86.77, city: "Nashville", state: "TN" },
  "37208": { lat: 36.18, lon: -86.81, city: "Nashville", state: "TN" },
  "37209": { lat: 36.155, lon: -86.87, city: "Nashville", state: "TN" },
  "37210": { lat: 36.14, lon: -86.74, city: "Nashville", state: "TN" },
  "37211": { lat: 36.07, lon: -86.72, city: "Nashville", state: "TN" },
  "37212": { lat: 36.135, lon: -86.8, city: "Nashville", state: "TN" },
  "37214": { lat: 36.18, lon: -86.67, city: "Nashville", state: "TN" },
  "37215": { lat: 36.1, lon: -86.82, city: "Nashville", state: "TN" },
  "37216": { lat: 36.21, lon: -86.72, city: "Nashville", state: "TN" },
  "37217": { lat: 36.11, lon: -86.67, city: "Nashville", state: "TN" },
  "37218": { lat: 36.22, lon: -86.88, city: "Nashville", state: "TN" },
  "37219": { lat: 36.165, lon: -86.782, city: "Nashville", state: "TN" },
  "37221": { lat: 36.07, lon: -86.95, city: "Nashville", state: "TN" },
  "37228": { lat: 36.2, lon: -86.81, city: "Nashville", state: "TN" },

  // Memphis
  "38103": { lat: 35.15, lon: -90.05, city: "Memphis", state: "TN" },
  "38104": { lat: 35.13, lon: -90.0, city: "Memphis", state: "TN" },
  "38111": { lat: 35.11, lon: -89.94, city: "Memphis", state: "TN" },
  "38115": { lat: 35.05, lon: -89.87, city: "Memphis", state: "TN" },
  "38117": { lat: 35.1, lon: -89.9, city: "Memphis", state: "TN" },
  "38119": { lat: 35.08, lon: -89.85, city: "Memphis", state: "TN" },

  // Knoxville
  "37902": { lat: 35.965, lon: -83.92, city: "Knoxville", state: "TN" },
  "37909": { lat: 35.95, lon: -84.0, city: "Knoxville", state: "TN" },
  "37919": { lat: 35.92, lon: -84.05, city: "Knoxville", state: "TN" },
  "37920": { lat: 35.9, lon: -83.9, city: "Knoxville", state: "TN" },

  // Atlanta
  "30303": { lat: 33.755, lon: -84.39, city: "Atlanta", state: "GA" },
  "30305": { lat: 33.84, lon: -84.38, city: "Atlanta", state: "GA" },
  "30308": { lat: 33.77, lon: -84.38, city: "Atlanta", state: "GA" },
  "30309": { lat: 33.8, lon: -84.39, city: "Atlanta", state: "GA" },
  "30318": { lat: 33.79, lon: -84.44, city: "Atlanta", state: "GA" },
  "30324": { lat: 33.82, lon: -84.36, city: "Atlanta", state: "GA" },
  "30326": { lat: 33.85, lon: -84.36, city: "Atlanta", state: "GA" },
  "30328": { lat: 33.92, lon: -84.37, city: "Atlanta", state: "GA" },
  "30338": { lat: 33.95, lon: -84.34, city: "Atlanta", state: "GA" },
  "30339": { lat: 33.88, lon: -84.47, city: "Atlanta", state: "GA" },
  "30342": { lat: 33.87, lon: -84.38, city: "Atlanta", state: "GA" },
  "30346": { lat: 33.93, lon: -84.34, city: "Atlanta", state: "GA" },

  // Chicago
  "60601": { lat: 41.886, lon: -87.618, city: "Chicago", state: "IL" },
  "60605": { lat: 41.867, lon: -87.624, city: "Chicago", state: "IL" },
  "60611": { lat: 41.895, lon: -87.622, city: "Chicago", state: "IL" },
  "60614": { lat: 41.922, lon: -87.65, city: "Chicago", state: "IL" },
  "60622": { lat: 41.902, lon: -87.686, city: "Chicago", state: "IL" },
  "60640": { lat: 41.972, lon: -87.66, city: "Chicago", state: "IL" },
  "60654": { lat: 41.888, lon: -87.637, city: "Chicago", state: "IL" },
  "60657": { lat: 41.94, lon: -87.65, city: "Chicago", state: "IL" },

  // NYC
  "10001": { lat: 40.75, lon: -73.997, city: "New York", state: "NY" },
  "10011": { lat: 40.742, lon: -74.0, city: "New York", state: "NY" },
  "10013": { lat: 40.72, lon: -74.005, city: "New York", state: "NY" },
  "10019": { lat: 40.766, lon: -73.985, city: "New York", state: "NY" },
  "10036": { lat: 40.76, lon: -73.99, city: "New York", state: "NY" },
  "11201": { lat: 40.694, lon: -73.99, city: "Brooklyn", state: "NY" },
  "11101": { lat: 40.747, lon: -73.94, city: "Long Island City", state: "NY" },

  // LA
  "90012": { lat: 34.06, lon: -118.24, city: "Los Angeles", state: "CA" },
  "90028": { lat: 34.1, lon: -118.33, city: "Los Angeles", state: "CA" },
  "90036": { lat: 34.07, lon: -118.35, city: "Los Angeles", state: "CA" },
  "90046": { lat: 34.11, lon: -118.37, city: "Los Angeles", state: "CA" },
  "90048": { lat: 34.07, lon: -118.37, city: "Los Angeles", state: "CA" },
  "90069": { lat: 34.09, lon: -118.38, city: "West Hollywood", state: "CA" },
  "90210": { lat: 34.09, lon: -118.41, city: "Beverly Hills", state: "CA" },
  "90291": { lat: 33.99, lon: -118.47, city: "Venice", state: "CA" },
  "91505": { lat: 34.16, lon: -118.34, city: "Burbank", state: "CA" },

  // Dallas
  "75201": { lat: 32.79, lon: -96.8, city: "Dallas", state: "TX" },
  "75204": { lat: 32.8, lon: -96.79, city: "Dallas", state: "TX" },
  "75219": { lat: 32.81, lon: -96.81, city: "Dallas", state: "TX" },
  "75225": { lat: 32.86, lon: -96.79, city: "Dallas", state: "TX" },
  "75230": { lat: 32.9, lon: -96.77, city: "Dallas", state: "TX" },
  "76092": { lat: 32.95, lon: -97.15, city: "Southlake", state: "TX" },

  // Houston
  "77002": { lat: 29.76, lon: -95.37, city: "Houston", state: "TX" },
  "77006": { lat: 29.74, lon: -95.4, city: "Houston", state: "TX" },
  "77019": { lat: 29.75, lon: -95.41, city: "Houston", state: "TX" },
  "77024": { lat: 29.77, lon: -95.51, city: "Houston", state: "TX" },
  "77056": { lat: 29.74, lon: -95.46, city: "Houston", state: "TX" },

  // Denver
  "80202": { lat: 39.75, lon: -104.99, city: "Denver", state: "CO" },
  "80203": { lat: 39.73, lon: -104.98, city: "Denver", state: "CO" },
  "80206": { lat: 39.73, lon: -104.95, city: "Denver", state: "CO" },
  "80209": { lat: 39.71, lon: -104.97, city: "Denver", state: "CO" },
  "80218": { lat: 39.74, lon: -104.97, city: "Denver", state: "CO" },
  "80220": { lat: 39.74, lon: -104.91, city: "Denver", state: "CO" },

  // Miami
  "33130": { lat: 25.77, lon: -80.2, city: "Miami", state: "FL" },
  "33131": { lat: 25.76, lon: -80.19, city: "Miami", state: "FL" },
  "33132": { lat: 25.79, lon: -80.18, city: "Miami", state: "FL" },
  "33139": { lat: 25.79, lon: -80.13, city: "Miami Beach", state: "FL" },
  "33140": { lat: 25.82, lon: -80.13, city: "Miami Beach", state: "FL" },

  // Seattle
  "98101": { lat: 47.61, lon: -122.33, city: "Seattle", state: "WA" },
  "98102": { lat: 47.63, lon: -122.32, city: "Seattle", state: "WA" },
  "98109": { lat: 47.63, lon: -122.35, city: "Seattle", state: "WA" },
  "98121": { lat: 47.61, lon: -122.35, city: "Seattle", state: "WA" },
  "98122": { lat: 47.61, lon: -122.3, city: "Seattle", state: "WA" },

  // Boston
  "02108": { lat: 42.36, lon: -71.06, city: "Boston", state: "MA" },
  "02110": { lat: 42.36, lon: -71.05, city: "Boston", state: "MA" },
  "02114": { lat: 42.36, lon: -71.07, city: "Boston", state: "MA" },
  "02115": { lat: 42.34, lon: -71.09, city: "Boston", state: "MA" },
  "02116": { lat: 42.35, lon: -71.07, city: "Boston", state: "MA" },
  "02210": { lat: 42.35, lon: -71.04, city: "Boston", state: "MA" },

  // Las Vegas
  "89101": { lat: 36.17, lon: -115.14, city: "Las Vegas", state: "NV" },
  "89102": { lat: 36.14, lon: -115.18, city: "Las Vegas", state: "NV" },
  "89109": { lat: 36.12, lon: -115.17, city: "Las Vegas", state: "NV" },
  "89119": { lat: 36.07, lon: -115.15, city: "Las Vegas", state: "NV" },
  "89169": { lat: 36.12, lon: -115.15, city: "Las Vegas", state: "NV" },

  // Austin
  "78701": { lat: 30.27, lon: -97.74, city: "Austin", state: "TX" },
  "78702": { lat: 30.26, lon: -97.71, city: "Austin", state: "TX" },
  "78703": { lat: 30.29, lon: -97.76, city: "Austin", state: "TX" },
  "78704": { lat: 30.24, lon: -97.76, city: "Austin", state: "TX" },
  "78705": { lat: 30.29, lon: -97.74, city: "Austin", state: "TX" },
  "78745": { lat: 30.21, lon: -97.8, city: "Austin", state: "TX" },

  // New Orleans
  "70112": { lat: 29.96, lon: -90.07, city: "New Orleans", state: "LA" },
  "70113": { lat: 29.94, lon: -90.08, city: "New Orleans", state: "LA" },
  "70115": { lat: 29.93, lon: -90.1, city: "New Orleans", state: "LA" },
  "70116": { lat: 29.97, lon: -90.06, city: "New Orleans", state: "LA" },
  "70118": { lat: 29.94, lon: -90.12, city: "New Orleans", state: "LA" },
  "70130": { lat: 29.94, lon: -90.07, city: "New Orleans", state: "LA" },
};
