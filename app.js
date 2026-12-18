const destinations = [
  {
    id: "gobi",
    name: "The Gobi Desert",
    location: "Ömnögovi, southern Mongolia",
    category: "desert",
    categoryLabel: "DUNES & DESERT",
    number: "01 / SOUTH",
    description: "Not just sand. Dinosaur country, flaming cliffs, and starry silence that goes on forever.",
    image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=960&q=85",
    alt: "Golden desert dunes stretching into the distance",
    season: "May – September",
    cost: "Park fees vary by area",
    nearby: "Small town cafés and family-run guesthouses in Dalanzadgad. Ask your ger camp about a local meal.",
    type: "WIDE OPEN",
    mapCategory: "Wide open nature",
    coordinates: [43.5, 104.1],
    searchTerms: "gobi desert khongoryn els bayanzag flaming cliffs yol valley dunes dinosaur"
  },
  {
    id: "khuvsgul",
    name: "Lake Khövsgöl",
    location: "Khövsgöl, northern Mongolia",
    category: "lakes",
    categoryLabel: "LAKE COUNTRY",
    number: "02 / NORTH",
    description: "A deep-blue alpine lake, pine-covered mountains and the unhurried rhythm of the north.",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=960&q=85",
    alt: "Clear mountain lake framed by green forest",
    season: "June – September",
    cost: "Protected area fee may apply",
    nearby: "Seasonal lakeside ger camps serve home-cooked food. Murun has cafés and provisions.",
    type: "WATER & WILD",
    mapCategory: "Wide open nature",
    coordinates: [51.1, 100.5],
    searchTerms: "khuvsgul khövsgöl huvsgul khövsgöl lake lake blue pearl murun reindeer tsaatan"
  },
  {
    id: "terelj",
    name: "Gorkhi–Terelj",
    location: "Töv, just east of Ulaanbaatar",
    category: "mountains",
    categoryLabel: "MOUNTAINS & MEADOWS",
    number: "03 / CENTRAL",
    description: "Granite rock formations, open river valleys and a favourite escape from the capital.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=960&q=85",
    alt: "Open grassy mountain valley under a wide blue sky",
    season: "May – October",
    cost: "Entry fee payable at park gate",
    nearby: "Ger camps along the Terelj road have restaurants; bring cash and confirm opening dates in advance.",
    type: "BIG SKY COUNTRY",
    mapCategory: "Wide open nature",
    coordinates: [47.95, 107.45],
    searchTerms: "terelj gorkhi national park turtle rock rocky mountains monastery ariyabal"
  },
  {
    id: "orkhon",
    name: "Orkhon Valley",
    location: "Övörkhangai, central Mongolia",
    category: "culture",
    categoryLabel: "LIVING HISTORY",
    number: "04 / HEARTLAND",
    description: "Ride through a UNESCO-listed cultural landscape where nomadic life has shaped the land for centuries.",
    image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=960&q=85",
    alt: "Rolling green hills and wild open countryside",
    season: "June – September",
    cost: "No fixed entry fee for the valley",
    nearby: "Family ger stays near Kharkhorin often share meals. Ask your host before photographing people.",
    type: "CULTURE & COUNTRY",
    mapCategory: "Culture & history",
    coordinates: [47.05, 102.85],
    searchTerms: "orkhon valley unesco waterfall orkhon river nomadic history kharkhorin karakorum"
  },
  {
    id: "kharkhorin",
    name: "Kharkhorin",
    location: "Övörkhangai, central Mongolia",
    category: "culture",
    categoryLabel: "ANCIENT CAPITAL",
    number: "05 / HEARTLAND",
    description: "A modern small town beside Karakorum, the legendary capital of the Mongol Empire.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=960&q=85",
    alt: "Ancient stone temple architecture",
    season: "May – September",
    cost: "Erdene Zuu Monastery tickets vary",
    nearby: "Town cafés and simple local restaurants; the monastery has nearby visitor facilities.",
    type: "STORIES IN STONE",
    mapCategory: "Culture & history",
    coordinates: [47.2, 102.83],
    searchTerms: "kharkhorin karakorum erdene zuu ancient capital museum monastery"
  },
  {
    id: "chinggis",
    name: "Chinggis Khaan Statue Complex",
    location: "Töv, east of Ulaanbaatar",
    category: "culture",
    categoryLabel: "THE GREAT KHAN",
    number: "06 / CENTRAL",
    description: "Meet the immense stainless-steel statue rising above the Tuul River valley.",
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=960&q=85",
    alt: "Golden dawn light illuminating open Mongolian countryside",
    season: "Year-round; clear weather recommended",
    cost: "Museum and viewing platform tickets vary",
    nearby: "Café at the complex; check hours and transport availability before travelling.",
    type: "MADE TO AMAZE",
    mapCategory: "Culture & history",
    coordinates: [47.807, 107.531],
    searchTerms: "chinggis chinggis khan genghis statue complex horse equestrian museum tsonjin boldog"
  },
  {
    id: "altai",
    name: "Altai Tavan Bogd",
    location: "Bayan-Ölgii, far west Mongolia",
    category: "mountains",
    categoryLabel: "MOUNTAINS OF THE WEST",
    number: "07 / THE WEST",
    description: "Glaciers, high peaks and the eagle-hunting traditions of Mongolia’s Kazakh communities.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=960&q=85",
    alt: "Dramatic snow-capped mountain peaks under a clear sky",
    season: "July – August for trekking",
    cost: "National park permits may apply",
    nearby: "Ölgii is the last full-service town. Remote stays are hosted by local Kazakh families.",
    type: "FAR & HIGH",
    mapCategory: "Wide open nature",
    coordinates: [49.15, 88.15],
    searchTerms: "altai tavan bogd mountains golden eagle glacier potanin malchin ölgii ulgii eagle kazakh"
  },
  {
    id: "ulaanbaatar",
    name: "Ulaanbaatar",
    location: "Central Mongolia",
    category: "culture",
    categoryLabel: "CITY & CULTURE",
    number: "08 / THE CAPITAL",
    description: "A lively capital of monasteries, contemporary culture, museums and generous café stops.",
    image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=960&q=85",
    alt: "City skyline at twilight",
    season: "Year-round; check venue hours",
    cost: "Individual venue prices vary",
    nearby: "National Museum, Gandantegchinlen Monastery, the Winter Palace and independent cafés.",
    type: "CITY & LOCAL LIFE",
    mapCategory: "Culture & history",
    coordinates: [47.9184, 106.9177],
    searchTerms: "ulaanbaatar ub capital museums shopping restaurants cafes airport state department store"
  },
  {
    id: "tsagaan-suvarga",
    name: "Tsagaan Suvarga",
    location: "Dundgovi, central Gobi",
    category: "desert",
    categoryLabel: "GOBI GEOLOGY",
    number: "09 / SOUTH",
    description: "Colourful limestone cliffs shaped by ancient seas rise above the dry steppe.",
    image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=960&q=85",
    alt: "Sculpted ochre desert cliffs",
    season: "May – September",
    cost: "No verified standard entry fee; confirm locally",
    nearby: "Remote camps and guesthouses; ask your driver or host to confirm water, meals and road conditions.",
    type: "ANCIENT SEABED",
    mapCategory: "Wide open nature",
    coordinates: [44.58, 105.57],
    searchTerms: "tsagaan suvarga white stupa cliffs dundgovi gobi"
  },
  {
    id: "yolyn-am",
    name: "Yolyn Am",
    location: "Gobi Gurvansaikhan National Park",
    category: "desert",
    categoryLabel: "ICE IN THE DESERT",
    number: "10 / SOUTH",
    description: "A dramatic, narrow mountain gorge where shade can hold ice well into the warmer months.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=960&q=85",
    alt: "A steep mountain gorge in remote country",
    season: "May – September; ice varies",
    cost: "Park fees and local charges must be confirmed",
    nearby: "Dalanzadgad is the nearest service centre; limited seasonal food options near park sites.",
    type: "GORGE & GLACIER",
    mapCategory: "Wide open nature",
    coordinates: [43.5, 104.0],
    searchTerms: "yolyn am yol valley eagle valley gobi gurvansaikhan dalanzadgad"
  },
  {
    id: "terkhiin-tsagaan",
    name: "Terkhiin Tsagaan Lake",
    location: "Arkhangai, central Mongolia",
    category: "lakes",
    categoryLabel: "VOLCANIC LAKE",
    number: "11 / CENTRAL",
    description: "A broad volcanic lake surrounded by lava fields, grasslands and open mountain country.",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=960&q=85",
    alt: "A highland lake ringed by open country",
    season: "June – September",
    cost: "Park or camp fees vary; confirm before travel",
    nearby: "Seasonal ger camps near the lake; confirm meals, facilities and access ahead of arrival.",
    type: "LAKE & LAVA FIELDS",
    mapCategory: "Wide open nature",
    coordinates: [48.16, 99.72],
    searchTerms: "terkhiin tsagaan lake white lake arkhangai volcanic"
  },
  {
    id: "khorgo",
    name: "Khorgo Volcano",
    location: "Arkhangai, Tariat district",
    category: "mountains",
    categoryLabel: "VOLCANIC COUNTRY",
    number: "12 / CENTRAL",
    description: "Walk around an extinct volcanic landscape above the Terkhiin Tsagaan Lake basin.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=960&q=85",
    alt: "A volcanic mountain landscape",
    season: "June – September",
    cost: "No verified standard entrance fee; check locally",
    nearby: "Lake-area camps may offer seasonal meals; availability is not guaranteed.",
    type: "VOLCANO & LAKE",
    mapCategory: "Wide open nature",
    coordinates: [48.17, 99.87],
    searchTerms: "khorgo volcano khorgo tulga tariat arkhangai"
  },
  {
    id: "amarbayasgalant",
    name: "Amarbayasgalant Monastery",
    location: "Selenge, northern Mongolia",
    category: "culture",
    categoryLabel: "LIVING HERITAGE",
    number: "13 / NORTH",
    description: "An important historic Buddhist monastery set in a quiet northern valley.",
    image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=960&q=85",
    alt: "Traditional monastery architecture",
    season: "May – September; confirm visiting hours",
    cost: "Entry fees and opening hours not verified",
    nearby: "Limited services in the surrounding region; arrange transport and food ahead of time.",
    type: "MONASTERY & VALLEY",
    mapCategory: "Culture & history",
    coordinates: [49.45, 105.42],
    searchTerms: "amarbayasgalant monastery selenge buddhist temple"
  },
  {
    id: "khentii",
    name: "Khentii Mountains",
    location: "Khentii, eastern Mongolia",
    category: "mountains",
    categoryLabel: "EASTERN WILDERNESS",
    number: "14 / EAST",
    description: "Forest, river and mountain country in a remote part of eastern Mongolia.",
    image: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=960&q=85",
    alt: "Remote northern forest and mountain landscape",
    season: "June – September; conditions vary",
    cost: "Permit and guide requirements must be checked",
    nearby: "Few services in remote areas; plan with a qualified local operator before setting out.",
    type: "FOREST & MOUNTAIN",
    mapCategory: "Wide open nature",
    coordinates: [48.9, 109.1],
    searchTerms: "khentii mountains burkhan khaldun eastern mongolia forest"
  },
  {
    id: "karakorum-museum",
    name: "Kharakorum Museum",
    location: "Kharkhorin, Övörkhangai",
    category: "culture",
    categoryLabel: "HISTORY & ARCHAEOLOGY",
    number: "15 / HEARTLAND",
    description: "Discover archaeological finds and the history of the medieval capital of the Mongol Empire.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=960&q=85",
    alt: "Historic stone architecture and archaeological heritage",
    season: "Confirm current museum opening times",
    cost: "Ticket price not verified; confirm with the museum",
    nearby: "Erdene Zuu Monastery and Kharkhorin town services are nearby.",
    type: "MUSEUM & HERITAGE",
    mapCategory: "Culture & history",
    coordinates: [47.197, 102.834],
    searchTerms: "kharakorum museum kharkhorin karakorum museum archaeology history"
  }
];

const cityPlaces = [...document.querySelectorAll(".city-card")].map((card, index) => {
  const image = card.querySelector("img");
  return {
    id: `city-${index}`,
    name: card.querySelector("h3").textContent.trim(),
    location: "Ulaanbaatar, Mongolia",
    category: "culture",
    categoryLabel: card.querySelector(".city-tag").textContent.trim(),
    number: `CITY / LOCAL ${String(index + 1).padStart(2, "0")}`,
    description: card.querySelector("p").textContent.trim(),
    image: image.src,
    alt: image.alt,
    season: "Year-round; check local hours",
    cost: "Varies by venue",
    nearby: card.querySelector("p").textContent.trim(),
    type: "CITY & LOCAL LIFE",
    mapCategory: "City & local life",
    coordinates: [47.9184, 106.9177],
    searchTerms: card.dataset.searchable || ""
  };
});

const foodPlaces = [...document.querySelectorAll(".food-item")].map((item, index) => ({
  id: `food-${index}`,
  name: item.querySelector("strong").textContent.trim(),
  location: index === 2 ? "Across Mongolia" : "Ulaanbaatar, Mongolia",
  category: "culture",
  categoryLabel: "FOOD & LOCAL LIFE",
  number: `FOOD / LOCAL ${String(index + 1).padStart(2, "0")}`,
  description: item.querySelector("span:nth-of-type(2)").textContent.trim(),
  image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=960&q=85",
  alt: "A welcoming independent café",
  season: "Any time; check local opening hours",
  cost: "Varies by venue",
  nearby: "Ask locally for today's favourite. Opening hours and menus change between seasons.",
  type: "FOOD & LOCAL LIFE",
  mapCategory: "City & local life",
  coordinates: [47.9184, 106.9177],
  searchTerms: `${item.textContent} ${item.getAttribute("href")}`
}));

const searchablePlaces = [...destinations, ...cityPlaces, ...foodPlaces];
const destinationGrid = document.querySelector("#destination-grid");
const searchInput = document.querySelector("#place-search");
const searchResults = document.querySelector("#search-results");
const noResults = document.querySelector("#no-results");
const detailDialog = document.querySelector("#detail-dialog");
const authDialog = document.querySelector("#auth-dialog");
let selectedCategory = "all";
let toastTimer;

function getStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored === null ? fallback : JSON.parse(stored);
  } catch (error) {
    console.warn(`Could not read local setting "${key}".`, error);
    return fallback;
  }
}

function setStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn(`Could not save local setting "${key}".`, error);
    showToast("This browser could not save that change. Check its storage settings.");
    return false;
  }
}

const safeText = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
})[character]);

function renderDestinations() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const source = query ? searchablePlaces : destinations;
  const matched = source.filter((destination) => {
    const categoryMatches = selectedCategory === "all" || destination.category === selectedCategory;
    const text = `${destination.name} ${destination.location} ${destination.description} ${destination.categoryLabel} ${destination.searchTerms}`.toLocaleLowerCase();
    return categoryMatches && (!query || text.includes(query));
  });

  destinationGrid.innerHTML = matched.map((place, index) => `
    <article class="destination-card" data-reveal style="animation-delay:${Math.min(index * 45, 250)}ms">
      <div class="card-photo-wrap">
        <img class="card-photo" src="${safeText(place.image)}" alt="${safeText(place.alt)}" loading="lazy" />
        <span class="card-number">${safeText(place.number)}</span>
        <span class="card-type">${safeText(place.type)}</span>
      </div>
      <div class="card-body">
        <span class="card-location">${safeText(place.location)}</span>
        <h3>${safeText(place.name)}</h3>
        <p class="card-description">${safeText(place.description)}</p>
        <div class="card-footer"><span class="card-season">Best between ${safeText(place.season)}</span><button class="card-open" type="button" data-place-id="${safeText(place.id)}" aria-label="Explore ${safeText(place.name)}">↗</button></div>
      </div>
    </article>
  `).join("");
  noResults.hidden = matched.length !== 0;
  searchResults.textContent = query ? `${matched.length} ${matched.length === 1 ? "place" : "places"} found${matched.length ? ` for “${searchInput.value.trim()}”` : ""}` : "";
  observeReveals();
}

function openDestination(id, updateRoute = true) {
  const place = searchablePlaces.find((destination) => destination.id === id);
  if (!place) return;
  if (updateRoute && location.hash !== `#destination/${encodeURIComponent(id)}`) {
    history.pushState({ destination: id }, "", `#destination/${encodeURIComponent(id)}`);
  }
  detailDialog.querySelector(".detail-image").style.backgroundImage = `url("${place.image}")`;
  detailDialog.querySelector(".detail-image").setAttribute("role", "img");
  detailDialog.querySelector(".detail-image").setAttribute("aria-label", place.alt);
  detailDialog.querySelector(".detail-category").textContent = `${place.categoryLabel} · ${place.number.split("/").pop().trim()}`;
  detailDialog.querySelector("#detail-title").textContent = place.name;
  detailDialog.querySelector(".detail-description").textContent = place.description;
  detailDialog.querySelector(".detail-location").textContent = place.location;
  detailDialog.querySelector(".detail-season").textContent = place.season;
  detailDialog.querySelector(".detail-cost").textContent = place.cost;
  const placeGuides = {
    gobi: ["Explore dunes, canyon landscapes and fossil-country routes with a local guide.", "Khongoryn Els and Bayanzag are far apart; plan fuel, water and overnight stops.", "Road conditions change quickly. Arrange a capable local driver and confirm park rules.", "A useful starting point is 3–5 days; distances vary by route."],
    khuvsgul: ["Lakeside walks, paddling where available and community-led experiences.", "Murun and seasonal lakeside camps; confirm reindeer-area access with local communities.", "Murun is a regional service hub; ask camps about seasonal food and transfers.", "Allow 3–6 days, plus travel time from Ulaanbaatar."],
    terelj: ["Walking, horseback experiences with a qualified local operator and riverside stops.", "Turtle Rock and Ariyabal Temple are commonly visited local landmarks.", "Road access is weather-sensitive; confirm park entry and transport before leaving.", "A 1–3 day visit is a common starting idea."],
    altai: ["High-altitude trekking and locally guided cultural visits, subject to permits.", "The Bayan-Ölgii region and its Kazakh communities; ask before taking photographs.", "Plan with a qualified local guide; access, permits and weather need current confirmation.", "Allow 7–15+ days including acclimatisation and remote travel."],
    orkhon: ["Waterfall walks, archaeological history and locally hosted countryside visits.", "Kharkhorin and Erdene Zuu are within the wider historical region.", "Stay arrangements and road access vary; confirm with hosts and local operators.", "Allow 3–5 days with extra time for the road."],
    kharkhorin: ["Visit Erdene Zuu Monastery and the archaeological museum; check opening hours.", "Orkhon Valley Cultural Landscape and nearby historic sites.", "The town is a practical regional base; verify current transport schedules.", "Allow 1–2 days in town or longer for the valley."],
    chinggis: ["Visit the monument and exhibition spaces; check current visitor access.", "Tsonjin Boldog and the nearby steppe.", "Arrange a return transfer from Ulaanbaatar and confirm site hours.", "A half-day or full-day visit, depending on transport."],
    ulaanbaatar: ["Museums, monasteries, markets, contemporary arts and neighbourhood cafés.", "National Museum, Gandantegchinlen Monastery, Winter Palace and Shangri-La Centre.", "Traffic is variable; check current airport transport and use a licensed local provider.", "Allow 2–4 days for the city and nearby day trips."],
    "tsagaan-suvarga": ["Cliff walks and landscape photography from permitted viewpoints.", "Remote Gobi routes; ask a local driver about the approach road.", "There are limited nearby services. Carry water and arrange overnight stops in advance.", "Allow 1–2 days, plus the time needed to reach the area."],
    "yolyn-am": ["Gorge walks; ice and trail conditions vary by season.", "Gobi Gurvansaikhan National Park and Dalanzadgad.", "Use an appropriate vehicle and verify current park access and visitor rules.", "Allow a half- to full-day visit, plus regional transfer time."],
    "terkhiin-tsagaan": ["Lakeside walks and locally arranged outdoor activities in season.", "Khorgo Volcano and the Arkhangai highlands.", "Seasonal camps and road access should be confirmed before travel.", "Allow 2–4 days for the lake and surrounding region."],
    khorgo: ["A short volcanic landscape walk; use marked routes and follow local guidance.", "Terkhiin Tsagaan Lake and the surrounding lava fields.", "Confirm access, weather and seasonal accommodation with a local operator.", "Allow half a day for the volcano, with extra time for the region."],
    amarbayasgalant: ["Explore monastery architecture respectfully and confirm religious observances.", "The surrounding Selenge valley and nearby countryside.", "Arrange transport and visiting hours in advance; services are limited nearby.", "Allow 1–2 days including the drive."],
    khentii: ["Guided walks and cultural visits where local access is permitted.", "Eastern river valleys and protected landscapes; exact access varies.", "Remote travel requires local planning, current permits and an experienced guide.", "Allow multiple days; build in substantial road time."],
    "karakorum-museum": ["Explore archaeological displays; verify opening days and visitor information.", "Erdene Zuu Monastery and historic Kharkhorin.", "Check official museum opening hours and local transport before visiting.", "Allow 1–2 hours at the museum."]
  };
  const [activities, nearby, transport, duration] = placeGuides[place.id] || [
    "Ask a local guide about seasonal activities and access.",
    place.nearby || "Check current nearby services with local hosts.",
    "Confirm routes, permits, opening times and transport locally before travelling.",
    "Trip length depends on route and season."
  ];
  detailDialog.querySelector(".detail-activities").textContent = activities;
  detailDialog.querySelector(".detail-nearby").textContent = place.nearby;
  detailDialog.querySelector(".detail-transport").textContent = `${transport} Suggested time: ${duration}`;
  const mapLink = detailDialog.querySelector(".detail-map-link");
  mapLink.href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${place.name}, Mongolia`)}`;
  const storedFavorites = getStorage("nomad-favorites", []);
  const saved = Array.isArray(storedFavorites) ? storedFavorites : [];
  const favorite = detailDialog.querySelector(".favorite-destination");
  favorite.dataset.placeId = place.id;
  favorite.setAttribute("aria-pressed", String(saved.includes(place.id)));
  favorite.textContent = saved.includes(place.id) ? "♥ Saved" : "♡ Save place";
  detailDialog.showModal();
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 3400);
}

document.querySelectorAll(".filter-chip").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filter-chip.selected")?.classList.remove("selected");
    button.classList.add("selected");
    selectedCategory = button.dataset.filter;
    renderDestinations();
  });
});

searchInput.addEventListener("input", renderDestinations);
document.querySelector(".clear-search").addEventListener("click", () => {
  searchInput.value = "";
  selectedCategory = "all";
  document.querySelector(".filter-chip.selected")?.classList.remove("selected");
  document.querySelector('.filter-chip[data-filter="all"]').classList.add("selected");
  renderDestinations();
  searchInput.focus();
});
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    document.querySelector("#destinations").scrollIntoView({ behavior: "smooth" });
    document.querySelector(".destination-card .card-open")?.focus({ preventScroll: true });
  }
});
destinationGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-place-id]");
  if (button) openDestination(button.dataset.placeId);
});

document.querySelector(".city-prev").addEventListener("click", () => {
  document.querySelector("#city-scroll").scrollBy({ left: -280, behavior: "smooth" });
});
document.querySelector(".city-next").addEventListener("click", () => {
  document.querySelector("#city-scroll").scrollBy({ left: 280, behavior: "smooth" });
});

document.querySelectorAll("[data-open-auth]").forEach((button) => {
  button.addEventListener("click", () => {
    document.body.classList.remove("menu-open");
    document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
    document.querySelector("#side-menu").setAttribute("aria-hidden", "true");
    authDialog.showModal();
    window.setTimeout(() => document.querySelector("#auth-email").focus(), 80);
  });
});
document.querySelector(".auth-close").addEventListener("click", () => authDialog.close());
authDialog.addEventListener("click", (event) => {
  if (event.target === authDialog) authDialog.close();
});
detailDialog.querySelector(".detail-close").addEventListener("click", () => detailDialog.close());
detailDialog.addEventListener("click", (event) => {
  if (event.target === detailDialog) detailDialog.close();
});
detailDialog.addEventListener("close", () => {
  if (location.hash.startsWith("#destination/")) {
    history.replaceState(null, "", `${location.pathname}${location.search}#destinations`);
  }
});
window.addEventListener("popstate", () => {
  const destinationRoute = location.hash.match(/^#destination\/([a-z0-9-]+)$/i);
  if (!destinationRoute) {
    if (detailDialog.open) detailDialog.close();
    return;
  }
  openDestination(decodeURIComponent(destinationRoute[1]), false);
});

const loginTab = document.querySelector("#login-tab");
const signupTab = document.querySelector("#signup-tab");
const authTerms = document.querySelector("#auth-terms");
const password = document.querySelector("#auth-password");
function setAuthMode(mode) {
  const isSignup = mode === "signup";
  loginTab.setAttribute("aria-selected", String(!isSignup));
  signupTab.setAttribute("aria-selected", String(isSignup));
  document.querySelector("#auth-title").innerHTML = isSignup
    ? 'A new road<br /><em>is waiting.</em>'
    : 'The way<br />back <em>starts here.</em>';
  document.querySelector("#auth-submit-label").textContent = isSignup ? "Create your account" : "Sign in";
  password.autocomplete = isSignup ? "new-password" : "current-password";
  authTerms.hidden = !isSignup;
  authTerms.querySelector("input").required = isSignup;
  document.querySelector("#forgot-password").hidden = isSignup;
  document.querySelector("#auth-message").textContent = "";
}
loginTab.addEventListener("click", () => setAuthMode("login"));
signupTab.addEventListener("click", () => setAuthMode("signup"));
document.querySelector(".password-toggle").addEventListener("click", (event) => {
  const isVisible = password.type === "text";
  password.type = isVisible ? "password" : "text";
  event.currentTarget.textContent = isVisible ? "Show" : "Hide";
  event.currentTarget.setAttribute("aria-label", isVisible ? "Show password" : "Hide password");
});
document.querySelector("#auth-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const isSignup = signupTab.getAttribute("aria-selected") === "true";
  const email = document.querySelector("#auth-email").value.trim();
  const message = isSignup
    ? `You’re on your way, ${email}. Account creation needs a sign-in service to finish.`
    : `Welcome back, ${email}. Sign-in needs a connected account service to finish.`;
  document.querySelector("#auth-message").textContent = message;
  showToast(isSignup
    ? "Account details look good. Connect an authentication service to create your account."
    : "Sign-in details look good. Connect an authentication service to securely sign in.");
});
document.querySelector("#forgot-password").addEventListener("click", () => {
  const email = document.querySelector("#auth-email");
  if (!email.value.trim() || !email.validity.valid) {
    email.focus();
    document.querySelector("#auth-message").textContent = "Enter your email address first. Password recovery requires an account service.";
    return;
  }
  document.querySelector("#auth-message").textContent = "A reset message was not sent. Connect an authentication provider to securely reset passwords.";
});

const menuToggle = document.querySelector(".menu-toggle");
const sideMenu = document.querySelector("#side-menu");
function closeMenu() {
  document.body.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
  sideMenu.setAttribute("aria-hidden", "true");
}
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  document.body.classList.toggle("menu-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  sideMenu.setAttribute("aria-hidden", String(!open));
});
document.querySelector(".close-menu").addEventListener("click", closeMenu);
document.querySelector("[data-close-menu]").addEventListener("click", closeMenu);
sideMenu.querySelectorAll("a[href^='#']").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());

let revealObserver;
function observeReveals() {
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll("[data-reveal]").forEach((element) => element.classList.add("revealed"));
    return;
  }
  revealObserver ??= new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -24px 0px" });
  document.querySelectorAll("[data-reveal]:not(.revealed)").forEach((element) => revealObserver.observe(element));
}

function initializeMap() {
  const mapContainer = document.querySelector("#mongolia-map");
  if (!window.L) {
    mapContainer.innerHTML = '<div class="map-unavailable"><span>⌖</span><p>The interactive map needs a connection to load.<br />Browse destinations below instead.</p><a href="#destinations">Explore the places ↗</a></div>';
    document.querySelector("#map-listing-status").textContent = "Interactive map and named listings unavailable offline. Destination cards and travel-planning tools are still available.";
    return;
  }
  const map = window.L.map(mapContainer, {
    scrollWheelZoom: false,
    zoomControl: false,
    minZoom: 4,
    maxZoom: 11
  }).setView([46.85, 103.5], 5);
  window.nomadMap = map;
  window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 18
  }).addTo(map);
  window.L.control.zoom({ position: "bottomright" }).addTo(map);

  const markers = [];
  const addMarker = (place, markerType) => {
    const color = markerType === "culture" ? "#d39b51" : markerType === "shop" || markerType === "food" ? "#f07835" : markerType === "transport" ? "#554c3b" : "#78856b";
    const icon = window.L.divIcon({
      className: "",
      html: `<span class="custom-map-marker" style="--marker-color:${color}"><span></span></span>`,
      iconSize: [29, 29],
      iconAnchor: [14, 28],
      popupAnchor: [0, -26]
    });
    const marker = window.L.marker(place.coordinates, { icon }).addTo(map);
    marker.nomadCategory = markerType;
    marker.nomadSearch = `${place.name} ${place.mapCategory}`.toLocaleLowerCase();
    marker.bindPopup(`<span class="map-popup-title">${safeText(place.name)}</span><span class="map-popup-category">${safeText(place.mapCategory)}</span><a class="map-popup-link" href="${place.id ? `#destinations` : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place.name + ", Mongolia")}`}" ${place.id ? `data-map-place="${safeText(place.id)}"` : 'target="_blank" rel="noopener noreferrer"'}>${place.id ? "Discover this place ↗" : "Open directions ↗"}</a>`);
    marker.on("popupopen", () => {
      const link = document.querySelector(`[data-map-place="${place.id}"]`);
      link?.addEventListener("click", (event) => {
        event.preventDefault();
        openDestination(place.id);
      }, { once: true });
    });
    markers.push(marker);
  };
  destinations.forEach((place) => addMarker(place, place.category === "culture" ? "culture" : "nature"));
  [
    { name: "Shangri-La Centre", coordinates: [47.9139, 106.9175], mapCategory: "Shopping · city life", type: "shop" },
    { name: "State Department Store", coordinates: [47.9185, 106.9149], mapCategory: "Shopping · city life", type: "shop" },
    { name: "National Museum of Mongolia", coordinates: [47.9183, 106.9173], mapCategory: "Museum · culture", type: "culture" },
    { name: "Gandantegchinlen Monastery", coordinates: [47.9212, 106.8946], mapCategory: "Monastery · culture", type: "culture" },
    { name: "Chinggis Khaan International Airport", coordinates: [47.6469, 106.8197], mapCategory: "Airport · transport", type: "transport" }
  ].forEach((place) => addMarker(place, place.type));
  const mapCategories = ["nature", "culture", "food", "stay", "shop", "transport"];
  const enabled = new Set(mapCategories);
  document.querySelectorAll(".map-filter-chip").forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.mapFilter;
      if (filter === "all") {
        mapCategories.forEach((type) => enabled.add(type));
        button.classList.add("selected");
        document.querySelectorAll(".map-filter-chip:not([data-map-filter='all'])").forEach((chip) => chip.classList.add("selected"));
      } else {
        enabled.has(filter) ? enabled.delete(filter) : enabled.add(filter);
        button.classList.toggle("selected", enabled.has(filter));
        document.querySelector('[data-map-filter="all"]').classList.toggle("selected", enabled.size === mapCategories.length);
      }
      markers.forEach((marker) => {
        if (enabled.has(marker.nomadCategory)) marker.addTo(map);
        else map.removeLayer(marker);
      });
      document.querySelector("#map-search").dispatchEvent(new Event("input"));
    });
    document.querySelector("#map-search").addEventListener("input", (event) => {
      const query = event.target.value.trim().toLocaleLowerCase();
      markers.forEach((marker) => {
        const visible = enabled.has(marker.nomadCategory) && (!query || marker.nomadSearch.includes(query));
        if (visible) marker.addTo(map);
        else map.removeLayer(marker);
      });
    });
    async function loadCityListings() {
      const status = document.querySelector("#map-listing-status");
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 9000);
      const query = `[out:json][timeout:8];(nwr["name"]["amenity"~"restaurant|cafe|museum|market"](47.85,106.8,47.98,107.0);nwr["name"]["tourism"~"hotel|guest_house|camp_site"](47.85,106.8,47.98,107.0);nwr["name"]["shop"](47.85,106.8,47.98,107.0););out center 80;`;
      try {
        const response = await fetch("https://overpass-api.de/api/interpreter", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
          body: `data=${encodeURIComponent(query)}`,
          signal: controller.signal
        });
        if (!response.ok) throw new Error(`OpenStreetMap Overpass returned ${response.status}`);
        const data = await response.json();
        const listings = (data.elements || []).filter((item) => item.tags?.name).slice(0, 80);
        listings.forEach((item) => {
          const tags = item.tags;
          const name = tags.name;
          const type = tags.amenity === "restaurant" || tags.amenity === "cafe"
            ? "food"
            : tags.amenity === "museum"
              ? "culture"
              : tags.tourism === "hotel" || tags.tourism === "guest_house" || tags.tourism === "camp_site"
                ? "stay"
                : "shop";
          const category = tags.amenity || tags.tourism || "shop";
          const coordinates = item.center ? [item.center.lat, item.center.lon] : [item.lat, item.lon];
          if (!coordinates.every(Number.isFinite)) return;
          addMarker({
            name,
            coordinates,
            mapCategory: `OpenStreetMap · ${category}`,
            searchTerms: Object.values(tags).join(" ")
          }, type);
          markers.at(-1).nomadSearch += ` ${Object.values(tags).join(" ")}`.toLocaleLowerCase();
        });
        status.textContent = `${listings.length} named OpenStreetMap features loaded near central Ulaanbaatar. Verify details with each venue.`;
        const queryText = document.querySelector("#map-search").value.trim().toLocaleLowerCase();
        if (queryText) document.querySelector("#map-search").dispatchEvent(new Event("input"));
      } catch (error) {
        console.warn("Live OpenStreetMap places are unavailable.", error);
        status.textContent = "Live place listings could not load. The map still shows destination pins; check OpenStreetMap directly for current places.";
      } finally {
        window.clearTimeout(timeout);
      }
    }
    loadCityListings();
  });
  destinations.forEach((place) => {
    const option = document.createElement("option");
    option.value = place.id;
    option.textContent = place.name;
    document.querySelector("#route-destination")?.append(option);
  });
  window.setTimeout(() => map.invalidateSize(), 120);
  if ("ResizeObserver" in window) {
    new ResizeObserver(() => map.invalidateSize()).observe(mapContainer);
  }
}

renderDestinations();
observeReveals();
initializeMap();
const initialDestinationRoute = location.hash.match(/^#destination\/([a-z0-9-]+)$/i);
if (initialDestinationRoute) openDestination(decodeURIComponent(initialDestinationRoute[1]), false);
if (document.querySelector("#route-destination").options.length === 0) {
  destinations.forEach((place) => {
    const option = document.createElement("option");
    option.value = place.id;
    option.textContent = place.name;
    document.querySelector("#route-destination").append(option);
  });
}
document.querySelector("#header-search").addEventListener("click", () => {
  document.querySelector("#destinations").scrollIntoView({ behavior: "smooth" });
  window.setTimeout(() => document.querySelector("#place-search").focus({ preventScroll: true }), 400);
});

const extraTours = [
  { name: "First light in the high country", style: "Photography", destination: "altai", duration: "8-14", days: "10", activity: "mountain", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85" },
  { name: "A gentler ride across the steppe", style: "Horseback", destination: "khentii", duration: "4-7", days: "5", activity: "horse", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85" },
  { name: "Wildlife and northern water", style: "Wildlife", destination: "khuvsgul", duration: "4-7", days: "6", activity: "wildlife", image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85" },
  { name: "A considered escape near the capital", style: "Luxury", destination: "terelj", duration: "1-3", days: "3", activity: "comfort", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85" },
  { name: "Desert nights, slowly", style: "Desert expedition", destination: "gobi", duration: "4-7", days: "5", activity: "desert", image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1000&q=85" },
  { name: "The capital in winter", style: "Winter", destination: "ulaanbaatar", duration: "1-3", days: "3", activity: "city", image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1000&q=85" },
  { name: "A day of stories in the capital", style: "Cultural", destination: "ulaanbaatar", duration: "1-3", days: "2", activity: "heritage", image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1000&q=85" },
  { name: "Hospitality, at a human pace", style: "Nomadic life", destination: "orkhon", duration: "4-7", days: "5", activity: "nomadic", image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1000&q=85" }
];
const tourGrid = document.querySelector("#tour-grid");
tourGrid.insertAdjacentHTML("beforeend", extraTours.map((tour, index) => `
  <article class="tour-card" data-tour-name="${safeText(tour.name)}" data-style="${safeText(tour.style)}" data-destination="${safeText(tour.destination)}" data-duration="${safeText(tour.duration)}" data-duration-days="${safeText(tour.days)}" data-activity="${safeText(tour.activity)}" data-image="${safeText(tour.image)}">
    <div class="tour-image"></div><span class="tour-index">0${index + 7} / SAMPLE ROUTE</span><div class="tour-card-content"><span class="tour-style">${safeText(tour.style.toUpperCase())} · CONCEPT JOURNEY</span><h3>${safeText(tour.name)}</h3><p>A starting-point itinerary idea. Discuss conditions, access and what is included with a real local operator.</p><div class="tour-meta"><span>${safeText(tour.days)} days · concept only</span><span>Price on request</span></div><div class="tour-actions"><button class="tour-compare-toggle" type="button" aria-pressed="false">＋ Compare</button><button class="button button-dark tour-enquiry" type="button">Enquire <span>↗</span></button></div></div>
  </article>`).join(""));
document.querySelectorAll(".tour-card").forEach((card) => {
  card.querySelector(".tour-image").style.setProperty("--tour-image", `url("${card.dataset.image}")`);
  const outline = document.createElement("details");
  outline.className = "tour-specs";
  outline.innerHTML = "<summary>Concept pace &amp; operator questions</summary>";
  const days = Math.min(15, Math.max(1, Number(card.dataset.durationDays) || 1));
  const itinerary = document.createElement("ol");
  itinerary.innerHTML = `<li>Day 1: arrive, meet your confirmed local provider and leave space to settle in.</li><li>Days 2–${Math.max(days - 1, 2)}: explore the selected region at a locally agreed pace; actual stops depend on access and operator arrangements.</li><li>Final day: allow time for return transport and schedule changes.</li>`;
  const confirmation = document.createElement("p");
  confirmation.textContent = "Sample outline only. Dates, accommodation, group size, difficulty, included / excluded services and final price have not been supplied; confirm these in writing with a verified operator.";
  outline.append(itinerary, confirmation);
  card.querySelector(".tour-card-content").append(outline);
});

function applyTourFilters() {
  const style = document.querySelector("#tour-style-filter").value.toLocaleLowerCase();
  const destination = document.querySelector("#tour-destination-filter").value;
  const duration = document.querySelector("#tour-duration-filter").value;
  let visible = 0;
  document.querySelectorAll(".tour-card").forEach((card) => {
    const matches = (style === "all" || card.dataset.style.toLocaleLowerCase() === style)
      && (destination === "all" || card.dataset.destination === destination)
      && (duration === "all" || card.dataset.duration === duration);
    card.hidden = !matches;
    if (matches) visible += 1;
  });
  document.querySelector("#tour-empty").hidden = visible !== 0;
}

["tour-style-filter", "tour-destination-filter", "tour-duration-filter"].forEach((id) => {
  document.querySelector(`#${id}`).addEventListener("change", applyTourFilters);
});
document.querySelector(".clear-tours").addEventListener("click", () => {
  ["tour-style-filter", "tour-destination-filter", "tour-duration-filter"].forEach((id) => {
    document.querySelector(`#${id}`).value = "all";
  });
  applyTourFilters();
});
document.querySelector("#journey-finder").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#tour-destination-filter").value = document.querySelector("#finder-destination").value;
  document.querySelector("#tour-duration-filter").value = document.querySelector("#finder-duration").value;
  document.querySelector("#tour-style-filter").value = document.querySelector("#finder-style").value;
  applyTourFilters();
  document.querySelector("#tours").scrollIntoView({ behavior: "smooth" });
});
document.querySelectorAll(".style-card").forEach((button) => {
  button.addEventListener("click", () => {
    const matchedStyle = [...document.querySelector("#tour-style-filter").options]
      .find((option) => option.value.toLocaleLowerCase() === button.dataset.style.toLocaleLowerCase() || option.textContent.toLocaleLowerCase() === button.dataset.style.toLocaleLowerCase());
    document.querySelector("#tour-style-filter").value = matchedStyle?.value || "all";
    applyTourFilters();
    document.querySelector("#tours").scrollIntoView({ behavior: "smooth" });
  });
});

const comparedTours = new Set();
function renderComparison() {
  const panel = document.querySelector("#compare-panel");
  const selected = [...comparedTours].map((name) => [...document.querySelectorAll(".tour-card")].find((card) => card.dataset.tourName === name)).filter(Boolean);
  panel.hidden = selected.length === 0;
  document.querySelector("#compare-grid").innerHTML = selected.map((card) => `
    <article class="compare-item"><strong>${safeText(card.dataset.tourName)}</strong><span>Style: ${safeText(card.dataset.style)}</span><span>Region: ${safeText(card.dataset.destination)}</span><span>Duration: ${safeText(card.dataset.durationDays)} days (sample)</span><span>Price, availability &amp; group size: confirm with operator</span></article>`).join("");
}
tourGrid.addEventListener("click", (event) => {
  const compareButton = event.target.closest(".tour-compare-toggle");
  if (compareButton) {
    const name = compareButton.closest(".tour-card").dataset.tourName;
    if (comparedTours.has(name)) {
      comparedTours.delete(name);
      compareButton.setAttribute("aria-pressed", "false");
      compareButton.textContent = "＋ Compare";
    } else if (comparedTours.size < 3) {
      comparedTours.add(name);
      compareButton.setAttribute("aria-pressed", "true");
      compareButton.textContent = "✓ Added";
    } else {
      showToast("Compare up to three sample journeys at a time.");
    }
    renderComparison();
    return;
  }
  const enquiry = event.target.closest(".tour-enquiry");
  if (enquiry) {
    const card = enquiry.closest(".tour-card");
    document.querySelector(".enquiry-tour-name").textContent = card.dataset.tourName;
    document.querySelector("#booking-feedback").textContent = "";
    document.querySelector("#booking-dialog").showModal();
  }
});
document.querySelector("#clear-compare").addEventListener("click", () => {
  comparedTours.clear();
  document.querySelectorAll(".tour-compare-toggle").forEach((button) => {
    button.setAttribute("aria-pressed", "false");
    button.textContent = "＋ Compare";
  });
  renderComparison();
});
document.querySelector(".booking-close").addEventListener("click", () => document.querySelector("#booking-dialog").close());
document.querySelector("#booking-dialog").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
document.querySelector("#booking-form").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#booking-feedback").textContent = "Preview complete. No enquiry was sent or stored; a secure booking backend must be connected first.";
});

document.querySelectorAll(".stay-tab").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".stay-tab.selected")?.classList.remove("selected");
    button.classList.add("selected");
    document.querySelectorAll(".stay-card").forEach((card) => {
      card.hidden = card.dataset.listing !== button.dataset.stayCategory;
    });
  });
});

const tripStorageKey = "nomad-itinerary-v1";
const sharedTripParameter = new URLSearchParams(location.hash.slice(1)).get("trip");
let sharedTrip;
if (sharedTripParameter) {
  try {
    sharedTrip = JSON.parse(sharedTripParameter);
  } catch (error) {
    console.warn("The shared itinerary link could not be decoded.", error);
    showToast("That shared itinerary link is invalid.");
  }
}
let trip = sharedTrip && Array.isArray(sharedTrip.entries)
  ? { entries: sharedTrip.entries.slice(0, 100), notes: String(sharedTrip.notes || "").slice(0, 1000), arrival: "", departure: "", travelers: 2 }
  : getStorage(tripStorageKey, { entries: [], notes: "", arrival: "", departure: "", travelers: 2 });
if (!trip || !Array.isArray(trip.entries)) trip = { entries: [], notes: "", arrival: "", departure: "", travelers: 2 };
trip.entries = trip.entries.filter((entry) => entry && typeof entry.title === "string" && typeof entry.place === "string").slice(0, 100).map((entry, index) => ({
  id: typeof entry.id === "string" ? entry.id.slice(0, 100) : `shared-${index}`,
  day: Number.isFinite(Number(entry.day)) ? Math.min(90, Math.max(1, Number(entry.day))) : 1,
  place: entry.place.slice(0, 120),
  title: entry.title.slice(0, 120),
  stay: typeof entry.stay === "string" ? entry.stay.slice(0, 120) : "",
  transport: typeof entry.transport === "string" ? entry.transport.slice(0, 120) : ""
}));
trip.notes = typeof trip.notes === "string" ? trip.notes.slice(0, 1000) : "";
trip.arrival = typeof trip.arrival === "string" ? trip.arrival.slice(0, 10) : "";
trip.departure = typeof trip.departure === "string" ? trip.departure.slice(0, 10) : "";
trip.travelers = Math.min(30, Math.max(1, Number(trip.travelers) || 2));

destinations.forEach((place) => {
  const option = document.createElement("option");
  option.value = place.id;
  option.textContent = place.name;
  document.querySelector("#itinerary-destination").append(option);
});
function persistTrip() {
  trip.notes = document.querySelector("#trip-notes").value;
  trip.arrival = document.querySelector("#trip-arrival").value;
  trip.departure = document.querySelector("#trip-departure").value;
  trip.travelers = Math.max(1, Number(document.querySelector("#trip-travelers").value) || 1);
  setStorage(tripStorageKey, trip);
  document.querySelector("#planner-feedback").textContent = "Draft saved to this browser only.";
}
function renderTrip() {
  const ordered = [...trip.entries].sort((a, b) => Number(a.day) - Number(b.day));
  document.querySelector("#itinerary-list").innerHTML = ordered.map((entry, index) => `
    <article class="itinerary-day"><span class="itinerary-day-number">${String(Number(entry.day) || 1).padStart(2, "0")}</span><div><strong>${safeText(entry.place)}</strong><small>${safeText(entry.title)}${entry.stay ? ` · Stay: ${safeText(entry.stay)}` : ""}${entry.transport ? ` · Getting around: ${safeText(entry.transport)}` : ""}</small></div><span class="day-controls"><button type="button" data-day-move="-1" data-entry-id="${safeText(entry.id)}" aria-label="Move itinerary entry earlier">↑</button><button type="button" data-day-move="1" data-entry-id="${safeText(entry.id)}" aria-label="Move itinerary entry later">↓</button><button type="button" class="remove-day" data-day-remove="${safeText(entry.id)}" aria-label="Remove itinerary entry">×</button></span></article>`).join("");
  document.querySelector("#itinerary-empty").hidden = ordered.length > 0;
  document.querySelector("#itinerary-count").textContent = ordered.length ? `${ordered.length} ${ordered.length === 1 ? "stop" : "stops"} · ${new Set(ordered.map((entry) => entry.day)).size} planned days` : "No days planned yet";
  document.querySelector("#trip-notes").value = trip.notes || "";
  document.querySelector("#trip-arrival").value = trip.arrival || "";
  document.querySelector("#trip-departure").value = trip.departure || "";
  document.querySelector("#trip-travelers").value = String(Math.max(1, Number(trip.travelers) || 1));
}
renderTrip();
document.querySelector("#itinerary-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const day = Number(document.querySelector("#itinerary-day").value);
  if (!Number.isInteger(day) || day < 1 || day > 90) {
    showToast("Choose a trip day between 1 and 90.");
    return;
  }
  trip.entries.push({
    id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${trip.entries.length}`,
    day,
    place: document.querySelector("#itinerary-destination").selectedOptions[0].textContent,
    title: document.querySelector("#itinerary-activity").value.trim(),
    stay: document.querySelector("#itinerary-stay").value,
    transport: document.querySelector("#itinerary-transport").value
  });
  document.querySelector("#itinerary-activity").value = "";
  renderTrip();
  persistTrip();
});
document.querySelector("#itinerary-list").addEventListener("click", (event) => {
  const remove = event.target.closest("[data-day-remove]");
  if (remove) {
    trip.entries = trip.entries.filter((entry) => entry.id !== remove.dataset.dayRemove);
  } else {
    const move = event.target.closest("[data-day-move]");
    if (move) {
      const ordered = [...trip.entries].sort((a, b) => Number(a.day) - Number(b.day));
      const currentIndex = ordered.findIndex((entry) => entry.id === move.dataset.entryId);
      const neighbor = ordered[currentIndex + Number(move.dataset.dayMove)];
      const current = ordered[currentIndex];
      if (current && neighbor) [current.day, neighbor.day] = [neighbor.day, current.day];
    }
  }
  renderTrip();
  persistTrip();
});
["trip-arrival", "trip-departure", "trip-travelers", "trip-notes"].forEach((id) => {
  document.querySelector(`#${id}`).addEventListener("change", persistTrip);
  if (id === "trip-notes") document.querySelector(`#${id}`).addEventListener("input", persistTrip);
});
document.querySelector("#trip-arrival").addEventListener("change", (event) => {
  document.querySelector("#trip-departure").min = event.target.value;
  syncTripDuration();
});
document.querySelector("#trip-departure").addEventListener("change", syncTripDuration);
function syncTripDuration() {
  const start = new Date(`${document.querySelector("#trip-arrival").value}T00:00:00`);
  const end = new Date(`${document.querySelector("#trip-departure").value}T00:00:00`);
  if (!Number.isNaN(start.valueOf()) && !Number.isNaN(end.valueOf())) {
    const duration = Math.ceil((end - start) / 86400000);
    if (duration < 1) {
      document.querySelector("#planner-feedback").textContent = "Your departure date should be after your arrival date.";
      return;
    }
    document.querySelector("#budget-days").value = String(duration);
    calculateBudget();
  }
}
document.querySelector("#save-itinerary").addEventListener("click", persistTrip);
document.querySelector("#clear-itinerary").addEventListener("click", () => {
  if (trip.entries.length && !window.confirm("Remove the itinerary saved in this browser?")) return;
  trip = { entries: [], notes: "", arrival: "", departure: "", travelers: 2 };
  renderTrip();
  persistTrip();
});
document.querySelector("#share-itinerary").addEventListener("click", async () => {
  const payload = encodeURIComponent(JSON.stringify({ entries: trip.entries, notes: document.querySelector("#trip-notes").value }));
  const shareUrl = `${location.href.split("#")[0]}#trip=${payload}`;
  if (navigator.share) {
    try {
      await navigator.share({ title: "My Mongolia journey · Nomad Journey", text: "A working itinerary draft.", url: shareUrl });
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
      console.warn("Native itinerary sharing failed.", error);
    }
  }
  try {
    await navigator.clipboard.writeText(shareUrl);
    showToast("Shareable draft link copied. Anyone with the link can see its itinerary notes.");
  } catch (error) {
    console.warn("Clipboard access is unavailable.", error);
    history.replaceState(null, "", `${location.pathname}${location.search}#trip=${payload}`);
    showToast("Trip link added to this page's address. Copy the address bar to share the draft.");
  }
});
document.querySelector("#print-itinerary").addEventListener("click", () => window.print());

const budgetCurrency = document.querySelector("#currency-select");
let exchangeRates;
let exchangeUpdated;
function getCost(selectId, customId) {
  const select = document.querySelector(`#${selectId}`);
  return select.value === "custom" ? Math.max(0, Number(document.querySelector(`#${customId}`).value) || 0) : Math.max(0, Number(select.value) || 0);
}
function formatMnt(amount, currency = "MNT") {
  return new Intl.NumberFormat("en", { style: "currency", currency, maximumFractionDigits: currency === "MNT" ? 0 : 2 }).format(amount);
}
function calculateBudget() {
  const travelers = Math.min(30, Math.max(1, Number(document.querySelector("#budget-travelers").value) || 1));
  const days = Math.min(90, Math.max(1, Number(document.querySelector("#budget-days").value) || 1));
  const stay = getCost("budget-stay", "custom-stay");
  const transport = getCost("budget-transport", "custom-transport");
  const food = getCost("budget-food", "custom-food");
  const extras = ["budget-tours", "budget-fees", "budget-activities", "budget-shopping", "budget-extras"]
    .reduce((sum, id) => sum + Math.max(0, Number(document.querySelector(`#${id}`).value) || 0), 0);
  const total = (stay * Math.max(days - 1, 0) + transport * days + food * days + extras) * travelers;
  document.querySelector("#budget-total").textContent = formatMnt(total);
  document.querySelector("#budget-person").textContent = formatMnt(total / travelers);
  document.querySelector("#budget-daily").textContent = formatMnt(total / travelers / days);
  const currency = budgetCurrency.value;
  document.querySelector("#currency-conversion-label").textContent = currency === "MNT" ? "MNT planning total" : `Indicative ${currency} conversion`;
  if (currency === "MNT") {
    document.querySelector("#budget-currency").textContent = formatMnt(total);
  } else if (exchangeRates && Number.isFinite(exchangeRates[currency])) {
    document.querySelector("#budget-currency").textContent = formatMnt(total * exchangeRates[currency], currency);
  } else {
    document.querySelector("#budget-currency").textContent = "Conversion unavailable";
  }
  document.querySelector("#fx-updated").textContent = exchangeUpdated
    ? `Rate source: open.er-api.com · ${exchangeUpdated}`
    : "Live exchange rate unavailable. No converted amount is estimated.";
}
document.querySelectorAll("#budget-travelers, #budget-days, #budget-stay, #budget-transport, #budget-food, .budget-extra, #custom-stay, #custom-transport, #custom-food").forEach((input) => {
  input.addEventListener("input", calculateBudget);
  input.addEventListener("change", calculateBudget);
});
["budget-stay", "budget-transport", "budget-food"].forEach((id) => {
  document.querySelector(`#${id}`).addEventListener("change", () => {
    const showCustom = ["budget-stay", "budget-transport", "budget-food"].some((selectId) => document.querySelector(`#${selectId}`).value === "custom");
    document.querySelector("#custom-costs").hidden = !showCustom;
    calculateBudget();
  });
});
budgetCurrency.addEventListener("change", calculateBudget);
async function refreshExchangeRates() {
  document.querySelector("#budget-currency").textContent = "Loading live rate…";
  document.querySelector("#currency-retry").disabled = true;
  try {
    const response = await fetch("https://open.er-api.com/v6/latest/MNT", { headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error(`Exchange-rate service returned ${response.status}`);
    const data = await response.json();
    if (data.result !== "success" || !data.rates || !data.time_last_update_utc) throw new Error("Exchange-rate response is incomplete");
    exchangeRates = data.rates;
    exchangeUpdated = new Date(data.time_last_update_utc).toLocaleString("en", { timeZone: "UTC", timeZoneName: "short" });
    calculateBudget();
  } catch (error) {
    console.warn("Live currency conversion is unavailable.", error);
    exchangeRates = undefined;
    exchangeUpdated = undefined;
    document.querySelector("#fx-updated").textContent = "Exchange-rate service unavailable. The MNT estimate is still shown.";
    calculateBudget();
  } finally {
    document.querySelector("#currency-retry").disabled = false;
  }
}
document.querySelector("#currency-retry").addEventListener("click", refreshExchangeRates);
calculateBudget();
refreshExchangeRates();

const savedChecks = getStorage("nomad-checklist", []);
document.querySelectorAll("[data-check]").forEach((checkbox) => {
  checkbox.checked = Array.isArray(savedChecks) && savedChecks.includes(checkbox.dataset.check);
});
function updateChecklist() {
  const checked = [...document.querySelectorAll("[data-check]:checked")].map((checkbox) => checkbox.dataset.check);
  setStorage("nomad-checklist", checked);
  document.querySelector("#checklist-progress").textContent = `${checked.length} of 10 ready`;
}
document.querySelectorAll("[data-check]").forEach((checkbox) => checkbox.addEventListener("change", updateChecklist));
updateChecklist();
document.querySelector("#clear-checklist").addEventListener("click", () => {
  document.querySelectorAll("[data-check]").forEach((checkbox) => { checkbox.checked = false; });
  updateChecklist();
});

function assistantReply(message) {
  const text = message.toLocaleLowerCase();
  if (text.includes("season") || text.includes("weather") || text.includes("when")) {
    return "As a broad guide, June–August is the popular warmer travel window, while winter is very cold in many regions. This is general climate context—not a forecast. Check local conditions and current travel advice before choosing dates.";
  }
  if (text.includes("pack") || text.includes("clothes")) {
    return "Start with adaptable layers, personal medication and copies of your travel documents. The right gear depends on region, season and activity. Open the checklist below, then check specialist advice for your itinerary.";
  }
  if (text.includes("visa") || text.includes("entry")) {
    return "Visa rules depend on your passport and can change. Please verify directly with Mongolia’s Immigration Agency and your government’s current travel advice before booking.";
  }
  if (text.includes("budget") || text.includes("cost") || text.includes("price")) {
    return "Try the editable budget estimator below. Its default inputs are clearly marked sample values—not local quotes—and should be replaced with current prices from your providers.";
  }
  if (text.includes("7 day") || text.includes("seven day") || text.includes("itinerary")) {
    return "A week is a useful starting point for one region rather than a rushed country-wide loop. Pick a main area, add realistic road time, and build your own day-by-day draft with the planner.";
  }
  if (text.includes("gobi")) {
    return "The Gobi covers a huge area. Think about travel time between sites, water, fuel and an experienced local driver. Explore the Gobi listing and confirm current access before setting out.";
  }
  return "I’m a guide demo, not a connected AI. Try asking about seasons, the Gobi, packing, a visa, an itinerary or planning costs. For anything that changes, check an official source or local provider.";
}
function sendAssistantMessage(message) {
  const thread = document.querySelector("#assistant-messages");
  const userMessage = document.createElement("p");
  userMessage.className = "assistant-message assistant-user";
  userMessage.textContent = message;
  const answer = document.createElement("p");
  answer.className = "assistant-message assistant-reply";
  answer.textContent = assistantReply(message);
  thread.append(userMessage, answer);
  thread.scrollTop = thread.scrollHeight;
}
document.querySelector("#assistant-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.querySelector("#assistant-input");
  const message = input.value.trim();
  if (message) sendAssistantMessage(message);
  input.value = "";
});
document.querySelectorAll(".prompt-chips button").forEach((button) => button.addEventListener("click", () => sendAssistantMessage(button.textContent)));

const translations = {
  en: { navTours: "Tours", navDestinations: "Destinations", navStyles: "Travel styles", navMap: "Map", navStay: "Stay & eat", navGuide: "Travel guide", signIn: "Sign in", planTrip: "Plan my trip", heroTitle: "Explore Mongolia<br />with those who know<br /><em>every horizon.</em>", heroDescription: "From the Gobi to the Altai, find ideas shaped by local knowledge, cultural depth, and unforgettable landscapes.", finderTitle: "Find your perfect journey.", finderButton: "Find matching journeys" },
  mn: { navTours: "Аялал", navDestinations: "Очих газрууд", navStyles: "Аяллын хэв маяг", navMap: "Газрын зураг", navStay: "Буудал ба хоол", navGuide: "Аяллын гарын авлага", signIn: "Нэвтрэх", planTrip: "Аяллаа төлөвлөх", heroTitle: "Монголыг<br />мэддэг хүмүүстэй<br /><em>хаяа бүрийг нээ.</em>", heroDescription: "Говьгоос Алтай хүртэл, орон нутгийн мэдлэгээр аялах санаагаа олоорой.", finderTitle: "Өөрт тохирох аяллаа олоорой.", finderButton: "Тохирох аялал хайх" },
  ko: { navTours: "투어", navDestinations: "여행지", navStyles: "여행 스타일", navMap: "지도", navStay: "숙박 & 식사", navGuide: "여행 가이드", signIn: "로그인", planTrip: "여행 계획하기", heroTitle: "몽골을 잘 아는 사람들과<br />함께 떠나는<br /><em>끝없는 여정.</em>", heroDescription: "고비에서 알타이까지, 현지의 지식과 문화가 담긴 특별한 여행을 만나보세요.", finderTitle: "나에게 맞는 여행을 찾아보세요.", finderButton: "맞춤 여행 찾기" },
  zh: { navTours: "旅行路线", navDestinations: "目的地", navStyles: "旅行方式", navMap: "地图", navStay: "住宿与美食", navGuide: "旅行指南", signIn: "登录", planTrip: "规划行程", heroTitle: "与真正了解蒙古的人<br />一同探索<br /><em>每一道地平线。</em>", heroDescription: "从戈壁到阿尔泰，探索融合当地知识、文化与壮丽风光的旅程。", finderTitle: "找到适合你的旅程。", finderButton: "查找合适路线" }
};
document.querySelector("#language-select").addEventListener("change", (event) => {
  const language = event.target.value;
  const dictionary = translations[language];
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) element.textContent = dictionary[key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const key = element.dataset.i18nHtml;
    if (dictionary[key]) element.innerHTML = dictionary[key];
  });
  showToast(language === "en" ? "English selected." : "Primary navigation and the journey finder are translated. Detailed guide content is currently in English.");
});
document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#contact-feedback").textContent = "Form preview only. Nothing was sent or stored; connect a secure contact service to receive enquiries.";
});
document.querySelector("#newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#newsletter-feedback").textContent = "Preview only — no email was saved and no newsletter was sent.";
});
document.querySelector(".favorite-destination").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const current = getStorage("nomad-favorites", []);
  const favorites = Array.isArray(current) ? current : [];
  const id = button.dataset.placeId;
  const updated = favorites.includes(id) ? favorites.filter((favorite) => favorite !== id) : [...favorites, id];
  if (setStorage("nomad-favorites", updated)) {
    button.setAttribute("aria-pressed", String(updated.includes(id)));
    button.textContent = updated.includes(id) ? "♥ Saved" : "♡ Save place";
  }
});
document.querySelector("#map-route-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const destination = destinations.find((place) => place.id === document.querySelector("#route-destination").value);
  if (!destination) return;
  const origin = [47.9184, 106.9177];
  const [lat1, lon1] = origin.map((degree) => degree * Math.PI / 180);
  const [lat2, lon2] = destination.coordinates.map((degree) => degree * Math.PI / 180);
  const haversine = 2 * 6371 * Math.asin(Math.sqrt(Math.sin((lat2 - lat1) / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin((lon2 - lon1) / 2) ** 2));
  document.querySelector("#map-route-result").textContent = `Approx. ${Math.round(haversine)} km straight-line distance from Ulaanbaatar; actual road travel differs.`;
  window.open(`https://www.google.com/maps/dir/?api=1&origin=Ulaanbaatar%2C+Mongolia&destination=${encodeURIComponent(`${destination.name}, Mongolia`)}`, "_blank", "noopener,noreferrer");
});

const sections = [...document.querySelectorAll("main > section[id]")].filter((section) =>
  document.querySelector(`.nav-link[href="#${section.id}"]`)
);
if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    document.querySelectorAll(".nav-link").forEach((link) => {
      const active = link.getAttribute("href") === `#${visible.target.id}`;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }, { threshold: [0.15, 0.4, 0.7], rootMargin: "-78px 0px -35% 0px" });
  sections.forEach((section) => navObserver.observe(section));
}
