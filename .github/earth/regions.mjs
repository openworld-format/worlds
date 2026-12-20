// What the Earth's regions and seas are called, what their ground is, and where the cities stand.
// Simplified by hand for a map whose cells are about 500 km across.

/** continent -> region id -> [name, countries, (lon, lat) => whether the place is in it] */
export const REGIONS = {
  "north-america": ["North America", {
    alaska: ["Alaska", ["United States of America"], (x) => x < -130],
    "canadian-arctic": ["The Canadian Arctic", ["Canada"], (x, y) => y > 65],
    "western-canada": ["Western Canada", ["Canada"], (x) => x < -96],
    "eastern-canada": ["Eastern Canada", ["Canada"]],
    "american-west": ["The American West", ["United States of America"], (x) => x < -104],
    "great-plains": ["The Great Plains", ["United States of America"], (x) => x < -91],
    "american-east": ["The American East", ["United States of America"]],
    mexico: ["Mexico", ["Mexico"]],
    "central-america": ["Central America and the Antilles", ["Guatemala", "Belize", "Honduras", "El Salvador", "Nicaragua", "Costa Rica", "Panama", "Cuba", "Jamaica", "Haiti", "Dominican Rep.", "Puerto Rico", "Bahamas"]],
    greenland: ["Greenland", ["Greenland"]],
  }],
  "south-america": ["South America", {
    orinoco: ["The Orinoco and the Guianas", ["Colombia", "Venezuela", "Guyana", "Suriname"]],
    andes: ["The High Andes", ["Ecuador", "Peru", "Bolivia"]],
    amazonia: ["Amazonia", ["Brazil"], (x, y) => y > -13 && x < -47],
    "eastern-brazil": ["Eastern Brazil", ["Brazil"]],
    patagonia: ["Patagonia", ["Argentina", "Chile", "Falkland Is."], (x, y) => y < -39],
    "southern-cone": ["The Pampas and Chile", ["Argentina", "Chile", "Uruguay", "Paraguay"]],
  }],
  europe: ["Europe", {
    iceland: ["Iceland", ["Iceland"]],
    "british-isles": ["The British Isles", ["United Kingdom", "Ireland"]],
    scandinavia: ["Scandinavia", ["Norway", "Sweden", "Finland", "Denmark"]],
    iberia: ["Iberia", ["Spain", "Portugal"]],
    "western-europe": ["Western Europe", ["France", "Belgium", "Netherlands", "Luxembourg", "Germany", "Switzerland", "Austria"]],
    "italy-and-the-balkans": ["Italy and the Balkans", ["Italy", "Slovenia", "Croatia", "Bosnia and Herz.", "Serbia", "Montenegro", "Kosovo", "Albania", "Macedonia", "Greece", "Bulgaria"]],
    "eastern-europe": ["Eastern Europe", ["Poland", "Czechia", "Slovakia", "Hungary", "Romania", "Moldova", "Ukraine", "Belarus", "Lithuania", "Latvia", "Estonia"]],
    "european-russia": ["European Russia", ["Russia"], (x) => x > 0 && x < 60],
  }],
  asia: ["Asia", {
    "western-siberia": ["Western Siberia", ["Russia"], (x) => x > 0 && x < 88],
    "eastern-siberia": ["Eastern Siberia", ["Russia"], (x) => x > 0 && x < 130],
    "russian-far-east": ["The Russian Far East", ["Russia"]],
    "anatolia-and-the-caucasus": ["Anatolia and the Caucasus", ["Turkey", "Georgia", "Armenia", "Azerbaijan", "Cyprus", "N. Cyprus"]],
    mesopotamia: ["The Levant and Mesopotamia", ["Syria", "Iraq", "Lebanon", "Israel", "Palestine", "Jordan", "Kuwait"]],
    arabia: ["Arabia", ["Saudi Arabia", "Yemen", "Oman", "United Arab Emirates", "Qatar", "Bahrain"]],
    persia: ["Persia and the Hindu Kush", ["Iran", "Afghanistan"]],
    "central-asia": ["Central Asia", ["Kazakhstan", "Uzbekistan", "Turkmenistan", "Kyrgyzstan", "Tajikistan"]],
    india: ["The Indian Subcontinent", ["India", "Pakistan", "Nepal", "Bhutan", "Bangladesh", "Sri Lanka"]],
    "tibet-and-the-tarim": ["Tibet and the Tarim", ["China"], (x) => x < 102],
    china: ["Eastern China", ["China", "Hong Kong", "Macao"]],
    mongolia: ["Mongolia", ["Mongolia"]],
    "japan-and-korea": ["Japan and Korea", ["Japan", "South Korea", "North Korea"]],
    indochina: ["Indochina", ["Myanmar", "Thailand", "Laos", "Cambodia", "Vietnam"]],
    "malay-archipelago": ["The Malay Archipelago", ["Malaysia", "Indonesia", "Philippines", "Brunei", "Timor-Leste"], (x) => x < 131],
  }],
  africa: ["Africa", {
    maghreb: ["The Maghreb", ["Morocco", "W. Sahara", "Algeria", "Tunisia"]],
    "egypt-and-libya": ["Egypt and Libya", ["Egypt", "Libya"]],
    sahel: ["The Sahel", ["Mauritania", "Mali", "Niger", "Chad", "Sudan", "Burkina Faso"]],
    "west-africa": ["West Africa", ["Senegal", "Gambia", "Guinea", "Guinea-Bissau", "Sierra Leone", "Liberia", "Côte d'Ivoire", "Ghana", "Togo", "Benin", "Nigeria"]],
    "horn-of-africa": ["The Horn of Africa", ["Ethiopia", "Eritrea", "Djibouti", "Somalia", "Somaliland", "S. Sudan"]],
    "east-africa": ["East Africa", ["Kenya", "Uganda", "Tanzania", "Rwanda", "Burundi", "Malawi"]],
    "congo-basin": ["The Congo Basin", ["Dem. Rep. Congo", "Congo", "Gabon", "Cameroon", "Central African Rep.", "Eq. Guinea"]],
    "southern-africa": ["Southern Africa", ["Angola", "Zambia", "Zimbabwe", "Mozambique", "Namibia", "Botswana", "South Africa", "Lesotho", "eSwatini"]],
    madagascar: ["Madagascar", ["Madagascar"]],
  }],
  oceania: ["Oceania", {
    "western-australia": ["Western Australia", ["Australia"], (x) => x < 134],
    "eastern-australia": ["Eastern Australia", ["Australia"]],
    "new-guinea": ["New Guinea", ["Papua New Guinea", "Indonesia"]],
    "new-zealand": ["New Zealand", ["New Zealand"]],
    "pacific-islands": ["The Pacific Islands", ["Fiji", "Samoa", "Tonga", "Vanuatu", "New Caledonia", "Solomon Is.", "Fr. Polynesia"]],
  }],
  antarctica: ["Antarctica", {
    "west-antarctica": ["West Antarctica", ["Antarctica"], (x) => x < -30],
    "east-antarctica": ["East Antarctica", ["Antarctica"]],
  }],
};

/** the seas, the first that holds the place wins */
export const SEAS = [
  ["black-sea", "The Black Sea", (x, y) => x > 27 && x < 42 && y > 40.8 && y < 48],
  ["caspian-sea", "The Caspian Sea", (x, y) => x > 46 && x < 56 && y > 36 && y < 48],
  ["mediterranean", "The Mediterranean", (x, y) => x > -5.6 && x < 37 && y > 30 && y < 46],
  ["arctic-ocean", "The Arctic Ocean", (x, y) => y > 70 || (y > 66 && (x < -30 || x > 40)) || (y > 51 && x > -96 && x < -77)],
  ["southern-ocean", "The Southern Ocean", (x, y) => y < -55],
  ["caribbean", "The Caribbean and the Gulf of Mexico", (x, y) => x > -99 && x < -60 && y > 8 && y < 31 && !(x > -80 && y > 24) && !(x < -84 && y < 14) && !(x < -92 && y < 17)],
  ["north-atlantic", "The North Atlantic", (x, y) => y >= 0 && ((x > -100 && x < 30 && y > 18) || (x > -77 && x < 20))],
  ["south-atlantic", "The South Atlantic", (x) => x > -68 && x < 20],
  ["eastern-seas", "The Seas of the East Indies", (x, y) => x > 99 && x < 128 && y > -9 && y < 24],
  ["indian-ocean", "The Indian Ocean", (x, y) => x >= 20 && (x < 100 || (x < 142 && y < -8) || (x < 146 && y < -30))],
  ["north-pacific-west", "The North Pacific, west", (x, y) => y >= 0 && x > 0],
  ["north-pacific-east", "The North Pacific, east", (x, y) => y >= 0],
  ["south-pacific-west", "The South Pacific, west", (x) => x > 0],
  ["south-pacific-east", "The South Pacific, east", () => true],
];

/** the world's own kinds of ground */
export const KINDS = {
  ocean: { name: "Ocean", moves: "swim", color: "#4b83bd", description: "Open sea, crossed by ship." },
  coast: { name: "Coast", moves: "swim", color: "#8fc3e6", description: "Water in sight of land." },
  "pack-ice": { name: "Pack ice", moves: "difficult", color: "#d8ebf5", description: "Sea ice, broken and drifting." },
  jungle: { name: "Jungle", moves: "difficult", color: "#2f7a3f" },
  savanna: { name: "Savanna", moves: "open", color: "#c8c060" },
  steppe: { name: "Steppe", moves: "open", color: "#cdd08c" },
  taiga: { name: "Taiga", moves: "difficult", color: "#4d7a68" },
  tundra: { name: "Tundra", moves: "difficult", color: "#b9bfa6" },
};

const box = (x, y, x0, x1, y0, y1) => x >= x0 && x <= x1 && y >= y0 && y <= y1;
// distance in degrees from a line of points, with degrees of longitude shrunk as they are there
const along = (x, y, w, ...pts) => {
  const c = Math.cos((y * Math.PI) / 180);
  return pts.some(([ax, ay], i) => {
    const [bx, by] = pts[i + 1] ?? pts[i], dx = (bx - ax) * c, dy = by - ay, px = (x - ax) * c, py = y - ay;
    const k = Math.max(0, Math.min(1, (px * dx + py * dy) / (dx * dx + dy * dy || 1)));
    return Math.hypot(px - k * dx, py - k * dy) <= w;
  });
};

/** the ground at a place on land */
export function ground(x, y, country) {
  const c = country;
  if (c === "Antarctica" || (c === "Greenland" && !(y < 62)) || y > 78) return "snow";
  if (along(x, y, 3, [-150, 63], [-135, 60], [-125, 55], [-117, 50], [-112, 45], [-107, 39], [-105, 35])
    || along(x, y, 2, [-106, 27], [-103, 22], [-98, 18]) || along(x, y, 2.6, [-75, 6], [-78, -2], [-77, -9], [-70, -16], [-67, -23], [-70, -33], [-72, -45], [-73, -51])
    || along(x, y, 2, [6, 45.5], [13, 47]) || along(x, y, 1.8, [40, 43], [48, 41]) || along(x, y, 2, [-7, 32], [4, 35]) || along(x, y, 2.2, [7, 61], [17, 68])
    || along(x, y, 2, [59, 53], [62, 66]) || along(x, y, 2.2, [45, 36], [54, 29]) || along(x, y, 3, [67, 34], [73, 37], [80, 31], [88, 28.5], [97, 29]) || box(x, y, 79, 101, 29, 35.5)
    || along(x, y, 2, [72, 41], [86, 43]) || along(x, y, 2.2, [86, 50], [98, 49]) || along(x, y, 4, [127, 66], [140, 64], [152, 63], [163, 66]) || along(x, y, 2.6, [37, 8], [39, 13])
    || along(x, y, 2, [28, -30], [30, -27]) || along(x, y, 2, [168, -45], [172, -42]) || along(x, y, 2, [137, -4], [146, -7])) return "mountains";
  if (box(x, y, 27, 32, 5, 9) || box(x, y, 66, 79, 57, 62) || box(x, y, -93, -82, 51, 56)) return "marsh";
  if (box(x, y, -17, 35, 16, 31) || box(x, y, 35, 56, 15, 31) || box(x, y, 52, 62, 27, 35) || box(x, y, 69, 73, 25, 29) || box(x, y, 53, 66, 37, 45) || box(x, y, 76, 91, 36.5, 41.5)
    || box(x, y, 95, 112, 39, 45) || box(x, y, 117, 141, -32, -19) || box(x, y, 12, 24, -28, -18) || box(x, y, -72, -68, -28, -17) || box(x, y, -117, -106, 27, 38)) return "desert";
  if (box(x, y, -80, -49, -12, 6) || box(x, y, 8, 30, -5, 5) || box(x, y, -14, 9, 4, 8) || box(x, y, 94, 155, -10.5, 8) || box(x, y, 94, 109, 8, 21) || box(x, y, -93, -77, 7, 19) || box(x, y, 48, 51, -20, -13) || box(x, y, 117, 127, 5, 19)) return "jungle";
  if (along(x, y, 2.2, [-84, 35], [-74, 43]) || along(x, y, 2, [146, -18], [151, -30], [148, -37]) || along(x, y, 2, [136, 35], [141, 41]) || box(x, y, 105, 117, 23, 28) || box(x, y, -50, -42, -22, -15) || box(x, y, 20, 27, 41, 47)) return "hills";
  if (box(x, y, -5, 40, 44, 56) || box(x, y, 74, 90, 21, 30) || box(x, y, 111, 122, 29, 41) || box(x, y, -98, -81, 37, 47) || box(x, y, 29.5, 33, 29, 32)) return "farmland";
  if (box(x, y, 40, 115, 43, 55) || box(x, y, -110, -97, 33, 53) || box(x, y, -66, -56, -40, -30) || (y < -39 && x < -60)) return "steppe";
  if (y > 68 || (y > 64 && (x < -60 || x > 60)) || (y > 56 && x > -85 && x < -60) || c === "Iceland" || c === "Greenland") return "tundra";
  if (y > 50 && !(x < 2 && x > -12)) return "taiga";
  if (Math.abs(y) < 24) return "savanna";
  if (y > 28 && x > -12 && x < 45) return "heath";
  return y > 45 || x < -60 || x > 100 ? "forest" : "grassland";
}

/** islands too small for their cell to count as land: [lon, lat, region, ground] */
export const ISLANDS = [
  [-157, 20.5, "pacific-islands", "jungle"], [178, -18, "pacific-islands", "jungle"], [-149.5, -17.6, "pacific-islands", "jungle"], [165.5, -21.3, "pacific-islands", "jungle"], [-172, -13.7, "pacific-islands", "jungle"],
  [-19, 65, "iceland", "tundra"], [-79, 22, "central-america", "savanna"], [-71, 19, "central-america", "jungle"], [80.7, 7.5, "india", "jungle"], [-2, 53, "british-isles", "farmland"],
  [174, -40, "new-zealand", "forest"], [170, -44.5, "new-zealand", "mountains"], [147, -42, "eastern-australia", "forest"], [139, 36, "japan-and-korea", "hills"], [142.8, 43.3, "japan-and-korea", "forest"], [13, 42.5, "italy-and-the-balkans", "hills"],
];

/** [id, name, lon, lat, site, region, description] */
export const PLACES = [
  ["reykjavik", "Reykjavik", -21.9, 64.1, "port", "iceland", "A harbour of painted houses between the lava and the sea."],
  ["london", "London", -0.1, 51.5, "city", "british-isles", "The great port on the Thames."],
  ["rome", "Rome", 12.5, 41.9, "city", "italy-and-the-balkans", "The city on seven hills, built over its own ruins."],
  ["moscow", "Moscow", 37.6, 55.8, "city", "european-russia", "Ring within ring of walls, around the Kremlin."],
  ["istanbul", "Istanbul", 29, 41, "port", "anatolia-and-the-caucasus", "It stands on two continents and watches the strait between two seas."],
  ["cairo", "Cairo", 31.2, 30, "city", "egypt-and-libya", "The Nile on one side, the desert and its pyramids on the other."],
  ["timbuktu", "Timbuktu", -3, 16.8, "town", "sahel", "Where the caravans of the Sahara meet the boats of the Niger."],
  ["lagos", "Lagos", 3.4, 6.5, "port", "west-africa", "Islands, lagoons and markets that never close."],
  ["nairobi", "Nairobi", 36.8, -1.3, "city", "east-africa", "A cool high plain, with the savanna at its gates."],
  ["cape-town", "Cape Town", 18.5, -33.9, "port", "southern-africa", "The last harbour before the two oceans meet."],
  ["mecca", "Mecca", 39.8, 21.4, "city", "arabia", "The holy city in its dry valley."],
  ["samarkand", "Samarkand", 67, 39.7, "city", "central-asia", "Blue domes halfway along the Silk Road."],
  ["delhi", "Delhi", 77.2, 28.6, "city", "india", "Seven cities, one on top of the other."],
  ["lhasa", "Lhasa", 91.1, 29.7, "temple", "tibet-and-the-tarim", "The palace of a thousand rooms, above the clouds."],
  ["beijing", "Beijing", 116.4, 39.9, "city", "china", "The northern capital, square within square."],
  ["tokyo", "Tokyo", 139.7, 35.7, "city", "japan-and-korea", "Once the fishing village of Edo."],
  ["bangkok", "Bangkok", 100.5, 13.8, "port", "indochina", "A city of canals and gilded roofs."],
  ["jakarta", "Jakarta", 106.8, -6.2, "port", "malay-archipelago", "The harbour of the spice islands."],
  ["sydney", "Sydney", 151.2, -33.9, "port", "eastern-australia", "A harbour with a hundred coves."],
  ["honolulu", "Honolulu", -157.8, 21.3, "port", "pacific-islands", "The only roof for weeks of sailing in any direction."],
  ["san-francisco", "San Francisco", -122.4, 37.8, "port", "american-west", "Hills, fog and a golden gate."],
  ["new-york", "New York", -74, 40.7, "port", "american-east", "An island that grew upwards."],
  ["mexico-city", "Mexico City", -99.1, 19.4, "city", "mexico", "Built on a lake, on top of Tenochtitlan."],
  ["havana", "Havana", -82.4, 23.1, "port", "central-america", "The key to the Gulf, behind its fortresses."],
  ["cusco", "Cusco", -72, -13.5, "ruin", "andes", "The navel of the Inca world."],
  ["rio-de-janeiro", "Rio de Janeiro", -43.2, -22.9, "port", "eastern-brazil", "Granite peaks straight out of the bay."],
  ["buenos-aires", "Buenos Aires", -58.4, -34.6, "port", "southern-cone", "The wide river, then the grass without end."],
  ["ushuaia", "Ushuaia", -68.3, -54.8, "port", "patagonia", "The town at the end of the world."],
];
/** only where the map has them: [id, name, lat, region, description] */
export const POLES = [
  ["north-pole", "The North Pole", 90, "arctic-ocean", "A camp on ice that drifts over four kilometres of water. Every way out of it is south."],
  ["south-pole", "The South Pole", -90, "east-antarctica", "A camp on three kilometres of ice. Every way out of it is north."],
];
