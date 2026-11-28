const svgNS = "http://www.w3.org/2000/svg";

const zone = (id, x, y, w, h, name, note, variant = "road", options = {}) => ({ id, type: "zone", x, y, w, h, name, note, variant, ...options });
const building = (id, x, y, w, h, name, note, options = {}) => ({ id, type: "building", x, y, w, h, name, note, ...options });
const room = (id, x, y, w, h, name, note, variant = "ward", options = {}) => ({ id, type: "room", x, y, w, h, name, note, variant, ...options });
const bridge = (id, x, y, w, h, name, note, angle = 0, options = {}) => ({ id, type: "bridge", x, y, w, h, name, note, angle, ...options });
const cable = (id, x1, y1, x2, y2, name, note, options = {}) => ({ id, type: "cable", x1, y1, x2, y2, name, note, ...options });
const wall = (id, x1, y1, x2, y2, name, note, options = {}) => ({ id, type: "wall", x1, y1, x2, y2, name, note, ...options });
const object = (id, x, y, name, note, kind = "object", options = {}) => ({ id, type: "object", x, y, w: options.w ?? 1, h: options.h ?? 1, name, note, kind, ...options });
const rubble = (id, x, y, w, h, name, note, options = {}) => ({ id, type: "rubble", x, y, w, h, name, note, ...options });
const stairs = (id, x, y, w, h, name, note, options = {}) => ({ id, type: "stairs", x, y, w, h, name, note, ...options });
const portal = (id, x, y, w, h, name, note, options = {}) => ({ id, type: "portal", x, y, w, h, name, note, ...options });
const gm = (id, x, y, w, h, name, note, options = {}) => ({ id, type: "gm", x, y, w, h, name, note, gm: true, ...options });

const bellwardConnections = [
  bridge("bridge-north", 13.5, 9, 10, 2, "North Roof Bridge", "Primary bridge between survivor roofs and Bell Tower.", 0, { key: 11 }),
  bridge("bridge-east", 24, 22.5, 2, 4, "East Tenement Drop Bridge", "Connects the upper tenement to the market deck; can be raised from the tenement.", 0),
  bridge("bridge-market-west", 13, 35.25, 2.5, 1.5, "Market West Walk", "Connects the upper workshop to the market deck, not to the ground-level Ash House.", 0),
  bridge("bridge-market-east", 26, 34, 2, 1.5, "Market East Walk", "Ends on a surviving upper landing in the Counting House ruin.", 0),
  bridge("bridge-workshop", 12.5, 43, 11, 1.5, "Cablewarden Walk", "Protected upper-level route between workshop and Hospice Line Station.", 0, { key: 12 }),
  bridge("bridge-return", 24, 48, 2, 4, "Return House Walk", "Runs south from the Hospice Line Station to the upper entrance of the House of Returning Knives; carries evacuation litters.", 0),
  cable("hospice-line", 27.5, 39, 28, 0, "Severed Hospice Line", "The cable once continued north from the upper station to the isolated Hospice.", { key: 13 }),
  cable("hospice-anchor-tail", 27.5, 39, 27, 55, "Hospice Anchor Tail", "Load-bearing continuation from the Hospice station relay down to its keeper anchor beneath the Return House. This is not a passenger route."),
  cable("black-line", 28, 53, 36, 45, "Black Line to the Archive", "Separate Archive route with its own Return House mounting. Restore it using the recovered Hospice winch; the cellar keeper anchors the Hospice food route, not this line.", { key: 14 }),
  cable("west-guide", 6, 18, 5, 46, "Western Guide Cable", "Safety hand line between occupied western upper levels.")
];

const maps = [
  {
    id: "teufeldorf",
    tab: "1. Bellward Roofs",
    title: "Teufeldorf: Bellward Roofs",
    level: "upper",
    kind: "Settlement rooftop evacuation map",
    drawing: "Draw upper-storey interiors, occupied roof decks, stairs and elevated connections. Do not draw ground-floor streets, furnaces, rubble or roofless ruins as upper terrain. Other-level references are optional dashed outlines, not surfaces to stand on.",
    purpose: "The inhabited heart of Teufeldorf, built vertically above streets surrendered to the Mist. Use it for first contact, the Hospice rescue route, the Return Roll evacuation, and Red Lukas's attempt to seize the mirror road.",
    tactical: [
      "This is the occupied upper-level plan, including rooms and roof decks, not a second copy of the ground floor.",
      "Wooden bridges provide ordinary movement. Dashed cable lines support clipped travel, baskets, and zip-line movement.",
      "The House of Returning Knives is the party's arrival point and the final evacuation gate.",
      "Red Lukas attacks infrastructure: bell tower, cable winches, bridge anchors, and the mirror approach."
    ],
    states: [
      "Day: market open, occupied roofs lit, all intact bridges usable.",
      "Deep Bell: lower streets fill with Mist; only lantern-coded routes are reliable.",
      "Evacuation: Return Roll queues use upper platforms and the Return House Walk, not the street below.",
      "Merry Dead assault: enable GM overlays for breach points and cut-line targets."
    ],
    palette: ["#263331", "#575349", "#81745d", "#805936", "#c3a15b", "#8f302d"],
    features: [
      zone("mist-west", 0, 0, 5, 64, "Western Mist", "Buildings beyond this bank appear and disappear between bell strokes.", "mist"),
      zone("mist-east", 32, 0, 4, 64, "Eastern Mist", "The Archive and other districts lie beyond reliable sight.", "mist"),
      zone("main-street", 14, 0, 8, 64, "Drowned Street (below)", "Ground-level street; reference only, not upper-level terrain.", "road", { context: "below" }),
      zone("market-square", 14.5, 25, 12.5, 13, "Market Underway (below)", "Ground-level arcade beneath the market deck; reference only.", "yard", { context: "below" }),
      building("bell-tower", 23, 3, 8, 11, "Bell Tower", "Controls the Deep Bell, route warnings, and district lantern code.", { key: 1 }),
      room("bell-room", 24, 4, 6, 5, "Bell Chamber", "Ropes, signal cards, and the heavy Deep Bell.", "secure"),
      stairs("bell-stairs", 27.5, 9, 2, 4, "Tower Stair", "Steep stair to the roof signal platform."),
      object("deep-bell", 26.5, 6.2, "The Deep Bell", "Its note closes doors, darkens lower lanterns, and ends ordinary street travel.", "light", { w: 1.5, h: 1.5 }),
      building("north-roofs", 5, 5, 9, 15, "North Survivor Roofs", "Canvas shelters, rain catchers, and sleeping lofts above abandoned lower floors.", { key: 2 }),
      room("north-loft-a", 6, 6, 7, 5, "Family Loft", "Four households share cooking space and roof access."),
      room("north-loft-b", 6, 12, 7, 6, "Lantern Children's Loft", "Signal paint, spare lantern shutters, and narrow crawl routes."),
      stairs("upper-north-stair", 11, 16, 1.5, 2, "North Stair Hatch", "Matches the North Roof Stair on the ground plan."),
      building("east-tenement", 20, 16, 11, 8, "East Tenement", "Occupied upper floor with a barricaded Mist-level entrance.", { key: 3 }),
      room("east-common", 21, 17, 9, 5.5, "Common Roof Hall", "Communal meals, witness meetings, and paired-travel assignments."),
      stairs("upper-east-stair", 28.5, 19, 1.2, 3, "East Stair Hatch", "Matches the East Roof Stair on the ground plan."),
      building("cablewarden", 4.5, 35, 9.5, 12, "Cablewarden Workshop", "Mara Vey's workshop, anchor forge, and emergency rope store.", { key: 4 }),
      room("forge", 5.5, 36, 4, 5, "Upper Repair Room", "Hook molds and assembly benches; the working forge and its fire are on the ground floor.", "secure"),
      room("rope-store", 9.8, 36, 3.2, 9.5, "Rope Store", "Coils, harnesses, hooks, and two emergency basket lines.", "ward"),
      object("workshop-winch", 7, 43, "Heavy Winch", "Can tension one severed bridge or haul a litter basket.", "object", { w: 2, h: 2 }),
      stairs("upper-workshop-stair", 11, 42, 1.5, 3.5, "Workshop Stair Hatch", "Matches the Workshop Roof Stair on the ground plan."),
      building("wound-market", 14.5, 26, 12.5, 11, "The Wound Market", "Upper trading deck above the ground arcade, separate from the Ash House and workshop.", { key: 5 }),
      room("market-canopy", 15.25, 27, 11, 9, "Upper Market Deck", "Walkable trading deck under a lightweight canopy; stalls make it difficult terrain.", "ward"),
      object("market-table-1", 16, 29, "Oil and Lantern Stall", "Colored shutters, lamp oil, and wick bundles.", "object", { w: 2.5, h: 1 }),
      object("market-table-2", 22, 29, "Rope and Hook Stall", "Harness clips, short safety lines, and grapnels.", "object", { w: 3, h: 1 }),
      object("market-fire", 19.5, 34, "Witness Fire", "Public promises are spoken before this upper-deck brazier.", "fire", { w: 1.5, h: 1.5 }),
      building("hospice-station", 23, 39, 9, 10, "Hospice Line Station", "Passenger terminal and relay pulley for the Hospice food route. Its load-bearing tail ends at the cellar keeper beneath the Return House.", { key: 6 }),
      room("station-platform", 24, 40, 7, 5, "Rescue Platform", "Litter hooks, signal flags, and the empty main cable drum.", "secure"),
      object("empty-drum", 27, 46, "Empty Cable Drum", "The replacement line cannot be cast until the Hospice winch is recovered.", "object", { w: 2, h: 2 }),
      stairs("upper-station-stair", 29, 45, 1.5, 2.5, "Station Stair Hatch", "Matches the Station Roof Stair on the ground plan."),
      building("return-house", 7, 51, 22, 11, "House of Returning Knives", "Abandoned Ba'al Verzi receiving station and endpoint of the Wachterhaus mirror.", { key: 7 }),
      room("arrival-chamber", 10, 54, 10, 6, "Arrival Chamber", "The restored mirror opens here. Returning companies are recorded in its glass.", "secure"),
      room("inspection-room", 21, 53, 6, 7, "Inspection Room", "Old weapon racks, cleansing basin, and contract-verification seals.", "archive"),
      stairs("upper-return-stair", 17, 54, 2, 3, "Mirror Chamber Stair", "Matches the stair from the ground-floor operative cells; arrives clear of the mirror."),
      portal("return-mirror", 13, 58, 5, 1.2, "Wachterhaus Mirror", "One-way arrival gate until the Archive accepts failure and issues the Return Roll.", { key: 8 }),
      object("return-bell", 24, 56, "Dead Archive Bell", "Once summoned Archive transport. Its cable has been severed.", "light", { w: 1.2, h: 1.2 }),
      object("archive-line-anchor", 28, 53, "Separate Archive Mounting", "The Black Line uses this independent mounting, not the broken Hospice keeper in the cellar.", "object", { w: .75, h: 1.5 }),
      building("ash-house", 5, 23, 6.5, 9, "Ash House (below)", "Cremation shelter on the ground plan, not a playable upper room.", { key: 9, context: "below" }),
      building("east-ruin", 27, 25, 5, 11, "Counting House Shell (below)", "Ground-floor shell and rubble; only the small marked upper landing survives.", { key: 10, context: "below" }),
      room("counting-landing", 27, 33.5, 4, 2.5, "Counting House Upper Landing", "Surviving boarded landing reached by Market East Walk; the rest of the ruin is below.", "ward"),
      building("southwest-ruin", 5, 47.5, 7, 3, "Broken Dye House (below)", "Roofless ground-level ruin; not an upper evacuation platform.", { context: "below" }),
      ...bellwardConnections,
      object("lantern-north", 15, 7, "Green Route Lantern", "Green means the North Roof Bridge is safe.", "light"),
      object("lantern-market", 15, 39, "Amber Route Lantern", "Amber means paired travel and clipped lines required.", "light"),
      object("water-cistern", 23, 33, "Rain Cistern", "Upper-deck rain storage, distinct from the covered well in the ground arcade.", "water", { w: 2, h: 2 }),
      rubble("street-collapse", 15, 18, 4.5, 5, "Street Sinkhole (below)", "Ground-floor key 17: broken street paving over collapsed cellars, not rooftop rubble.", { context: "below" }),
      gm("lukas-entry", 0.5, 15, 5, 8, "Merry Dead Entry", "Red Lukas's riders reach the Bellward through this Mist bank.", { key: "G1" }),
      gm("predator-nest", 15, 18, 4.5, 5, "Mist Predator Nest Below", "Eyeless predators occupy the ground-level sinkhole, not this upper layer.", { key: "G2", context: "below" }),
      gm("cut-target", 23, 42, 9, 4, "Line-Cutting Objective", "Merry Dead attempt to seize the station and cut the rescue line.", { key: "G3" }),
      gm("bridgehead", 9, 53, 18, 8, "Red Lukas Bridgehead", "If the assault clock fills, Lukas occupies the Return House.", { key: "G4" })
    ]
  },
  {
    id: "teufeldorf-ground",
    tab: "2. Bellward Ground",
    title: "Teufeldorf: Bellward Ground Floor",
    level: "ground",
    kind: "Mist-level settlement map",
    drawing: "Draw streets, ground-floor interiors, furnaces, vats, rubble and stairs. Key 17 is a sinkhole in the street, not a building or roof. Upper bridges and cables appear only as optional dashed references; do not draw them as ground walkways.",
    purpose: "The abandoned streets and lower interiors directly beneath the Bellward roofs. This layer aligns square-for-square with the rooftop map and supports falls, rescue descents, Mist-predator hunts, street barricades, and movement beneath the bridges.",
    tactical: [
      "Building footprints and matching stair hatches align square-for-square with the upper-level plan.",
      "Other-level references show overhead bridges and cables as dashed outlines only; creatures can pass beneath them.",
      "After the Deep Bell, exposed streets and unsealed rooms become lightly obscured by Mist.",
      "Barricaded stairs are the principal transitions to the inhabited roof layer; collapsed cellars create predator routes."
    ],
    states: [
      "Day: thin Mist, salvage parties may enter in clipped pairs.",
      "Deep Bell: roads become lightly obscured and Mist pockets become heavily obscured.",
      "Predator hunt: enable GM overlays for nests, drains, and ambush passages.",
      "Merry Dead assault: undead use streets to reach anchor stairs and attack bridges from below."
    ],
    palette: ["#202c2b", "#454943", "#625d52", "#735238", "#a1844d", "#812e2b"],
    features: [
      zone("ground-mist-west", 0, 0, 5, 64, "Western Mist", "The street edge dissolves into the Mist beyond the mapped block.", "mist"),
      zone("ground-mist-east", 32, 0, 4, 64, "Eastern Mist", "Collapsed alleys vanish into the Mist toward the Archive district.", "mist"),
      zone("ground-main-street", 14, 0, 8, 64, "The Drowned Street", "Cobbles, open drains, and knee-deep Mist after the Deep Bell.", "road", { key: 1 }),
      zone("ground-market-square", 14.5, 25, 12.5, 13, "Market Underway", "Street-level arcade beneath the upper market deck.", "yard"),

      building("ground-bell-tower", 23, 3, 8, 11, "Bell Tower Ground Floor", "Stone base beneath the Deep Bell and its counterweights.", { key: 2 }),
      room("bell-weight-well", 24, 4, 3, 5, "Bell Weight Well", "A deep shaft where the bell counterweight descends.", "secure"),
      room("bell-guardroom", 27.5, 4, 2.5, 5, "Bell Guardroom", "Route cards, shutter keys, and an exterior murder slit.", "ward"),
      stairs("ground-bell-stairs", 27.5, 9, 2, 4, "Bell Tower Stair", "Matches the stair reaching the roof signal platform.", { key: 3 }),
      object("bell-counterweight", 24.7, 5.5, "Bell Counterweight", "Cutting its chain disables the Deep Bell and drops a heavy iron weight.", "object", { w: 1.4, h: 2 }),

      building("ground-north-tenement", 5, 5, 9, 15, "North Tenement Ground Floor", "Abandoned homes beneath the occupied survivor roofs.", { key: 4 }),
      room("tenement-kitchen", 6, 6, 3, 6, "Abandoned Kitchen", "Rotten table, cold stove, and claw marks around the flue.", "ward"),
      room("tenement-parlor", 9.5, 6, 3.5, 6, "Shuttered Parlor", "Furniture piled against the street-facing windows.", "ward"),
      room("tenement-bedrooms", 6, 12.5, 4, 6, "Lost Bedrooms", "Four cramped rooms with safety lines still tied to bed frames.", "ward"),
      room("tenement-entry", 10.5, 12.5, 2.5, 6, "Barricaded Entry", "The street door opens inward behind a heavy cabinet.", "secure"),
      stairs("north-roof-stair", 11, 16, 1.5, 2, "North Roof Stair", "Locked hatch to the Lantern Children's loft.", { key: 5 }),
      object("north-stove", 7, 8, "Cold Iron Stove", "The flue reaches the occupied roof and can carry sound.", "object", { w: 1.2, h: 1.2 }),

      building("ground-east-tenement", 20, 16, 11, 8, "East Tenement Ground Floor", "Flooded shop rooms beneath the common roof hall.", { key: 6 }),
      room("east-shop", 21, 17, 5, 5.5, "Flooded Chandler Shop", "Broken lanterns and ankle-deep black water.", "ward"),
      room("east-store", 26.5, 17, 3.5, 5.5, "Lamp-Oil Store", "Three intact oil jars remain behind a swollen door.", "secure"),
      stairs("east-roof-stair", 28.5, 19, 1.2, 3, "East Roof Stair", "Barricaded stair matching the occupied tenement above.", { key: 7 }),
      object("east-cistern-drain", 23, 20, "Floor Drain", "Mist predators can flatten through this drain.", "water", { w: 1.2, h: 1.2 }),

      building("ground-ash-house", 5, 23, 6.5, 9, "Ash House Ground Floor", "Cremation chamber, corpse receiving door, and ash bins.", { key: 8, ruin: true }),
      room("ground-crematory", 6, 24, 4.5, 5, "Crematory", "Brick furnace with enough heat to repel Mist predators.", "secure"),
      room("ash-receiving", 6, 29.2, 4.5, 1.8, "Corpse Receiving", "Low exterior door and two iron handcarts.", "ward"),
      object("crematory-furnace", 7, 25.5, "Crematory Furnace", "Can flood the room with bright fire if fed oil.", "fire", { w: 2.2, h: 1.8 }),
      object("ash-cart", 8.2, 29.5, "Iron Corpse Cart", "Heavy wheeled cover that can block the receiving door.", "object", { w: 1.8, h: 1 }),

      building("ground-market", 14.5, 26, 12.5, 11, "Wound Market Ground Arcade", "Separate footprint east of the Ash House and workshop, beneath the upper trading deck.", { key: 9 }),
      room("market-west-store", 15.25, 27, 3.25, 4, "Oil Store", "Lamp oil, colored glass, and fire risk.", "secure"),
      room("market-east-store", 23, 27, 3, 4, "Rope Store", "Damaged harnesses and salvage hooks.", "ward"),
      room("market-cellar-shop", 15.25, 32, 3.25, 4, "Closed Provisioner", "Food stores spoiled except for sealed salt jars.", "ward"),
      room("market-witness-room", 23, 32, 3, 4, "Old Witness Room", "Soundproof booth used for private promises.", "secure"),
      zone("market-lane", 19, 27, 3.5, 9, "Covered Market Lane", "Open passage through the arcade at street level.", "road"),
      object("market-ground-cart", 19.25, 31, "Abandoned Handcart", "Provides half cover and obstructs the lane when overturned.", "object", { w: 2.5, h: 1.4 }),
      object("market-ground-well", 20, 34, "Covered Well", "Ground-level well; the lid is chained against things climbing from below.", "water", { w: 1.6, h: 1.6 }),

      building("ground-east-ruin", 27, 25, 5, 11, "Collapsed Counting House", "Same unstable shell visible from the roof layer.", { key: 10, ruin: true }),
      room("counting-vault", 28, 26, 3, 4, "Counting Vault", "A jammed iron safe and ledgers reduced to pulp.", "secure"),
      rubble("ground-east-rubble", 27.5, 30, 4, 6, "Counting House Collapse", "Difficult terrain with a crawlspace into the drain network."),

      building("ground-cablewarden", 4.5, 35, 9.5, 12, "Cablewarden Ground Workshop", "Lower forge, anchor stores, and Mara Vey's barricaded stair.", { key: 11 }),
      room("ground-anchor-forge", 5.5, 36, 4, 5, "Working Forge", "The only routinely occupied ground-floor room by day.", "secure"),
      room("anchor-store", 9.8, 36, 3.2, 5, "Anchor Store", "Iron spikes, wall eyes, and bridge bolts.", "ward"),
      room("workshop-cellar", 5.5, 41.5, 5, 4, "Cable Cellar", "Heavy rope kept dry in hanging tarred bundles.", "ward"),
      stairs("workshop-roof-stair", 11, 42, 1.5, 3.5, "Workshop Roof Stair", "Locked stair beneath the rooftop Rope Store.", { key: 12 }),
      object("ground-forge-fire", 7, 38, "Anchor Forge Fire", "Usually banked; can provide a bright refuge.", "fire", { w: 1.5, h: 1.5 }),
      object("anchor-crates", 7, 43, "Anchor Crates", "Dense iron fittings provide half cover.", "object", { w: 3, h: 1.5 }),

      building("ground-hospice-station", 23, 39, 9, 10, "Hospice Station Ground Floor", "Counterweight and relay room beneath the food-route platform. Its cable tail terminates at the Return House cellar keeper.", { key: 13 }),
      room("station-weight-room", 24, 40, 4, 5, "Cable Weight Room", "Suspended stone weights can be released as a trap.", "secure"),
      room("station-shelter", 28.5, 40, 2.5, 5, "Line Crew Shelter", "Four bunks and a sealed signal locker.", "ward"),
      stairs("station-roof-stair", 29, 45, 1.5, 2.5, "Station Roof Stair", "Connects directly to the Rescue Platform.", { key: 14 }),
      object("station-weights", 25, 42, "Cable Counterweights", "Three suspended blocks occupying a vertical shaft.", "object", { w: 2, h: 2 }),

      building("ground-dye-ruin", 5, 47.5, 7, 3, "Broken Dye House", "Roofless ground-level shell, separate from the Return House; not an upper bridge landing.", { ruin: true }),
      object("dye-vat", 7, 48.25, "Black Dye Vat", "Opaque stagnant liquid conceals a drain grate.", "water", { w: 2, h: 1.5 }),

      building("ground-return-house", 7, 51, 22, 11, "House of Returning Knives Ground Floor", "Decontamination rooms, furnaces, cells, and stairs beneath the mirror chamber.", { key: 15 }),
      room("return-cleansing", 8, 52, 6, 8, "Weapon Cleansing", "Salt troughs, acid basin, and numbered racks.", "secure"),
      room("return-cells", 14.5, 52, 6, 8, "Compromised Operative Cells", "Three barred cells for assassins who returned altered.", "secure"),
      room("return-furnace", 21, 52, 6.5, 4, "Disposal Furnace", "Large enough for clothing, weapons, or a body.", "secure"),
      room("return-records", 21, 56.5, 6.5, 3.5, "Receiving Records", "Rotting report forms and an empty Writ stand.", "archive"),
      stairs("return-mirror-stair", 17, 54, 2, 3, "Mirror Chamber Stair", "Rises to the Wachterhaus mirror chamber on the upper map, clear of the mirror itself.", { key: 16 }),
      stairs("anchor-vault-hatch", 24, 58, 1.5, 2, "Anchor Vault Service Hatch", "Descends 10 feet to the subterranean Anchor Vault. Initially jammed by a broken keeper-beam fragment below; it can be cleared from below or forced from above with tools and time. Once open, this is the short return route.", { key: 18, destination: "subterranean" }),
      object("cleansing-basin", 10, 55, "Silver Cleansing Basin", "Tarnished basin etched with contract-verification marks.", "water", { w: 2.5, h: 1.5 }),
      object("return-ground-furnace", 23, 53.2, "Disposal Fire", "Dormant but still connected to an oil reservoir.", "fire", { w: 2, h: 1.5 }),

      ...bellwardConnections.map(feature => ({
        ...feature, id: `overhead-${feature.id}`, key: undefined, context: "above",
        name: `Overhead ${feature.name}`, note: `Above this floor; not ground-level terrain. ${feature.note}`
      })),

      zone("street-sinkhole", 15, 18, 4.5, 5, "Street Sinkhole", "Key 17 is a hole through broken street paving, west of the East Tenement, not on top of it. Descend 10 feet by rope or ladder to subterranean key 1; the rubble rim is not a raised platform.", "shaft", { key: 17 }),
      object("street-brazier", 17, 39, "Dead Street Brazier", "Can be relit with one flask of oil.", "fire", { w: 1.5, h: 1.5 }),
      object("drain-grate", 19, 12, "Main Drain Grate", "Bent upward from below; a Small creature can squeeze through.", "water", { w: 1.5, h: 1.5 }),

      gm("ground-predator-nest", 15, 18, 4.5, 5, "Mist Predator Brood Below", "The subterranean encounter uses two Breath Hounds in the Broken Cistern and one Hearth Leech in the Anchor Vault. These are this same brood, not three additional street monsters.", { key: "G1" }),
      gm("ground-drain-route", 17, 11, 5, 25, "Predator Drain Route", "Predators can move between marked drains without crossing open streets.", { key: "G2" }),
      gm("ground-lukas-street", 14, 38, 8, 18, "Merry Dead Street Advance", "Undead move north from the Return House toward the Hospice Station.", { key: "G3" }),
      gm("ground-anchor-sappers", 9, 39, 18, 7, "Bridge Sapper Zone", "Merry Dead attack the overhead Cablewarden Walk from below.", { key: "G4" }),
      gm("ground-return-ambush", 8, 51, 20, 10, "Return House Ambush", "Red Lukas waits below while evacuees queue on the roof walk.", { key: "G5" })
    ]
  },
  {
    id: "teufeldorf-subterranean",
    tab: "3. Bellward Below",
    title: "Teufeldorf: Bellward Subterranean",
    level: "subterranean",
    kind: "Cellar exploration and anchor-repair encounter",
    drawing: "Draw five cellar rooms and the connecting stone passages, 10 feet below the street, on the same 36 by 64 grid. Dark space outside them is solid earth or masonry, not a walkable floor or open pit. The ladder in key 1 lies directly under ground-floor 17. Other-level references show the street opening and Return House footprint above.",
    purpose: "Restore the Hospice food route's buried keeper anchor beneath the Return House. Its clerics provide Teufeldorf's daily food; recent Merry Dead attacks have isolated them. Clear the cellar brood, repair the keeper and stop the external anchor-breaking threat so the repair lasts. The Archive Black Line has a separate mounting.",
    tactical: [
      "Ground 17 descends to key 1; follow the passages south through keys 2, 3 and 4 to key 5.",
      "The passages are 10 feet wide. Rubble and shallow cistern water are marked difficult terrain; other floors are clear.",
      "The floor is dark except for carried light. Mist obscures only the marked cistern pool and leech drain; it is not magical darkness or blanket concealment.",
      "The service ladder in key 5 returns to ground-floor key 18. Clearing the broken iron fragment opens a shorter route for workers and supplies.",
      "Use the Encounter section for the shared three-creature roster, repair tasks, load-test sequence and failure consequences."
    ],
    states: [
      "Arrival: ground 17 is open; the Return House service hatch is jammed; the anchor is unloaded.",
      "Disturbance: moving through the cistern rubble or striking metal rouses the two hounds. The leech stays by its drain until approached or drawn out.",
      "Repair: unload and reseat the intact block, replace the destroyed iron keeper beam, and drive its locking keys. Completed work remains completed after a failed check.",
      "Testing: recover the Hospice winch first, then test empty basket, secured cargo and finally a crewed crossing.",
      "Ready: both repairs and all three load cycles are complete; Hospice food and patient transport can resume. The anchor-breaking attacker must also be stopped."
    ],
    palette: ["#151817", "#4f534d", "#766e62", "#735238", "#b18b4e", "#813531"],
    encounter: {
      party: "Six level-8 PCs",
      lowBudget: 6000,
      statblocks: "https://homebrewery.naturalcrit.com/share/2GWtc9P8Y7RA",
      creatures: [
        { name: "Breath Hound", count: 2, xp: 1100, area: "key 2, Broken Cistern" },
        { name: "Hearth Leech", count: 1, xp: 2300, area: "key 5, Anchor Vault" }
      ],
      sections: [
        { title: "Briefing", text: "Mara points out the broken iron keeper, not damaged stone. This block anchors the Hospice route: the station is a relay and the cable tail terminates here. The Archive's Black Line has an independent mounting. A transverse iron beam captures the sound block against cable pull; recent Merry Dead force destroyed that keeper. Replace it with the prefitted stock in key 3, not new masonry or timber props. The Hospice winch is still required." },
        { title: "Food and the second objective", text: "The Hospice clergy create the settlement's staple food and water. Create Food and Water produces 45 pounds of food and 30 gallons of water per casting; uneaten food spoils after 24 hours, so magical food cannot be stockpiled indefinitely. Mundane reserves and the clergy roster are not fixed. Recent Merry Dead attacks deliberately threaten the upper cable routes. Repairing the keeper is only half the rescue: stop the anchor-breaking attacker before it destroys the replacement. The attacker must be a horrifying threat visually unrevealed beyond 15 feet; its final identity and mechanics remain open, not a siege cart." },
        { title: "Predator encounter", text: "These three creatures are the brood already marked beneath ground 17, not an extra wave. The two hounds start in key 2; the leech starts in key 5. If they join one fight, count all three together. Use the Teufeldorf Mist Predators statblocks; CRs are estimated and unplaytested. For depleted PCs, remove one hound. Repairs and confined terrain add pressure not represented by monster XP." },
        { title: "Approach and counterplay", text: "A secured rope or ladder makes the 10-foot entry routine; do not roll separately for every careful descent. Cistern noise alerts the hounds, but slow scouting can reveal their sleeping positions. An unattended heat source can draw the leech away before fighting, not control it during combat. Daylight or a brightly lit Hallow area invokes the statblocks' homebrew Light Aversion; ordinary lanterns do not. The drain is a predator escape, not an undiscovered party route to the Archive." },
        { title: "Repair 1: reseat the block", text: "Unload and secure the cable first. Remove the broken keeper fragments, then use crowbars and the permanent guides to reseat the sound stone block until its slot aligns with both pier sockets. With tools and 5 uninterrupted minutes, this succeeds without a roll. If rushed, spend actions on DC 15 Strength (Athletics) checks; two successes complete this task. Each PC can attempt one work check per round. A failed check spends the action but does not erase successes." },
        { title: "Repair 2: replace the keeper beam", text: "Slide a prefitted iron keeper beam from key 3 through the block's iron-lined slot and fully into both foundation sockets, then drive the removable wedge keys at its ends. This follows reseating. A hammer, crowbar and 5 uninterrupted minutes complete the task without a roll; no stonework or on-site forging is needed. If rushed, spend actions on DC 15 Strength checks using Smith's Tools or other suitable tools; two successes complete it. Mara can direct the work. Do not make an unavailable proficiency the only way forward." },
        { title: "Three load cycles", text: "After both tasks and Hospice winch recovery, Mara signals from above: empty basket, secured cargo, then a crewed crossing. Each cycle takes one round while an observer watches the anchor below; safe completed repairs need no further checks. Stop and unload immediately if fresh movement appears. Do not force testing during combat or put patients aboard an untested line." },
        { title: "Warning and failure", text: "Loading the block without a fully seated and keyed keeper produces a visible shift and a harsh iron clank. Give the PCs one round to call STOP and unload. If they knowingly continue, the block shifts in its guides and throws loose iron at the next end of the round: creatures within 10 feet of the anchor make a DC 14 Dexterity saving throw, taking 10 (3d6) Bludgeoning damage on a failure, half on a success. Halt and unload, then reseat displaced parts before retrying; the sound block and replacement beam remain usable. No automatic basket drop, buried party, dead patient or permanent mission failure." },
        { title: "Completion and exits", text: "Passing all three cycles restores Hospice food and patient transport, not Archive access. Stopping the anchor-breaking attacker keeps the repair from immediately being destroyed again. The recovered winch can subsequently restore the independent Black Line. Opening the service hatch gives workers a short supply route. The cellar contains tools and repair stock, not another missing artifact. Numerical encounter and repair rules remain unplaytested homebrew; the external attacker is not included in the 4,500 XP cellar roster." }
      ]
    },
    features: [
      building("sub-return-house-above", 7, 51, 22, 11, "Return House (above)", "Ground and upper Return House footprint; reference only, not subterranean walls.", { context: "above" }),
      zone("sub-sinkhole-above", 15, 18, 4.5, 5, "Ground 17 Opening (above)", "The open street hole is 10 feet above this cellar floor.", "yard", { context: "above" }),
      room("sub-entry-cellar", 14, 17, 6, 8, "Cellar Beneath 17", "Key 1. Street light falls through the opening above. Descend 10 feet by secured rope or ladder; the floor is level and the southern wall has an open breach.", "ward", { key: 1 }),
      room("sub-broken-cistern", 12, 27, 8, 7, "Broken Cistern", "Key 2. Two Breath Hounds sleep among the broken cistern stones. Rubble and the shallow pool are difficult terrain. Slow scouting can spot them before a loud descent, splashing or metalwork rouses them.", "ward", { key: 2 }),
      room("sub-cable-store", 14, 38, 9, 7, "Old Cable Store", "Key 3. Two prefitted replacement iron keeper beams, wedge keys, crowbars, hammers and hand tools remain. An anchor sketch labels UNLOAD, RESEAT, LOCK and TEST; the procedure needs no deciphering check.", "ward", { key: 3 }),
      room("sub-inspection-gallery", 16, 48, 10, 5, "Inspection Gallery", "Key 4. A safe staging room before the vault. Drag marks and broken iron lead south. A surviving speaking tube lets workers call STOP to the upper Return House platform without shouting a name into the Mist.", "secure", { key: 4 }),
      room("sub-anchor-vault", 19, 54, 9, 7, "Hospice Anchor Vault", "Key 5. This keeper holds the Hospice food route, not the separate Archive Black Line. The sound stone block sits between intact foundation piers. Replace the iron keeper destroyed by recent Merry Dead force; no stone rebuilding is needed. One Hearth Leech shelters by the drain. Reseat, replace, lock and load-test after Hospice winch recovery. The service ladder returns to ground key 18.", "secure", { key: 5 }),
      zone("sub-passage-1", 16, 24, 2, 4, "Cellar Breach", "Ten-foot-wide opening through broken cellar walls, joining keys 1 and 2.", "passage"),
      zone("sub-passage-2", 17, 33, 2, 6, "South Drain Walk", "Dry maintenance footing beside a closed drain, joining keys 2 and 3.", "passage"),
      zone("sub-passage-3", 20, 44, 2, 5, "Store Passage", "Ten-foot-wide service passage between keys 3 and 4.", "passage"),
      zone("sub-passage-4", 23, 52, 2, 3, "Vault Approach", "Open passage from the inspection gallery into the anchor chamber.", "passage"),
      stairs("sub-entry-ladder", 16.25, 19, 1.5, 3, "Rope or Ladder Descent", "A 10-foot vertical descent through ground 17. Supply and secure the rope or ladder before crossing; this symbol is the access point, not a second staircase beside the hole."),
      rubble("sub-cistern-rubble", 12.5, 28, 2, 3, "Broken Cistern Stones", "Difficult terrain; loose stone makes an incautious approach noisy."),
      zone("sub-cistern-pool", 15, 30, 4, 2, "Shallow Mist Pool", "Two-foot-deep water: difficult terrain. Mist in this marked pool is heavily obscuring; it does not obscure the entire cellar.", "mist"),
      object("sub-keeper-stock", 15, 39, "Replacement Keeper Beams", "Two prefitted iron beams that fit the block slot and both foundation sockets. Use one and keep the other in reserve; no forging or extra retrieval quest is required.", "object", { w: 3, h: .6 }),
      object("sub-fitting-stock", 20, 39, "Locking Keys and Tools", "Removable iron wedge keys, crowbars, hammers and Smith's Tools; no purchase is required.", "object", { w: 2, h: 2 }),
      object("sub-anchor-sketch", 16, 43, "Anchor Repair Sketch", "Unload the cable; reseat the intact block in its guides; slide the keeper beam through the block and both pier sockets; drive its keys; then test under increasing load.", "object", { w: 2, h: 1 }),
      object("sub-speaking-tube", 24, 49, "Speaking Tube", "Connects the gallery to the upper Return House work platform. A clear STOP halts the load test when the crew can hear it.", "object", { w: 1, h: 1 }),
      object("sub-foundation-anchor", 25, 55, "Hospice Foundation Anchor", "Critical objective. The Hospice station's load-bearing tail ends here: cable pull passes into the sound block, then through its keeper beam into the foundation sockets. Replace and key the destroyed keeper. Archive access uses a separate mounting. Stop the anchor-breaking attacker as well as repairing its damage.", "object", { w: 3, h: 3 }),
      zone("sub-leech-drain", 19, 58, 2, 3, "Leech Drain Mist", "Mist heavily obscures this marked recess. The narrow drain admits a compressing predator but is not a walkable tunnel to either remote location.", "mist"),
      stairs("sub-service-ladder", 24, 58, 1.5, 2, "Return House Service Ladder", "Rises 10 feet to ground-floor key 18 at the same coordinates. Clear the broken iron fragment to open the hatch; it is an exit and work shortcut, not the mirror chamber stair.", { destination: "ground" }),
      gm("sub-hound-one", 12.75, 28, 2, 2, "Breath Hound 1", "One of the two hounds in key 2; use the existing CR 4 draft statblock.", { key: "G1" }),
      gm("sub-hound-two", 16.5, 31, 2, 2, "Breath Hound 2", "The second hound, not a reinforcement wave. It follows noise toward the cellar breach.", { key: "G2" }),
      gm("sub-hearth-leech", 20, 58, 2, 2, "Hearth Leech", "The single leech in key 5; use the CR 6 draft statblock. It can retreat into the drain at 40 HP or fewer.", { key: "G3" }),
      gm("sub-load-warning", 23, 54, 5, 6, "Anchor Test Warning", "If the keeper is not fully seated and keyed, warn with block movement and a harsh iron clank. Allow one round to stop and unload before applying the Encounter section's loose-iron hazard.", { key: "G4" })
    ]
  },
  {
    id: "hospice",
    tab: "4. Hospice",
    title: "Hospice of the Three Hundred Wounds",
    kind: "Rescue and siege map",
    purpose: "An isolated neutral hospice whose clergy supply Teufeldorf's daily food and water. Recent Merry Dead attacks broke the food route's keeper anchor. Restore that cellar anchor, rescue the patients and stop the attacker from breaking the repair. The Hospice winch can later restore the independent Archive Black Line.",
    tactical: [
      "The complex is an upper-floor compound surrounding an open treatment courtyard.",
      "Patients move slowly and require litters, basket lines, or two attendants. Food baskets also depend on this route; the Hospice clergy are a vital supply service.",
      "The southern Rescue Bridge is the only mass-evacuation route; the western Mercy Cable can move one person at a time.",
      "Merry Dead attack the anchor towers while Mist predators enter through the abandoned ground-floor stairs."
    ],
    states: [
      "Neutral ground: doors open, treatment courtyard active, weapons peace-bound.",
      "Isolation: south bridge severed, patients consolidated into wards.",
      "Rescue: replacement line tensioned, litters move south in waves.",
      "Siege: enable GM overlays for roof breaches, predator stairs, and Lukas's cut team."
    ],
    palette: ["#263331", "#665f52", "#8f846e", "#a58b55", "#d7d0bd", "#813531"],
    features: [
      zone("hospice-mist-west", 0, 0, 4, 64, "Western Mist", "The Mercy Cable vanishes into this bank.", "mist"),
      zone("hospice-mist-east", 32, 0, 4, 64, "Eastern Mist", "Ground-floor doors here have been nailed shut.", "mist"),
      zone("courtyard", 12, 23, 12, 17, "Treatment Courtyard", "Open-air triage court protected by surrounding upper floors.", "yard", { key: 1 }),
      building("north-ward", 6, 5, 24, 15, "North Ward", "Long-term patients, children, and the bell shrine.", { key: 2 }),
      room("children-ward", 7, 6, 10, 7, "Children's Ward", "Eight narrow beds, toy shelf, and roof escape hatch.", "ward"),
      room("quiet-ward", 18, 6, 11, 7, "Quiet Ward", "Patients who cannot tolerate bells or bright light.", "ward"),
      room("bell-shrine", 7, 14, 8, 5, "Shrine of Three Hundred Wounds", "Neutral-law shrine with the Hospice's witness bell.", "secure"),
      room("north-store", 16, 14, 13, 5, "Blankets and Winter Store", "Canvas, blankets, splints, and preserved food."),
      object("witness-bell", 10, 16, "Witness Bell", "Rung when sanctuary is invoked or broken.", "light", { w: 1.5, h: 1.5 }),
      building("west-wing", 4, 21, 8, 27, "Surgical Wing", "Surgery, pharmacy, and the Hospice keeper's rooms.", { key: 3 }),
      room("surgery", 5, 22, 6, 8, "Surgery", "Stone table, instrument cabinets, and bright consecrated lamps.", "secure"),
      room("pharmacy", 5, 31, 6, 7, "Pharmacy", "Medicines, poisons, lamp oil, and locked narcotics.", "archive"),
      room("keeper-room", 5, 39, 6, 8, "Keeper's Room", "Brother Halvek's records and sanctuary seals.", "ward"),
      object("surgery-table", 7, 25, "Surgery Table", "Heavy stone table; provides half cover.", "medical", { w: 2.5, h: 1.2 }),
      object("medicine-cabinet", 6, 34, "Medicine Cabinet", "Locked supplies sufficient for one mass-casualty treatment.", "medical", { w: 1, h: 2 }),
      building("east-wing", 24, 21, 8, 27, "Recovery Wing", "Ambulatory ward, kitchen, cistern, and mortuary.", { key: 4 }),
      room("recovery-ward", 25, 22, 6, 9, "Recovery Ward", "Twelve beds; most occupants can cross with assistance.", "ward"),
      room("kitchen", 25, 32, 6, 7, "Hospice Kitchen", "Hearth, food stores, and boiling water.", "ward"),
      room("mortuary", 25, 40, 6, 7, "Mortuary", "Six slate tables and an exterior ash chute.", "secure"),
      object("kitchen-fire", 27, 35, "Kitchen Hearth", "Bright fire that Mist predators avoid.", "fire", { w: 2, h: 1.5 }),
      object("east-cistern", 27, 28, "Recovery Cistern", "Clean rainwater; can be overturned to make slick terrain.", "water", { w: 1.8, h: 1.8 }),
      building("south-loft", 7, 42, 22, 13, "Cable and Litter Loft", "Rescue gear, heavy winch, and southern departure platform.", { key: 5 }),
      room("litter-store", 8, 43, 9, 7, "Litter Store", "Twelve folding litters and four suspended patient baskets.", "ward"),
      room("winch-room", 18, 43, 10, 7, "Main Winch Room", "The cable drum needed for both Hospice rescue and Black Line restoration.", "secure"),
      room("departure-platform", 10, 51, 16, 3, "Rescue Platform", "Patients are clipped into litter lines here.", "secure"),
      object("main-winch", 21, 46, "Hospice Main Winch", "Must be preserved and evacuated to restore the Black Line.", "object", { w: 3, h: 2.5 }),
      object("litter-rack", 11, 46, "Litter Rack", "Four litters can be prepared simultaneously.", "medical", { w: 4, h: 1.5 }),
      building("northwest-tower", 4, 4, 4, 10, "Mercy Anchor Tower", "Western emergency cable and lookout post.", { key: 6 }),
      building("northeast-tower", 28, 4, 4, 10, "Lantern Anchor Tower", "Controls the northern warning lanterns.", { key: 7 }),
      building("southwest-tower", 4, 48, 5, 9, "Southwest Anchor", "One end of the replacement Rescue Bridge.", { key: 8 }),
      building("southeast-tower", 27, 48, 5, 9, "Southeast Anchor", "Counterweight and braking station.", { key: 9 }),
      bridge("north-gallery", 8, 18.5, 20, 1.5, "North Gallery Bridge", "Covered bridge overlooking the treatment court.", 0),
      bridge("west-gallery", 10.5, 20, 1.5, 23, "West Ward Walk", "Narrow upper-floor gallery; litters turn slowly here.", 0),
      bridge("east-gallery", 24, 20, 1.5, 23, "East Ward Walk", "Narrow upper-floor gallery with two defensible doors.", 0),
      bridge("south-gallery", 9, 40, 18, 1.5, "South Gallery Bridge", "Connects both wings to the litter loft.", 0),
      bridge("rescue-bridge", 12, 55, 12, 2.5, "Severed Rescue Bridge", "The replacement span must be thrown south toward the Bellward.", 0, { key: 10 }),
      cable("rescue-line", 18, 55, 18, 64, "Replacement Rescue Line", "Carries suspended litters toward the Bellward.", { key: 11 }),
      cable("mercy-cable", 4, 11, 0, 20, "Mercy Cable", "One-person emergency line into the western Mist.", { key: 12 }),
      cable("lantern-cable", 32, 11, 36, 20, "Lantern Cable", "Signal-only cable; not rated for patient baskets."),
      stairs("west-ground-stair", 5, 42, 2, 5, "Sealed Ground Stair", "Mist-level access blocked by furniture and sanctuary seals."),
      stairs("east-ground-stair", 29, 42, 2, 5, "Mortuary Stair", "Ash chute and ground-level corpse door."),
      object("courtyard-lamp-1", 14, 26, "Consecrated Lamp", "Creates a 10-foot bright-light refuge.", "light"),
      object("courtyard-lamp-2", 21, 35, "Consecrated Lamp", "Creates a 10-foot bright-light refuge.", "light"),
      object("triage-table", 16, 31, "Triage Table", "Patient records and evacuation priority tags.", "medical", { w: 4, h: 1.5 }),
      object("roof-garden", 20, 15, "Medicinal Roof Garden", "Difficult terrain; contains useful healing plants.", "object", { w: 6, h: 3 }),
      rubble("severed-south", 11, 57, 14, 4, "Bridge Wreckage", "Broken planks and dangling safety lines.", { key: 13 }),
      gm("predator-west-stair", 4, 39, 8, 10, "Predator Breach", "Mist predators rise through the sealed ground stair.", { key: "G1" }),
      gm("merry-dead-east", 27, 38, 5, 11, "Merry Dead Mortuary Team", "Undead use the corpse door and ash chute.", { key: "G2" }),
      gm("lukas-cut-team", 11, 54, 14, 7, "Red Lukas Cut Team", "Riders attempt to sever the replacement line during litter transit.", { key: "G3" }),
      gm("sniper-roof", 6, 4, 24, 5, "Dead Archer Positions", "Merry Dead archers target attendants carrying patients.", { key: "G4" })
    ]
  },
  {
    id: "archive",
    tab: "5. Archive",
    title: "The Ba'al Verzi Archive",
    kind: "Investigation, negotiation, and heist map",
    purpose: "A fortified contract repository suspended over record wells. The party reports Severin's failure, bargains with the Red Registrar, discovers the carrier doctrine, and may follow Godfrey into restricted dagger records.",
    tactical: [
      "The public route runs from the Black Line vestibule through verification and into the Red Registrar's court.",
      "Record wells are deep voids crossed by iron galleries; falling risks separation into sealed lower stacks.",
      "Closed Causes are stored in memory vessels along the western vault. Dagger doctrine is restricted in the eastern vault.",
      "The Return Roll cannot be issued until a living proxy swears while wearing Severin."
    ],
    states: [
      "Audience: public galleries open, custodians observing through mirrored slits.",
      "Private search: Godfrey uses the western maintenance bridge toward dagger doctrine.",
      "Proxy hearing: Writ dais, Registrar desk, and witness rail become active.",
      "Alarm: iron shutters close bridges and silent bells awaken Archive defenses."
    ],
    palette: ["#171d1d", "#494947", "#706757", "#92784c", "#b99c63", "#782e2b"],
    features: [
      zone("archive-base", 0, 0, 36, 64, "Archive Foundation", "Black stone platform suspended within a larger unseen repository.", "mist"),
      zone("public-spine", 14, 7, 8, 53, "Public Processional", "The only route openly granted to returning operatives.", "road"),
      portal("black-line-gate", 14, 59, 8, 2.5, "Black Line Gate", "Arrival point from the House of Returning Knives.", { key: 1 }),
      building("verification-house", 8, 50, 20, 9, "Verification House", "Returning parties are disarmed, identified, and compared against active contracts.", { key: 2 }),
      room("weapon-cleansing", 9, 51, 8, 6, "Weapon Cleansing", "Salt, silver, acid, and numbered weapon racks.", "secure"),
      room("identity-desk", 18, 51, 9, 6, "Identity Verification", "Writ seals, witness ledgers, and confession screens.", "archive"),
      object("weapon-rack", 11, 54, "Numbered Weapon Rack", "Weapons surrendered here are returned only by matching seal.", "object", { w: 4, h: 1.2 }),
      object("seal-press", 23, 54, "Contract Seal Press", "Embosses temporary access writs.", "object", { w: 2, h: 2 }),
      room("registrar-court", 8, 36, 20, 12, "Court of the Red Registrar", "Failure report, proxy oath, and Return Roll hearing.", "secure", { key: 3 }),
      object("registrar-desk", 14, 38, "Red Registrar's Desk", "Red leather writing surface fixed over a contract well.", "object", { w: 8, h: 2 }),
      object("writ-dais", 16.5, 43, "Proxy Dais", "A volunteer must wear Severin and answer from this circle.", "object", { w: 3, h: 3, key: 4 }),
      object("witness-rail", 10, 45, "Witness Rail", "Current host and companions stand behind this brass rail.", "object", { w: 16, h: 1 }),
      building("west-stacks", 2, 24, 11, 24, "Hall of Closed Causes", "Memory vessels and plaintiff Causes indexed by target.", { key: 5 }),
      room("cause-gallery-a", 3, 25, 9, 7, "Cause Gallery A", "Common contracts in sealed black-glass vessels.", "archive"),
      room("cause-gallery-b", 3, 33, 9, 7, "Cause Gallery B", "Unfinished contracts and disputed Causes.", "archive"),
      room("cause-gallery-c", 3, 41, 9, 6, "Cause Gallery C", "Ancient Causes requiring two custodians to open.", "secure"),
      object("memory-vessels", 5, 28, "Memory Vessel Racks", "Each vessel holds the plaintiff's surrendered motive and conviction.", "object", { w: 5, h: 2 }),
      object("strahd-cause", 6, 36, "Strahd Contract Drawer", "The original Cause and damaged extraction ledger.", "object", { w: 3, h: 2, key: 6 }),
      building("east-stacks", 23, 24, 11, 24, "Doctrine Stacks", "Assassination procedure, Writ law, and restricted instruments.", { key: 7 }),
      room("writ-law", 24, 25, 9, 7, "Writ Law", "Proxy precedent, transfer law, and host-discharge procedure.", "archive"),
      room("execution-doctrine", 24, 33, 9, 7, "Execution Doctrine", "Rules for interrupted, transferred, and inherited balances.", "archive"),
      room("restricted-index", 24, 41, 9, 6, "Restricted Index", "Index points toward the sealed dagger vault above.", "secure"),
      object("whole-vessel-ledger", 27, 35, "Whole Vessel Doctrine", "States that a carried balance can be delivered only from a whole vessel.", "object", { w: 3, h: 2, key: 8 }),
      zone("west-record-well", 3, 9, 10, 13, "Western Record Well", "A six-story shaft of contract drawers and sliding ladders.", "void", { key: 9 }),
      zone("east-record-well", 23, 9, 10, 13, "Eastern Record Well", "Restricted instrument records descend beyond visible light.", "void", { key: 10 }),
      bridge("west-gallery-bridge", 8, 18, 10, 2, "Western Iron Gallery", "Narrow grated bridge over the record well.", 0, { key: 11 }),
      bridge("east-gallery-bridge", 18, 18, 10, 2, "Eastern Iron Gallery", "Primary approach to the dagger vault.", 0, { key: 12 }),
      bridge("cross-gallery", 13, 14, 10, 1.5, "Cross Gallery", "Exposed bridge watched from mirrored observation slits.", 0),
      building("cause-vault", 2, 2, 11, 7, "Vault of Unreturned Causes", "High-security storage for Causes whose contracts remain open.", { key: 13 }),
      room("cause-vault-inner", 3, 3, 9, 5, "Unreturned Cause Vault", "The Strahd plaintiff's Cause may be examined only by Registrar order.", "secure"),
      building("dagger-vault", 23, 2, 11, 7, "Dagger Doctrine Vault", "Records for soul-severing instruments and incomplete deliveries.", { key: 14 }),
      room("dagger-vault-inner", 24, 3, 9, 5, "Dagger Procedure", "Contains the carrier and whole-vessel cross-references Godfrey seeks.", "secure"),
      building("return-chamber", 13, 1, 10, 7, "Return Authorization Chamber", "Creates the Return Roll and reopens the Wachterhaus mirror.", { key: 15 }),
      portal("archive-mirror", 15, 2, 6, 1.2, "Archive Return Mirror", "Opens only after proxy appointment and Registrar authorization."),
      object("return-roll-table", 15, 4.5, "Return Roll Table", "Names appear in red ink as travelers are admitted.", "object", { w: 6, h: 2 }),
      stairs("west-ladder", 4, 18, 2, 4, "Western Sliding Ladder", "Descends to lower Cause galleries."),
      stairs("east-ladder", 30, 18, 2, 4, "Eastern Sliding Ladder", "Descends toward instrument precedents."),
      cable("silent-bell-line", 4, 48, 32, 48, "Silent Alarm Line", "Carries vibration to every custodian station without audible sound."),
      wall("west-shutter", 13, 24, 13, 48, "Western Iron Shutter", "Drops during an alarm, sealing Closed Causes from the court."),
      wall("east-shutter", 23, 24, 23, 48, "Eastern Iron Shutter", "Drops during an alarm, sealing doctrine stacks."),
      wall("godfrey-secret", 23, 39, 29, 31, "Godfrey's Hidden Route", "Maintenance seam leading behind the restricted index.", { secret: true, gm: true, key: "G1" }),
      object("mirror-slit-west", 12, 30, "Observation Slits", "Custodians observe without revealing their faces.", "object", { w: 1, h: 6 }),
      object("mirror-slit-east", 23, 30, "Observation Slits", "Reflections show observers standing elsewhere.", "object", { w: 1, h: 6 }),
      rubble("collapsed-index", 27, 12, 4, 5, "Collapsed Instrument Index", "Loose drawers conceal a cross-reference to Tatyana's living contact.", { key: 16 }),
      gm("custodian-west", 2.5, 23.5, 10, 24, "Cause Custodian Response", "Masked custodians seal vessels and defend the Strahd drawer.", { key: "G2" }),
      gm("custodian-east", 23.5, 23.5, 10, 24, "Doctrine Custodian Response", "Custodians isolate Godfrey and anyone carrying copied doctrine.", { key: "G3" }),
      gm("writ-control-zone", 14, 40, 8, 8, "Writ Compulsion Zone", "During the proxy oath, Archive wards strengthen Severin's control.", { key: "G4" }),
      gm("return-lockdown", 13, 0.5, 10, 8, "Return Chamber Lockdown", "If the bargain fails, shutters isolate the only sanctioned road home.", { key: "G5" })
    ]
  }
];

function svgElement(name, attributes = {}) {
  const element = document.createElementNS(svgNS, name);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
  return element;
}

function addText(group, feature, x, y, text = feature.name, small = false) {
  if (feature.hideLabel) return;
  const label = svgElement("text", { x, y, class: `map-label${small ? " small" : ""}` });
  label.textContent = text;
  group.append(label);
}

function addNumber(group, feature, x, y) {
  if (feature.key === undefined) return;
  const circle = svgElement("circle", { cx: x, cy: y, r: .62, class: "object-shape" });
  const text = svgElement("text", { x, y: y + .03, class: "map-number" });
  text.textContent = feature.key;
  group.append(circle, text);
}

function makeDefs() {
  const defs = svgElement("defs");
  defs.innerHTML = `
    <pattern id="gridPattern" width="1" height="1" patternUnits="userSpaceOnUse">
      <path d="M 1 0 L 0 0 0 1" fill="none" stroke="#d6ddd4" stroke-width=".045" opacity=".32"/>
    </pattern>
    <pattern id="mistPattern" width="4" height="4" patternUnits="userSpaceOnUse">
      <path d="M-1 1.2 C1 .1 2.8 2.1 5 .8 M-1 3.2 C1.2 2.1 3 4 5 2.8" fill="none" stroke="#b8cbc4" stroke-width=".35" opacity=".24"/>
    </pattern>
    <pattern id="cobblePattern" width="2" height="1.2" patternUnits="userSpaceOnUse">
      <rect width="2" height="1.2" fill="#4b504b"/>
      <path d="M0 .6 H2 M1 0 V.6 M.45 .6 V1.2 M1.55 .6 V1.2" stroke="#292d2a" stroke-width=".1"/>
    </pattern>
    <pattern id="roofPattern" width="1.6" height="1.6" patternUnits="userSpaceOnUse" patternTransform="rotate(12)">
      <rect width="1.6" height="1.6" fill="#575249"/>
      <path d="M0 .4 H1.6 M0 1.2 H1.6" stroke="#37342f" stroke-width=".12"/>
    </pattern>
    <pattern id="ruinPattern" width="2" height="2" patternUnits="userSpaceOnUse">
      <rect width="2" height="2" fill="#494a44"/>
      <path d="M0 0 L2 2 M2 0 L0 2" stroke="#686961" stroke-width=".16"/>
    </pattern>
    <pattern id="shelfPattern" width="1.2" height="1.2" patternUnits="userSpaceOnUse">
      <rect width="1.2" height="1.2" fill="#5d5548"/>
      <path d="M.2 0 V1.2 M.6 0 V1.2 M1 0 V1.2" stroke="#2b2721" stroke-width=".13"/>
    </pattern>
    <pattern id="plankPattern" width="1" height="1" patternUnits="userSpaceOnUse">
      <rect width="1" height="1" fill="#7c5936"/>
      <path d="M0 0 V1" stroke="#322216" stroke-width=".12"/>
    </pattern>
    <pattern id="hazardPattern" width="1.5" height="1.5" patternUnits="userSpaceOnUse">
      <rect width="1.5" height="1.5" fill="#562d2b"/>
      <path d="M-.4 1.5 L1.5 -.4 M.3 1.9 L1.9 .3" stroke="#a4473f" stroke-width=".25"/>
    </pattern>
    <linearGradient id="mirrorPattern" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#182322"/><stop offset=".42" stop-color="#77928c"/>
      <stop offset=".48" stop-color="#243332"/><stop offset=".72" stop-color="#abc0bb"/><stop offset="1" stop-color="#182322"/>
    </linearGradient>`;
  return defs;
}

function rectFor(feature, className) {
  return svgElement("rect", { x: feature.x, y: feature.y, width: feature.w, height: feature.h, rx: .12, class: className });
}

function renderFeature(feature) {
  const group = svgElement("g", { class: `feature${feature.gm ? " gm-only" : ""}`, "data-feature": feature.id, tabindex: "0", role: "button" });
  const tooltip = svgElement("title");
  tooltip.textContent = `${feature.name}: ${feature.note}`;
  group.append(tooltip);
  let centerX = feature.x ?? ((feature.x1 + feature.x2) / 2);
  let centerY = feature.y ?? ((feature.y1 + feature.y2) / 2);

  if (feature.context) {
    group.classList.add("context-only");
    if (feature.x1 !== undefined) {
      group.append(svgElement("line", { x1: feature.x1, y1: feature.y1, x2: feature.x2, y2: feature.y2, class: "context-shape selectable" }));
    } else {
      group.append(rectFor(feature, "context-shape selectable"));
      centerX = feature.x + feature.w / 2;
      centerY = feature.y + feature.h / 2;
      if (feature.angle) group.setAttribute("transform", `rotate(${feature.angle} ${centerX} ${centerY})`);
    }
    addText(group, feature, centerX, centerY, feature.name, true);
  } else if (feature.type === "zone") {
    const className = feature.variant === "mist" ? "mist-bank" : feature.variant === "void" ? "void-shape selectable" : feature.variant === "shaft" ? "shaft-shape selectable" : feature.variant === "yard" ? "yard selectable" : feature.variant === "passage" ? "passage selectable" : "road selectable";
    group.append(rectFor(feature, className));
    if (feature.variant === "passage") {
      for (const x of [feature.x, feature.x + feature.w]) {
        group.append(svgElement("line", { x1: x, y1: feature.y, x2: x, y2: feature.y + feature.h, class: "passage-wall" }));
      }
    }
    centerX = feature.x + feature.w / 2;
    centerY = feature.y + feature.h / 2;
    if (!["mist", "void"].includes(feature.variant)) addText(group, feature, centerX, centerY);
  } else if (feature.type === "building") {
    if (feature.ruin) group.classList.add("ruin");
    group.append(rectFor(feature, "building-shell selectable"));
    group.append(svgElement("rect", { x: feature.x + .5, y: feature.y + .5, width: Math.max(.1, feature.w - 1), height: Math.max(.1, feature.h - 1), class: "building-inner" }));
    centerX = feature.x + feature.w / 2;
    centerY = feature.y + feature.h / 2;
    addText(group, feature, centerX, feature.y + 1.25, feature.name, feature.w < 8);
  } else if (feature.type === "room") {
    group.append(rectFor(feature, `room-shape ${feature.variant} selectable`));
    centerX = feature.x + feature.w / 2;
    centerY = feature.y + feature.h / 2;
    addText(group, feature, centerX, centerY, feature.name, true);
  } else if (feature.type === "bridge") {
    centerX = feature.x + feature.w / 2;
    centerY = feature.y + feature.h / 2;
    if (feature.angle) group.setAttribute("transform", `rotate(${feature.angle} ${centerX} ${centerY})`);
    group.append(rectFor(feature, "bridge-shape selectable"));
    if (feature.h > feature.w) {
      group.append(svgElement("line", { x1: feature.x + .18, y1: feature.y, x2: feature.x + .18, y2: feature.y + feature.h, class: "bridge-rail" }));
      group.append(svgElement("line", { x1: feature.x + feature.w - .18, y1: feature.y, x2: feature.x + feature.w - .18, y2: feature.y + feature.h, class: "bridge-rail" }));
    } else {
      group.append(svgElement("line", { x1: feature.x, y1: feature.y + .18, x2: feature.x + feature.w, y2: feature.y + .18, class: "bridge-rail" }));
      group.append(svgElement("line", { x1: feature.x, y1: feature.y + feature.h - .18, x2: feature.x + feature.w, y2: feature.y + feature.h - .18, class: "bridge-rail" }));
    }
    addText(group, feature, centerX, centerY + .25, feature.name, true);
  } else if (feature.type === "cable") {
    group.append(svgElement("line", { x1: feature.x1, y1: feature.y1, x2: feature.x2, y2: feature.y2, class: "cable-line selectable" }));
    centerX = (feature.x1 + feature.x2) / 2;
    centerY = (feature.y1 + feature.y2) / 2;
    addText(group, feature, centerX, centerY - .4, feature.name, true);
  } else if (feature.type === "wall") {
    group.append(svgElement("line", { x1: feature.x1, y1: feature.y1, x2: feature.x2, y2: feature.y2, class: `wall-line selectable${feature.secret ? " secret" : ""}` }));
    centerX = (feature.x1 + feature.x2) / 2;
    centerY = (feature.y1 + feature.y2) / 2;
  } else if (feature.type === "object") {
    centerX = feature.x + feature.w / 2;
    centerY = feature.y + feature.h / 2;
    group.append(svgElement("rect", { x: feature.x, y: feature.y, width: feature.w, height: feature.h, rx: Math.min(.35, feature.w / 3), class: `object-shape selectable ${feature.kind}` }));
    if (feature.kind === "medical") {
      group.append(svgElement("path", { d: `M${centerX - .35} ${centerY}h.7M${centerX} ${centerY - .35}v.7`, stroke: "#742c29", "stroke-width": ".18" }));
    }
    addText(group, feature, centerX, feature.y - .25, feature.name, true);
  } else if (feature.type === "rubble") {
    centerX = feature.x + feature.w / 2;
    centerY = feature.y + feature.h / 2;
    group.append(rectFor(feature, "hazard-shape selectable"));
    for (let i = 0; i < Math.max(4, Math.floor(feature.w * feature.h / 3)); i += 1) {
      const cx = feature.x + .35 + ((i * 1.73) % Math.max(.5, feature.w - .7));
      const cy = feature.y + .35 + ((i * 2.31) % Math.max(.5, feature.h - .7));
      group.append(svgElement("circle", { cx, cy, r: .18 + (i % 3) * .08, class: "rubble-stone" }));
    }
    addText(group, feature, centerX, centerY, feature.name, true);
  } else if (feature.type === "stairs") {
    centerX = feature.x + feature.w / 2;
    centerY = feature.y + feature.h / 2;
    group.append(rectFor(feature, "stairs-shape selectable"));
    const count = Math.max(3, Math.floor(feature.h));
    for (let i = 1; i < count; i += 1) {
      const y = feature.y + (feature.h * i / count);
      group.append(svgElement("line", { x1: feature.x, y1: y, x2: feature.x + feature.w, y2: y, class: "stair-tread" }));
    }
    addText(group, feature, centerX, centerY, feature.name, true);
  } else if (feature.type === "portal") {
    centerX = feature.x + feature.w / 2;
    centerY = feature.y + feature.h / 2;
    group.append(rectFor(feature, "portal-shape selectable"));
    addText(group, feature, centerX, feature.y - .3, feature.name, true);
  } else if (feature.type === "gm") {
    centerX = feature.x + feature.w / 2;
    centerY = feature.y + feature.h / 2;
    group.append(rectFor(feature, "gm-shape selectable"));
    addText(group, feature, centerX, centerY, feature.name, true);
  }

  addNumber(group, feature, feature.x !== undefined ? feature.x + .75 : centerX, feature.y !== undefined ? feature.y + .75 : centerY);
  group.addEventListener("click", event => {
    event.stopPropagation();
    selectFeature(feature.id);
  });
  group.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") selectFeature(feature.id);
  });
  return group;
}

function addCoordinates(svg) {
  const layer = svgElement("g", { class: "grid-layer" });
  layer.append(svgElement("rect", { x: 0, y: 0, width: 36, height: 64, fill: "url(#gridPattern)" }));
  for (let x = 5; x < 36; x += 5) {
    const text = svgElement("text", { x: x + .15, y: .75, class: "coordinate" });
    text.textContent = x;
    layer.append(text);
  }
  for (let y = 5; y < 64; y += 5) {
    const text = svgElement("text", { x: .15, y: y + .75, class: "coordinate" });
    text.textContent = y;
    layer.append(text);
  }
  svg.append(layer);
}

let activeMapIndex = 0;
let selectedId = null;

const battleMap = document.querySelector("#battleMap");
const tabs = document.querySelector("#mapTabs");
const gridToggle = document.querySelector("#gridToggle");
const labelToggle = document.querySelector("#labelToggle");
const gmToggle = document.querySelector("#gmToggle");
const contextToggle = document.querySelector("#contextToggle");
const zoomRange = document.querySelector("#zoomRange");

function selectFeature(id) {
  selectedId = id;
  const mapData = maps[activeMapIndex];
  const feature = mapData.features.find(item => item.id === id);
  battleMap.querySelectorAll(".feature").forEach(node => node.classList.toggle("selected", node.dataset.feature === id));
  if (!feature) return;

  const inspector = document.querySelector("#featureInspector");
  const x = feature.x ?? feature.x1;
  const y = feature.y ?? feature.y1;
  const extent = feature.w ? `${feature.w} × ${feature.h} squares` : feature.x2 !== undefined ? `to ${feature.x2}, ${feature.y2}` : "1 square";
  inspector.innerHTML = `
    <strong>${feature.key !== undefined ? `${feature.key}. ` : ""}${feature.name}</strong>
    <p>${feature.note}</p>
    <dl>
      <dt>Type</dt><dd>${feature.type}${feature.variant ? ` / ${feature.variant}` : ""}</dd>
      <dt>Grid</dt><dd>${x}, ${y}</dd>
      <dt>Extent</dt><dd>${extent}</dd>
      <dt>Layer</dt><dd>${feature.context ? `Reference ${feature.context} this level; do not draw as terrain` : feature.gm ? "GM overlay" : mapData.level === "ground" ? "Ground-floor terrain" : mapData.level === "upper" ? "Upper-floor / rooftop terrain" : mapData.level === "subterranean" ? "Subterranean floor, 10 feet below street" : "Visible terrain"}</dd>
    </dl>`;
}

function renderLists(mapData) {
  const keyed = mapData.features.filter(feature => feature.key !== undefined && !feature.gm && (!feature.context || contextToggle.checked));
  const locationList = document.querySelector("#locationList");
  locationList.replaceChildren(...keyed.map(feature => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = `${feature.key}. ${feature.name}`;
    button.addEventListener("click", () => selectFeature(feature.id));
    item.append(button);
    return item;
  }));

  for (const [selector, values] of [["#tacticalList", mapData.tactical], ["#stateList", mapData.states]]) {
    const list = document.querySelector(selector);
    list.replaceChildren(...values.map(value => {
      const item = document.createElement("li");
      item.textContent = value;
      return item;
    }));
  }
}

function renderEncounter(mapData) {
  const section = document.querySelector("#encounterSection");
  const brief = document.querySelector("#encounterBrief");
  section.hidden = !mapData.encounter;
  brief.replaceChildren();
  if (!mapData.encounter) return;

  const encounter = mapData.encounter;
  const xp = encounter.creatures.reduce((total, creature) => total + creature.count * creature.xp, 0);
  const summary = document.createElement("p");
  summary.textContent = `${encounter.party}: ${xp.toLocaleString()} monster XP, below the ${encounter.lowBudget.toLocaleString()} Low budget. Revised-2024 homebrew; estimated CRs, unplaytested. No monster-count multiplier.`;
  const roster = document.createElement("ul");
  for (const creature of encounter.creatures) {
    const item = document.createElement("li");
    item.textContent = `${creature.count} ${creature.name}: ${creature.area}`;
    roster.append(item);
  }
  const statblocks = document.createElement("a");
  statblocks.href = encounter.statblocks;
  statblocks.textContent = "Mist Predator Statblocks (Homebrewery)";
  brief.append(summary, roster, statblocks);
  for (const entry of encounter.sections) {
    const title = document.createElement("h4");
    title.textContent = entry.title;
    const text = document.createElement("p");
    text.textContent = entry.text;
    brief.append(title, text);
  }
}

function renderMap() {
  const mapData = maps[activeMapIndex];
  battleMap.replaceChildren();
  battleMap.append(makeDefs());
  battleMap.append(svgElement("rect", { x: 0, y: 0, width: 36, height: 64, class: "base" }));
  for (const feature of mapData.features) battleMap.append(renderFeature(feature));
  addCoordinates(battleMap);

  battleMap.classList.toggle("show-grid", gridToggle.checked);
  battleMap.classList.toggle("show-labels", labelToggle.checked);
  battleMap.classList.toggle("show-gm", gmToggle.checked);
  battleMap.classList.toggle("show-context", contextToggle.checked);
  battleMap.dataset.level = mapData.level || "";
  contextToggle.disabled = !mapData.features.some(feature => feature.context);
  battleMap.style.setProperty("--zoom", zoomRange.value / 100);
  battleMap.setAttribute("aria-label", `${mapData.title}, 36 by 64 square tactical map`);

  document.querySelector("#mapKind").textContent = mapData.kind;
  document.querySelector("#mapTitle").textContent = mapData.title;
  document.querySelector("#briefTitle").textContent = mapData.title;
  document.querySelector("#purposeText").textContent = mapData.purpose;
  document.querySelector("#drawingText").textContent = mapData.drawing || "Draw the visible terrain on this map. GM overlays are encounter notes, not additional structures.";
  renderLists(mapData);
  renderEncounter(mapData);

  const palette = document.querySelector("#palette");
  palette.replaceChildren(...mapData.palette.map(color => {
    const swatch = document.createElement("i");
    swatch.style.background = color;
    swatch.title = color;
    return swatch;
  }));

  document.querySelectorAll(".map-tab").forEach((tab, index) => {
    tab.classList.toggle("active", index === activeMapIndex);
    tab.setAttribute("aria-selected", String(index === activeMapIndex));
  });

  const defaultFeature = mapData.features.find(feature => feature.key !== undefined && !feature.gm && (!feature.context || contextToggle.checked));
  selectFeature(selectedId && mapData.features.some(feature => feature.id === selectedId && (!feature.context || contextToggle.checked)) ? selectedId : defaultFeature.id);
}

maps.forEach((mapData, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "map-tab";
  button.textContent = mapData.tab;
  button.setAttribute("role", "tab");
  button.addEventListener("click", () => {
    activeMapIndex = index;
    selectedId = null;
    renderMap();
  });
  tabs.append(button);
});

gridToggle.addEventListener("change", renderMap);
labelToggle.addEventListener("change", renderMap);
gmToggle.addEventListener("change", renderMap);
contextToggle.addEventListener("change", renderMap);
zoomRange.addEventListener("input", () => battleMap.style.setProperty("--zoom", zoomRange.value / 100));
document.querySelector("#printMap").addEventListener("click", () => window.print());
battleMap.addEventListener("click", () => {
  selectedId = null;
  battleMap.querySelectorAll(".feature").forEach(node => node.classList.remove("selected"));
});

renderMap();
