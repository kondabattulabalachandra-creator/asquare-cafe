/* ==========================================================================
   A² CAFÉ — MENU DATA (single source of truth)
   --------------------------------------------------------------------------
   Every part of the site reads from this file:
     • menu.html   → menu rows, groups and prices (rendered by menu.js)
     • cart.js     → cart drawer, totals, WhatsApp order
     • checkout.js → order summary, totals, WhatsApp checkout

   HOW TO UPDATE THE MENU (no other file needs editing):
     1) CHANGE A PRICE
        • Plain item: edit `price` (number, INR, no ₹ symbol).
        • Variant item: edit the `price` inside each variant. The menu shows
          the lowest variant price automatically.
     2) ADD AN ITEM
        • Copy any item block below, give it a new unique key + matching `id`,
          and set `name`, `section`, `group`, `diet` ("veg" / "egg" / "nonveg"),
          `price` and `image`. It appears in the menu, cart and checkout
          automatically. A new `group` name also appears automatically.
     3) DELETE AN ITEM
        • Remove its block, or set `available: false` to hide it while keeping
          the data. Saved carts drop removed items automatically on next load.
     4) ADD AN ITEM WITH OPTIONS
        • Use `variants: [{ id, label, price, diet }]` instead of `price`.
     5) SECTIONS / GROUPS
        • Add or reorder sections/groups in `sections` below. Sections already
          present in menu.html render in place; any new section is appended
          automatically before the printed menu.
   ========================================================================== */

(() => {
  "use strict";

  const IMG = {
    nuggets: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=160&h=160&q=55",
    popcorn: "https://images.unsplash.com/photo-1608039755401-742074f0548d?auto=format&fit=crop&w=160&h=160&q=55",
    strips: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=160&h=160&q=55",
    fish: "https://images.unsplash.com/photo-1579208030886-b937da0925dc?auto=format&fit=crop&w=160&h=160&q=55",
    prawns: "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?auto=format&fit=crop&w=160&h=160&q=55",
    prawnsPlate: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=160&h=160&q=55",
    wings: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=160&h=160&q=55",
    fries: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=160&h=160&q=55",
    eggDish: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=160&h=160&q=55",
    friedEgg: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=160&h=160&q=55",
    tender: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=160&h=160&q=55",
    vegPlatter: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=160&h=160&q=55",
    nonvegPlatter: "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop",
    margherita: "https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?auto=format&fit=crop&w=160&h=160&q=55",
    onionMushroom: "https://images.unsplash.com/photo-1600028068383-ea11a7a101f3?auto=format&fit=crop&w=160&h=160&q=55",
    grilledVegPizza: "https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop",
    cornCheesePizza: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=160&h=160&q=55",
    paneerPizza: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=160&h=160&q=55",
    bbqPizza: "https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop",
    periPizza: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=160&h=160&q=55",
    tandooriPizza: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=160&h=160&q=55",
    grilledChickenPizza: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=160&h=160&q=55",
    pepperoniPizza: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=160&h=160&q=55",
    prawnsPizza: "https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop",
    amasPizza: "https://images.pexels.com/photos/708587/pexels-photo-708587.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop",
    rice: "https://images.pexels.com/photos/723198/pexels-photo-723198.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop",
    schezwanRice: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=160&h=160&q=55",
    garlicRice: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=160&h=160&q=55",
    noodlesLight: "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=160&h=160&q=55",
    noodlesDark: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=160&h=160&q=55",
    noodlesSpicy: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=160&h=160&q=55",
    manchurian: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=160&h=160&q=55",
    chilliGravy: "https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop",
    schezwanGravy: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=160&h=160&q=55",
    clubSandwich: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?auto=format&fit=crop&w=160&h=160&q=55",
    toastSandwich: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=160&h=160&q=55",
    subSandwich: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=160&h=160&q=55",
    cabbageSandwich: "https://images.unsplash.com/photo-1481070555726-e2fe8357725c?auto=format&fit=crop&w=160&h=160&q=55",
    stackedSandwich: "https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=160&h=160&q=55",
    hamSandwich: "https://images.unsplash.com/photo-1550507992-eb63ffee0847?auto=format&fit=crop&w=160&h=160&q=55",
    garlicBread: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=160&h=160&q=55",
    soup1: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=160&h=160&q=55",
    soup2: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=160&h=160&q=55",
    soup3: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?auto=format&fit=crop&w=160&h=160&q=55",
    soup4: "https://images.unsplash.com/photo-1604152135912-04a022e23696?auto=format&fit=crop&w=160&h=160&q=55",
    soup5: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&w=160&h=160&q=55",
    soup6: "https://images.unsplash.com/photo-1588566565463-180a5b2090d2?auto=format&fit=crop&w=160&h=160&q=55",
    salad1: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=160&h=160&q=55",
    salad2: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=160&h=160&q=55",
    salad3: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=160&h=160&q=55",
    salad4: "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=160&h=160&q=55",
    salad5: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=160&h=160&q=55",
    momos1: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=160&h=160&q=55",
    momos2: "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=160&h=160&q=55",
    momos3: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=160&h=160&q=55",
    chopsuey1: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=160&h=160&q=55",
    chopsuey2: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=160&h=160&q=55",
    chopsuey3: "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=160&h=160&q=55",
    fries2: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=160&h=160&q=55",
    fries3: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=160&h=160&q=55",
    onionRings: "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=160&h=160&q=55",
    paneer1: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=160&h=160&q=55",
    paneer2: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=160&h=160&q=55",
    starter1: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=160&h=160&q=55",
    starter2: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=160&h=160&q=55",
    shake1: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=160&h=160&q=55",
    shake2: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=160&h=160&q=55",
    shake3: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=160&h=160&q=55",
    shake4: "https://images.unsplash.com/photo-1553787499-6f9133860278?auto=format&fit=crop&w=160&h=160&q=55",
    juice1: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=160&h=160&q=55",
    juice2: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=160&h=160&q=55",
    juice3: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=160&h=160&q=55",
    icedCoffee1: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=160&h=160&q=55",
    icedCoffee2: "https://images.unsplash.com/photo-1517959105821-eaf2591984ca?auto=format&fit=crop&w=160&h=160&q=55",
    icedCoffee3: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=160&h=160&q=55",
    hotChoc1: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=160&h=160&q=55",
    hotChoc2: "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?auto=format&fit=crop&w=160&h=160&q=55",
    hotChoc3: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=160&h=160&q=55",
    coldCoffee1: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=160&h=160&q=55",
    coldCoffee2: "https://images.unsplash.com/photo-1517959105821-eaf2591984ca?auto=format&fit=crop&w=160&h=160&q=55",
    coldCoffee3: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=160&h=160&q=55",
    sundae1: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=160&h=160&q=55",
    sundae2: "https://images.unsplash.com/photo-1560008581-09826d1de69e?auto=format&fit=crop&w=160&h=160&q=55",
    sundae3: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=160&h=160&q=55",
    brownie1: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=160&h=160&q=55",
    brownie2: "https://images.unsplash.com/photo-1607920591413-4ec007e70023?auto=format&fit=crop&w=160&h=160&q=55",
    waffle1: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=160&h=160&q=55",
    waffle2: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=160&h=160&q=55",
    waffle3: "https://images.unsplash.com/photo-1598214886806-c87b84b7078b?auto=format&fit=crop&w=160&h=160&q=55",
    pancake1: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=160&h=160&q=55",
    pancake2: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=160&h=160&q=55",
    pancake3: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=160&h=160&q=55",
    pancake4: "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&w=160&h=160&q=55",
    cheeseGarlicBread: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=160&h=160&q=55",
  };

  /* Section/group layout configuration used by menu.js.
     - name must match the `group` field on items
     - note is the small right-hand label in the group heading
     - layout: "full" = full width, "half" = half width (halves pair into two columns)
     New groups/items not listed here are still rendered automatically. */
  const sections = [
    {
      id: "soups-salads",
      name: "SOUPS & SALADS",
      groups: [
        { name: "SOUPS — CLEAR & ASIAN", note: "VEG & NON-VEG", layout: "full" },
        { name: "SOUPS — CREAM & CONTINENTAL", note: "VEG & NON-VEG", layout: "full" },
        { name: "SALADS", note: "VEG & NON-VEG", layout: "full" },
        { name: "DIMSUM MOMO'S VEG/NON-VEG", note: "STEAMED · FRIED · TOSSED", layout: "full" },
      ],
    },
    {
      id: "small-plates",
      name: "SMALL PLATES",
      groups: [
        { name: "BEST OF QUIKS (VEG)", note: "VEG", layout: "full" },
        { name: "BEST OF QUIKS (NON-VEG)", note: "NON-VEG", layout: "full" },
        { name: "VEG STARTER'S", note: "VEG", layout: "full" },
        { name: "NON VEG STARTER'S", note: "NON-VEG", layout: "full" },
        { name: "NON VEG APPETIZER'S", note: "NON-VEG", layout: "half" },
        { name: "PLATTERS", note: "TO SHARE", layout: "half" },
      ],
    },
    {
      id: "pizzas",
      name: "PIZZAS",
      groups: [
        { name: "PIZZAS", note: "VEG & NON-VEG", layout: "full" },
      ],
    },
    {
      id: "rice-noodles",
      name: "RICE & NOODLES",
      groups: [
        { name: "CHOPSUEY", note: "VEG · NON-VEG · MIX", layout: "full" },
        { name: "FRIED RICE", note: "VEG · PANEER · EGG · CHICKEN · MIX", layout: "full" },
        { name: "NOODLES", note: "VEG · PANEER · EGG · CHICKEN · MIX", layout: "full" },
        { name: "CHINESE GRAVIES", note: "VEG · PANEER · CHICKEN", layout: "full" },
      ],
    },
    {
      id: "sandwiches",
      name: "SANDWICHES",
      groups: [
        { name: "VEG SANDWICHES", note: "VEG", layout: "half" },
        { name: "NON-VEG SANDWICHES", note: "NON-VEG", layout: "half" },
      ],
    },
    {
      id: "shakes-juices",
      name: "SHAKES & JUICES",
      groups: [
        { name: "THICKSHAKES", note: "VEG", layout: "full" },
        { name: "FRESH FRUIT JUICES", note: "VEG", layout: "full" },
      ],
    },
    {
      id: "coffee-chocolate",
      name: "COFFEE & CHOCOLATE",
      groups: [
        { name: "ICED COFFEE", note: "VEG", layout: "half" },
        { name: "COLD COFFEE", note: "VEG", layout: "half" },
        { name: "HOT CHOCOLATE", note: "VEG", layout: "full" },
      ],
    },
    {
      id: "desserts",
      name: "DESSERTS",
      groups: [
        { name: "SUNDAES", note: "VEG", layout: "full" },
        { name: "WAFFLES", note: "VEG", layout: "half" },
        { name: "PANCAKES", note: "VEG", layout: "half" },
      ],
    },
  ];

  /* ————————————————————————————————————————————————————————————————————————
     EDIT THE MENU BELOW
     ———————————————————————————————————————————————————————————————————————— */
  const rawItems = {

    /* ---- soups-salads ---- */
    /* SOUPS — CLEAR & ASIAN */
    "tom-yum-soup": {
      id: "tom-yum-soup", name: "Tom Yum Soup", section: "soups-salads", group: "SOUPS — CLEAR & ASIAN",
      diet: "veg", price: 249, image: IMG.soup1,
      variants: [
        { id: "veg", label: "Veg", price: 249, diet: "veg" },
        { id: "nonveg", label: "Non Veg", price: 279, diet: "nonveg" },
      ],
    },
    "hot-sour-soup": {
      id: "hot-sour-soup", name: "Hot & Sour Soup", section: "soups-salads", group: "SOUPS — CLEAR & ASIAN",
      diet: "veg", price: 249, image: IMG.soup2,
      variants: [
        { id: "veg", label: "Veg", price: 249, diet: "veg" },
        { id: "nonveg", label: "Non Veg", price: 279, diet: "nonveg" },
      ],
    },
    "manchow-soup": {
      id: "manchow-soup", name: "Manchow Soup", section: "soups-salads", group: "SOUPS — CLEAR & ASIAN",
      diet: "veg", price: 249, image: IMG.soup3,
      variants: [
        { id: "veg", label: "Veg", price: 249, diet: "veg" },
        { id: "nonveg", label: "Non Veg", price: 279, diet: "nonveg" },
      ],
    },
    "sweet-corn-soup": {
      id: "sweet-corn-soup", name: "Sweet Corn Soup", section: "soups-salads", group: "SOUPS — CLEAR & ASIAN",
      diet: "veg", price: 249, image: IMG.soup4,
      variants: [
        { id: "veg", label: "Veg", price: 249, diet: "veg" },
        { id: "nonveg", label: "Non Veg", price: 279, diet: "nonveg" },
      ],
    },
    "lemon-coriander-soup": {
      id: "lemon-coriander-soup", name: "Lemon Coriander Soup", section: "soups-salads", group: "SOUPS — CLEAR & ASIAN",
      diet: "veg", price: 249, image: IMG.soup5,
      variants: [
        { id: "veg", label: "Veg", price: 249, diet: "veg" },
        { id: "nonveg", label: "Non Veg", price: 279, diet: "nonveg" },
      ],
    },
    /* SOUPS — CREAM & CONTINENTAL */
    "cream-of-mushroom-soup": {
      id: "cream-of-mushroom-soup", name: "Cream of Mushroom Soup", section: "soups-salads", group: "SOUPS — CREAM & CONTINENTAL",
      diet: "veg", price: 279, image: IMG.soup6,
      variants: [
        { id: "veg", label: "Veg", price: 279, diet: "veg" },
        { id: "nonveg", label: "Non Veg", price: 299, diet: "nonveg" },
      ],
    },
    "cream-of-broccoli": {
      id: "cream-of-broccoli", name: "Cream of Broccoli", section: "soups-salads", group: "SOUPS — CREAM & CONTINENTAL",
      diet: "veg", price: 279, image: IMG.soup1,
      variants: [
        { id: "veg", label: "Veg", price: 279, diet: "veg" },
        { id: "nonveg", label: "Non Veg", price: 299, diet: "nonveg" },
      ],
    },
    "spinach-garlic-soup": {
      id: "spinach-garlic-soup", name: "Spinach Garlic Soup", section: "soups-salads", group: "SOUPS — CREAM & CONTINENTAL",
      diet: "veg", price: 279, image: IMG.soup2,
      variants: [
        { id: "veg", label: "Veg", price: 279, diet: "veg" },
        { id: "nonveg", label: "Non Veg", price: 299, diet: "nonveg" },
      ],
    },
    "alfredo-soup-with-chicken-chunks": { id: "alfredo-soup-with-chicken-chunks", name: "Alfredo Soup with Chicken Chunks", section: "soups-salads", group: "SOUPS — CREAM & CONTINENTAL", diet: "nonveg", price: 299, image: IMG.soup5 },
    "cream-of-chicken": { id: "cream-of-chicken", name: "Cream of Chicken", section: "soups-salads", group: "SOUPS — CREAM & CONTINENTAL", diet: "nonveg", price: 299, image: IMG.soup3 },
    "mutton-sorba": { id: "mutton-sorba", name: "Mutton Sorba", section: "soups-salads", group: "SOUPS — CREAM & CONTINENTAL", diet: "nonveg", price: 349, image: IMG.soup4 },
    /* SALADS */
    "caesar-salad": {
      id: "caesar-salad", name: "Caesar Salad", section: "soups-salads", group: "SALADS",
      diet: "veg", price: 299, image: IMG.salad1,
      variants: [
        { id: "veg", label: "Veg", price: 299, diet: "veg" },
        { id: "nonveg", label: "Non Veg", price: 349, diet: "nonveg" },
      ],
    },
    "watermelon-feta-cheese-salad": { id: "watermelon-feta-cheese-salad", name: "Watermelon & Feta Cheese Salad", section: "soups-salads", group: "SALADS", diet: "veg", price: 299, image: IMG.salad2 },
    "boiled-egg-salad": { id: "boiled-egg-salad", name: "Boiled Egg Salad", section: "soups-salads", group: "SALADS", diet: "egg", price: 329, image: IMG.salad3 },
    "chicken-pineapple-salad": { id: "chicken-pineapple-salad", name: "Chicken Pineapple Salad", section: "soups-salads", group: "SALADS", diet: "nonveg", price: 329, image: IMG.salad4 },
    "classic-chicken-salad-season-salt": { id: "classic-chicken-salad-season-salt", name: "Classic Chicken Salad with Season Salt", section: "soups-salads", group: "SALADS", diet: "nonveg", price: 329, image: IMG.salad5 },
    /* DIMSUM MOMO'S VEG/NON-VEG */
    "veg-momos": {
      id: "veg-momos", name: "Veg Momos (6 pieces)", section: "soups-salads", group: "DIMSUM MOMO'S VEG/NON-VEG",
      diet: "veg", price: 249, image: IMG.momos1,
      variants: [
        { id: "steamed", label: "Steamed", price: 249, diet: "veg" },
        { id: "fried", label: "Fried", price: 289, diet: "veg" },
        { id: "manch-tossed", label: "Manch. Tossed", price: 329, diet: "veg" },
      ],
    },
    "malaysian-toss-momos": {
      id: "malaysian-toss-momos", name: "Malaysian Toss Momos", section: "soups-salads", group: "DIMSUM MOMO'S VEG/NON-VEG",
      diet: "veg", price: 249, image: IMG.momos2,
      variants: [
        { id: "steamed", label: "Steamed", price: 249, diet: "veg" },
        { id: "fried", label: "Fried", price: 289, diet: "veg" },
        { id: "manch-tossed", label: "Manch. Tossed", price: 329, diet: "veg" },
      ],
    },
    "chicken-momos": {
      id: "chicken-momos", name: "Chicken Momos (6 pieces)", section: "soups-salads", group: "DIMSUM MOMO'S VEG/NON-VEG",
      diet: "nonveg", price: 279, image: IMG.momos3,
      variants: [
        { id: "steamed", label: "Steamed", price: 279, diet: "veg" },
        { id: "fried", label: "Fried", price: 299, diet: "veg" },
        { id: "manch-tossed", label: "Manch. Tossed", price: 329, diet: "veg" },
      ],
    },

    /* ---- small-plates ---- */
    /* BEST OF QUIKS (VEG) */
    "french-fries": {
      id: "french-fries", name: "French Fries", section: "small-plates", group: "BEST OF QUIKS (VEG)",
      diet: "veg", price: 219, image: IMG.fries,
      variants: [
        { id: "salted", label: "Salted", price: 219, diet: "veg" },
        { id: "peri-peri", label: "Peri Peri", price: 229, diet: "veg" },
        { id: "masala", label: "Masala", price: 239, diet: "veg" },
      ],
    },
    "potato-cheese-shots": { id: "potato-cheese-shots", name: "Potato Cheese Shots", section: "small-plates", group: "BEST OF QUIKS (VEG)", diet: "veg", price: 239, image: IMG.starter1 },
    "potato-wedges": { id: "potato-wedges", name: "Potato Wedges", section: "small-plates", group: "BEST OF QUIKS (VEG)", diet: "veg", price: 219, image: IMG.fries2 },
    "paneer-popcorn": { id: "paneer-popcorn", name: "Paneer Popcorn", section: "small-plates", group: "BEST OF QUIKS (VEG)", diet: "veg", price: 299, image: IMG.paneer1 },
    "paneer-sticks": { id: "paneer-sticks", name: "Paneer Sticks", section: "small-plates", group: "BEST OF QUIKS (VEG)", diet: "veg", price: 309, image: IMG.paneer2 },
    "onion-rings": { id: "onion-rings", name: "Onion Rings", section: "small-plates", group: "BEST OF QUIKS (VEG)", diet: "veg", price: 239, image: IMG.onionRings },
    "mexican-cheesy-fries": { id: "mexican-cheesy-fries", name: "Mexican Cheesy Fries", section: "small-plates", group: "BEST OF QUIKS (VEG)", diet: "veg", price: 309, image: IMG.fries3 },
    "loaded-chip-bowl": { id: "loaded-chip-bowl", name: "Loaded Chip Bowl", section: "small-plates", group: "BEST OF QUIKS (VEG)", diet: "veg", price: 269, image: IMG.starter2 },
    "mash-potato": { id: "mash-potato", name: "Mash Potato", section: "small-plates", group: "BEST OF QUIKS (VEG)", diet: "veg", price: 229, image: IMG.starter1 },
    "garlic-bread": { id: "garlic-bread", name: "Garlic Bread", section: "small-plates", group: "BEST OF QUIKS (VEG)", diet: "veg", price: 229, image: IMG.garlicBread },
    "cheese-garlic-bread": { id: "cheese-garlic-bread", name: "Cheese Garlic Bread", section: "small-plates", group: "BEST OF QUIKS (VEG)", diet: "veg", price: 249, image: IMG.cheeseGarlicBread },
    /* BEST OF QUIKS (NON-VEG) */
    "chicken-nuggets": { id: "chicken-nuggets", name: "Chicken Nuggets", section: "small-plates", group: "BEST OF QUIKS (NON-VEG)", diet: "nonveg", price: 349, image: IMG.nuggets },
    "chicken-popcorn": { id: "chicken-popcorn", name: "Chicken Popcorn", section: "small-plates", group: "BEST OF QUIKS (NON-VEG)", diet: "nonveg", price: 349, image: IMG.popcorn },
    "crispy-chicken-strips": { id: "crispy-chicken-strips", name: "Crispy Chicken Strips", section: "small-plates", group: "BEST OF QUIKS (NON-VEG)", diet: "nonveg", price: 349, image: IMG.strips },
    "crispy-fish-strips": { id: "crispy-fish-strips", name: "Crispy Fish Strips", section: "small-plates", group: "BEST OF QUIKS (NON-VEG)", diet: "nonveg", price: 399, image: IMG.fish },
    "tempura-prawns": { id: "tempura-prawns", name: "Tempura Prawns", section: "small-plates", group: "BEST OF QUIKS (NON-VEG)", diet: "nonveg", price: 399, image: IMG.prawns },
    "chicken-wings-drums": { id: "chicken-wings-drums", name: "Chicken Wings / Drums", section: "small-plates", group: "BEST OF QUIKS (NON-VEG)", diet: "nonveg", price: 379, image: IMG.wings },
    "mexican-cheesy-chicken-fries": { id: "mexican-cheesy-chicken-fries", name: "Mexican Cheesy Chicken Fries", section: "small-plates", group: "BEST OF QUIKS (NON-VEG)", diet: "nonveg", price: 399, image: IMG.fries, note: "Peri Peri · BBQ · Tandoori spiced" },
    "scrambled-eggs": { id: "scrambled-eggs", name: "Scrambled Eggs", section: "small-plates", group: "BEST OF QUIKS (NON-VEG)", diet: "egg", price: 249, image: IMG.eggDish },
    "fried-eggs": { id: "fried-eggs", name: "Fried Eggs", section: "small-plates", group: "BEST OF QUIKS (NON-VEG)", diet: "egg", price: 249, image: IMG.friedEgg },
    /* VEG STARTER'S */
    "veg-manchurian-chilly-65": { id: "veg-manchurian-chilly-65", name: "Veg Manchurian / Chilly / 65", section: "small-plates", group: "VEG STARTER'S", diet: "veg", price: 289, image: IMG.manchurian },
    "gobi-manchurian-chilly-65": { id: "gobi-manchurian-chilly-65", name: "Gobi Manchurian / Chilly / 65", section: "small-plates", group: "VEG STARTER'S", diet: "veg", price: 299, image: IMG.starter1 },
    "paneer-manchurian-chilly-65": { id: "paneer-manchurian-chilly-65", name: "Paneer Manchurian / Chilly / 65", section: "small-plates", group: "VEG STARTER'S", diet: "veg", price: 329, image: IMG.paneer2 },
    "mushroom-manchurian-chilly-65": { id: "mushroom-manchurian-chilly-65", name: "Mushroom Manchurian / Chilly / 65", section: "small-plates", group: "VEG STARTER'S", diet: "veg", price: 299, image: IMG.chilliGravy },
    "baby-corn-manchurian-chilly-65": { id: "baby-corn-manchurian-chilly-65", name: "Baby Corn Manchurian / Chilly / 65", section: "small-plates", group: "VEG STARTER'S", diet: "veg", price: 299, image: IMG.starter2 },
    "paneer-majestic-schezwan": { id: "paneer-majestic-schezwan", name: "Paneer Majestic / Schezwan / Mustard / 3 Flavoured / Pepper / Dragon", section: "small-plates", group: "VEG STARTER'S", diet: "veg", price: 299, image: IMG.paneer1 },
    "crispy-corn": { id: "crispy-corn", name: "Crispy Corn", section: "small-plates", group: "VEG STARTER'S", diet: "veg", price: 289, image: IMG.fries3 },
    "crispy-baby-corn": { id: "crispy-baby-corn", name: "Crispy Baby Corn", section: "small-plates", group: "VEG STARTER'S", diet: "veg", price: 289, image: IMG.fries2 },
    /* NON VEG STARTER'S */
    "egg-manchurian-chilly-65": { id: "egg-manchurian-chilly-65", name: "Egg Manchurian / Chilly / 65", section: "small-plates", group: "NON VEG STARTER'S", diet: "egg", price: 299, image: IMG.eggDish },
    "tai-pai-chicken": { id: "tai-pai-chicken", name: "Tai Pai Chicken", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 349, image: IMG.strips },
    "kung-pao-chicken": { id: "kung-pao-chicken", name: "Kung Pao Chicken", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 349, image: IMG.wings },
    "crispy-chicken-hot-garlic-sauce": { id: "crispy-chicken-hot-garlic-sauce", name: "Crispy Chicken with Hot Garlic Sauce", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 379, image: IMG.popcorn },
    "butter-garlic-chicken": { id: "butter-garlic-chicken", name: "Butter Garlic Chicken", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 379, image: IMG.tender },
    "hot-basil-chicken": { id: "hot-basil-chicken", name: "Hot Basil Chicken", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 349, image: IMG.nuggets },
    "chicken-manchurian-chilly-65": { id: "chicken-manchurian-chilly-65", name: "Chicken Manchurian / Chilly / 65", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 329, image: IMG.manchurian },
    "chicken-drumsticks-6-pieces": { id: "chicken-drumsticks-6-pieces", name: "Chicken Drumsticks (6 pieces)", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 349, image: IMG.wings },
    "chicken-lollipops-6-pieces": { id: "chicken-lollipops-6-pieces", name: "Chicken Lollipops (6 pieces)", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 349, image: IMG.nuggets },
    "chicken-majestic-schezwan": { id: "chicken-majestic-schezwan", name: "Chicken Majestic / Schezwan / Mustard / 3 Flavoured / Pepper / Dragon", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 349, image: IMG.tender },
    "fish-chilly-ginger": { id: "fish-chilly-ginger", name: "Fish Chilly / Ginger / Apollo / Basil / 3 Flavoured / Crispy", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 399, image: IMG.fish },
    "pocket-fish": { id: "pocket-fish", name: "Pocket Fish", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 379, image: IMG.fish },
    "hot-basil-fish": { id: "hot-basil-fish", name: "Hot Basil Fish", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 379, image: IMG.fish },
    "crispy-fish-hot-garlic-sauce": { id: "crispy-fish-hot-garlic-sauce", name: "Crispy Fish with Hot Garlic Sauce", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 379, image: IMG.fish },
    "butter-garlic-prawns": { id: "butter-garlic-prawns", name: "Butter Garlic Prawns", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 379, image: IMG.prawns },
    "oriental-prawns": { id: "oriental-prawns", name: "Oriental Prawns", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 379, image: IMG.prawnsPlate },
    "prawns-manchurian-chilly": { id: "prawns-manchurian-chilly", name: "Prawns Manchurian / Chilly / Ginger / Salt & Pepper / Dragon / 3 Flavoured / Crispy", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 379, image: IMG.prawns },
    /* NON VEG APPETIZER'S */
    "chicken-tender": { id: "chicken-tender", name: "Chicken Tender", section: "small-plates", group: "NON VEG APPETIZER'S", diet: "nonveg", price: 399, image: IMG.tender },
    "fish-chips": { id: "fish-chips", name: "Fish & Chips", section: "small-plates", group: "NON VEG APPETIZER'S", diet: "nonveg", price: 399, image: IMG.fish },
    "5-herbs-sauteed-prawns": { id: "5-herbs-sauteed-prawns", name: "5 Herbs Sautéed Prawns", section: "small-plates", group: "NON VEG APPETIZER'S", diet: "nonveg", price: 399, image: IMG.prawns },
    /* PLATTERS */
    "veg-platter": { id: "veg-platter", name: "Veg Platter", section: "small-plates", group: "PLATTERS", diet: "veg", price: 699, image: IMG.vegPlatter },
    "nonveg-platter": { id: "nonveg-platter", name: "Non-veg Platter", section: "small-plates", group: "PLATTERS", diet: "nonveg", price: 799, image: IMG.nonvegPlatter },

    /* ---- pizzas ---- */
    /* PIZZAS */
    "margherita-pizza": { id: "margherita-pizza", name: "Margherita Pizza", section: "pizzas", group: "PIZZAS", diet: "veg", price: 349, image: IMG.margherita },
    "onion-mushroom-pizza": { id: "onion-mushroom-pizza", name: "Onion Mushroom Pizza", section: "pizzas", group: "PIZZAS", diet: "veg", price: 379, image: IMG.onionMushroom },
    "grilled-veg-pizza": { id: "grilled-veg-pizza", name: "Grilled Veg Pizza", section: "pizzas", group: "PIZZAS", diet: "veg", price: 379, image: IMG.grilledVegPizza },
    "corn-cheese-pizza": { id: "corn-cheese-pizza", name: "Corn Cheese Pizza", section: "pizzas", group: "PIZZAS", diet: "veg", price: 399, image: IMG.cornCheesePizza },
    "paneer-tikka-pizza": { id: "paneer-tikka-pizza", name: "Paneer Tikka Pizza", section: "pizzas", group: "PIZZAS", diet: "veg", price: 399, image: IMG.paneerPizza },
    "bbq-chicken-pizza": { id: "bbq-chicken-pizza", name: "BBQ Chicken Pizza", section: "pizzas", group: "PIZZAS", diet: "nonveg", price: 399, image: IMG.bbqPizza },
    "peri-peri-chicken-pizza": { id: "peri-peri-chicken-pizza", name: "Peri Peri Chicken Pizza", section: "pizzas", group: "PIZZAS", diet: "nonveg", price: 399, image: IMG.periPizza },
    "tandoori-chicken-pizza": { id: "tandoori-chicken-pizza", name: "Tandoori Chicken Pizza", section: "pizzas", group: "PIZZAS", diet: "nonveg", price: 399, image: IMG.tandooriPizza },
    "grilled-chicken-pizza": { id: "grilled-chicken-pizza", name: "Grilled Chicken Pizza", section: "pizzas", group: "PIZZAS", diet: "nonveg", price: 399, image: IMG.grilledChickenPizza },
    "chicken-pepperoni-pizza": { id: "chicken-pepperoni-pizza", name: "Chicken Pepperoni Pizza", section: "pizzas", group: "PIZZAS", diet: "nonveg", price: 449, image: IMG.pepperoniPizza },
    "prawns-pizza": { id: "prawns-pizza", name: "Prawn’s Pizza", section: "pizzas", group: "PIZZAS", diet: "nonveg", price: 449, image: IMG.prawnsPizza },
    "amas-elite-special-mix-nonveg-pizza": { id: "amas-elite-special-mix-nonveg-pizza", name: "Amas Elite Special Mix of NonVeg Pizza", section: "pizzas", group: "PIZZAS", diet: "nonveg", price: 599, image: IMG.amasPizza, note: "Chicken · Fish · Prawns" },

    /* ---- rice-noodles ---- */
    /* CHOPSUEY */
    "american-chopsuey": {
      id: "american-chopsuey", name: "American Chopsuey", section: "rice-noodles", group: "CHOPSUEY",
      diet: "veg", price: 299, image: IMG.chopsuey1,
      variants: [
        { id: "veg", label: "Veg", price: 299, diet: "veg" },
        { id: "nonveg", label: "Non Veg", price: 349, diet: "nonveg" },
        { id: "mix", label: "Mix", price: 379, diet: "nonveg" },
      ],
    },
    "chinese-chopsuey": {
      id: "chinese-chopsuey", name: "Chinese Chopsuey", section: "rice-noodles", group: "CHOPSUEY",
      diet: "veg", price: 299, image: IMG.chopsuey2,
      variants: [
        { id: "veg", label: "Veg", price: 299, diet: "veg" },
        { id: "nonveg", label: "Non Veg", price: 349, diet: "nonveg" },
        { id: "mix", label: "Mix", price: 379, diet: "nonveg" },
      ],
    },
    "schezwan-chopsuey": {
      id: "schezwan-chopsuey", name: "Schezwan Chopsuey", section: "rice-noodles", group: "CHOPSUEY",
      diet: "veg", price: 299, image: IMG.chopsuey3,
      variants: [
        { id: "veg", label: "Veg", price: 299, diet: "veg" },
        { id: "nonveg", label: "Non Veg", price: 349, diet: "nonveg" },
        { id: "mix", label: "Mix", price: 379, diet: "nonveg" },
      ],
    },
    /* FRIED RICE */
    "rice": {
      id: "rice", name: "Rice", section: "rice-noodles", group: "FRIED RICE",
      diet: "veg", price: 229, image: IMG.rice,
      variants: [
        { id: "veg", label: "Veg", price: 229, diet: "veg" },
        { id: "paneer", label: "Paneer", price: 249, diet: "veg" },
        { id: "egg", label: "Egg", price: 279, diet: "egg" },
        { id: "chicken", label: "Chicken", price: 299, diet: "nonveg" },
        { id: "mix", label: "Mix", price: 329, diet: "nonveg" },
      ],
    },
    "schezwan-rice": {
      id: "schezwan-rice", name: "Schezwan Rice", section: "rice-noodles", group: "FRIED RICE",
      diet: "veg", price: 249, image: IMG.schezwanRice,
      variants: [
        { id: "veg", label: "Veg", price: 249, diet: "veg" },
        { id: "paneer", label: "Paneer", price: 279, diet: "veg" },
        { id: "egg", label: "Egg", price: 279, diet: "egg" },
        { id: "chicken", label: "Chicken", price: 299, diet: "nonveg" },
        { id: "mix", label: "Mix", price: 329, diet: "nonveg" },
      ],
    },
    "brunt-garlic-fried-rice": {
      id: "brunt-garlic-fried-rice", name: "Brunt Garlic Fried Rice", section: "rice-noodles", group: "FRIED RICE",
      diet: "veg", price: 249, image: IMG.garlicRice,
      variants: [
        { id: "veg", label: "Veg", price: 249, diet: "veg" },
        { id: "paneer", label: "Paneer", price: 279, diet: "veg" },
        { id: "egg", label: "Egg", price: 279, diet: "egg" },
        { id: "chicken", label: "Chicken", price: 299, diet: "nonveg" },
        { id: "mix", label: "Mix", price: 329, diet: "nonveg" },
      ],
    },
    "shanghai-fried-rice": {
      id: "shanghai-fried-rice", name: "Shanghai Fried Rice", section: "rice-noodles", group: "FRIED RICE",
      diet: "veg", price: 249, image: IMG.rice,
      variants: [
        { id: "veg", label: "Veg", price: 249, diet: "veg" },
        { id: "paneer", label: "Paneer", price: 279, diet: "veg" },
        { id: "egg", label: "Egg", price: 279, diet: "egg" },
        { id: "chicken", label: "Chicken", price: 299, diet: "nonveg" },
        { id: "mix", label: "Mix", price: 329, diet: "nonveg" },
      ],
    },
    "zeera-rice": {
      id: "zeera-rice", name: "Zeera Rice", section: "rice-noodles", group: "FRIED RICE",
      diet: "veg", price: 249, image: IMG.garlicRice,
      variants: [
        { id: "veg", label: "Veg", price: 249, diet: "veg" },
      ],
    },
    "curd-rice": {
      id: "curd-rice", name: "Curd Rice", section: "rice-noodles", group: "FRIED RICE",
      diet: "veg", price: 279, image: IMG.rice,
      variants: [
        { id: "veg", label: "Veg", price: 279, diet: "veg" },
      ],
    },
    "chilli-garlic-rice": {
      id: "chilli-garlic-rice", name: "Chilli Garlic Rice", section: "rice-noodles", group: "FRIED RICE",
      diet: "veg", price: 299, image: IMG.schezwanRice,
      variants: [
        { id: "veg", label: "Veg", price: 299, diet: "veg" },
        { id: "chicken", label: "Chicken", price: 349, diet: "nonveg" },
      ],
    },
    "tripel-rice": {
      id: "tripel-rice", name: "Tripel Rice", section: "rice-noodles", group: "FRIED RICE",
      diet: "veg", price: 299, image: IMG.garlicRice,
      variants: [
        { id: "veg", label: "Veg", price: 299, diet: "veg" },
        { id: "chicken", label: "Chicken", price: 349, diet: "nonveg" },
      ],
    },
    "mushroom-rice": {
      id: "mushroom-rice", name: "Mushroom Rice", section: "rice-noodles", group: "FRIED RICE",
      diet: "veg", price: 299, image: IMG.garlicRice,
      variants: [
        { id: "veg", label: "Veg", price: 299, diet: "veg" },
      ],
    },
    /* NOODLES */
    "soft-noodles": {
      id: "soft-noodles", name: "Soft Noodles", section: "rice-noodles", group: "NOODLES",
      diet: "veg", price: 249, image: IMG.noodlesLight,
      variants: [
        { id: "veg", label: "Veg", price: 249, diet: "veg" },
        { id: "paneer", label: "Paneer", price: 279, diet: "veg" },
        { id: "egg", label: "Egg", price: 279, diet: "egg" },
        { id: "chicken", label: "Chicken", price: 299, diet: "nonveg" },
        { id: "mix", label: "Mix", price: 329, diet: "nonveg" },
      ],
    },
    "hakka-noodles": {
      id: "hakka-noodles", name: "Hakka Noodles", section: "rice-noodles", group: "NOODLES",
      diet: "veg", price: 249, image: IMG.noodlesDark,
      variants: [
        { id: "veg", label: "Veg", price: 249, diet: "veg" },
        { id: "paneer", label: "Paneer", price: 279, diet: "veg" },
        { id: "egg", label: "Egg", price: 279, diet: "egg" },
        { id: "chicken", label: "Chicken", price: 299, diet: "nonveg" },
        { id: "mix", label: "Mix", price: 329, diet: "nonveg" },
      ],
    },
    "schezwan-noodles": {
      id: "schezwan-noodles", name: "Schezwan Noodles", section: "rice-noodles", group: "NOODLES",
      diet: "veg", price: 249, image: IMG.noodlesSpicy,
      variants: [
        { id: "veg", label: "Veg", price: 249, diet: "veg" },
        { id: "paneer", label: "Paneer", price: 279, diet: "veg" },
        { id: "egg", label: "Egg", price: 279, diet: "egg" },
        { id: "chicken", label: "Chicken", price: 299, diet: "nonveg" },
        { id: "mix", label: "Mix", price: 329, diet: "nonveg" },
      ],
    },
    "brunt-garlic-noodles": {
      id: "brunt-garlic-noodles", name: "Brunt Garlic Noodles", section: "rice-noodles", group: "NOODLES",
      diet: "veg", price: 279, image: IMG.noodlesDark,
      variants: [
        { id: "veg", label: "Veg", price: 279, diet: "veg" },
        { id: "paneer", label: "Paneer", price: 299, diet: "veg" },
        { id: "egg", label: "Egg", price: 299, diet: "egg" },
        { id: "chicken", label: "Chicken", price: 329, diet: "nonveg" },
        { id: "mix", label: "Mix", price: 349, diet: "nonveg" },
      ],
    },
    "chilli-garlic-noodles": {
      id: "chilli-garlic-noodles", name: "Chilli Garlic Noodles", section: "rice-noodles", group: "NOODLES",
      diet: "veg", price: 279, image: IMG.noodlesSpicy,
      variants: [
        { id: "veg", label: "Veg", price: 279, diet: "veg" },
        { id: "paneer", label: "Paneer", price: 299, diet: "veg" },
        { id: "egg", label: "Egg", price: 299, diet: "egg" },
        { id: "chicken", label: "Chicken", price: 329, diet: "nonveg" },
        { id: "mix", label: "Mix", price: 349, diet: "nonveg" },
      ],
    },
    "combination-schezwan-noodles": {
      id: "combination-schezwan-noodles", name: "Combination Schezwan Noodles", section: "rice-noodles", group: "NOODLES",
      diet: "veg", price: 279, image: IMG.noodlesLight,
      variants: [
        { id: "veg", label: "Veg", price: 279, diet: "veg" },
        { id: "paneer", label: "Paneer", price: 299, diet: "veg" },
        { id: "egg", label: "Egg", price: 299, diet: "egg" },
        { id: "chicken", label: "Chicken", price: 329, diet: "nonveg" },
        { id: "mix", label: "Mix", price: 349, diet: "nonveg" },
      ],
    },
    /* CHINESE GRAVIES */
    "manchurian-gravy": {
      id: "manchurian-gravy", name: "Manchurian Gravy", section: "rice-noodles", group: "CHINESE GRAVIES",
      diet: "veg", price: 279, image: IMG.manchurian,
      variants: [
        { id: "veg", label: "Veg", price: 279, diet: "veg" },
        { id: "paneer", label: "Paneer", price: 299, diet: "veg" },
        { id: "chicken", label: "Chicken", price: 329, diet: "nonveg" },
      ],
    },
    "chilli-gravy": {
      id: "chilli-gravy", name: "Chilli Gravy", section: "rice-noodles", group: "CHINESE GRAVIES",
      diet: "veg", price: 279, image: IMG.chilliGravy,
      variants: [
        { id: "veg", label: "Veg", price: 279, diet: "veg" },
        { id: "paneer", label: "Paneer", price: 299, diet: "veg" },
        { id: "chicken", label: "Chicken", price: 329, diet: "nonveg" },
      ],
    },
    "schezwan-gravy": {
      id: "schezwan-gravy", name: "Schezwan Gravy", section: "rice-noodles", group: "CHINESE GRAVIES",
      diet: "veg", price: 279, image: IMG.schezwanGravy,
      variants: [
        { id: "veg", label: "Veg", price: 279, diet: "veg" },
        { id: "paneer", label: "Paneer", price: 299, diet: "veg" },
        { id: "chicken", label: "Chicken", price: 329, diet: "nonveg" },
      ],
    },

    /* ---- sandwiches ---- */
    /* VEG SANDWICHES */
    "veg-club-sandwich": { id: "veg-club-sandwich", name: "Veg Club Sandwich", section: "sandwiches", group: "VEG SANDWICHES", diet: "veg", price: 279, image: IMG.clubSandwich },
    "veg-grilled-sandwich": { id: "veg-grilled-sandwich", name: "Veg Grilled Sandwich", section: "sandwiches", group: "VEG SANDWICHES", diet: "veg", price: 279, image: IMG.toastSandwich },
    "corn-cheese-sandwich": { id: "corn-cheese-sandwich", name: "Corn Cheese Sandwich", section: "sandwiches", group: "VEG SANDWICHES", diet: "veg", price: 299, image: IMG.subSandwich },
    "spinach-corn-sandwich": { id: "spinach-corn-sandwich", name: "Spinach Corn Sandwich", section: "sandwiches", group: "VEG SANDWICHES", diet: "veg", price: 299, image: IMG.cabbageSandwich },
    "sauteed-paneer-tikka-sandwich": { id: "sauteed-paneer-tikka-sandwich", name: "Sautéed Paneer Tikka Sandwich", section: "sandwiches", group: "VEG SANDWICHES", diet: "veg", price: 329, image: IMG.stackedSandwich },
    "egg-mayo-sandwich": { id: "egg-mayo-sandwich", name: "Egg & Mayo Sandwich", section: "sandwiches", group: "VEG SANDWICHES", diet: "egg", price: 299, image: IMG.hamSandwich },
    /* NON-VEG SANDWICHES */
    "chicken-cheese-sandwich": { id: "chicken-cheese-sandwich", name: "Chicken Cheese Sandwich", section: "sandwiches", group: "NON-VEG SANDWICHES", diet: "nonveg", price: 349, image: IMG.hamSandwich },
    "chicken-club-sandwich": { id: "chicken-club-sandwich", name: "Chicken Club Sandwich", section: "sandwiches", group: "NON-VEG SANDWICHES", diet: "nonveg", price: 349, image: IMG.clubSandwich },
    "continental-chicken-sandwich": { id: "continental-chicken-sandwich", name: "Continental Chicken Sandwich", section: "sandwiches", group: "NON-VEG SANDWICHES", diet: "nonveg", price: 379, image: IMG.hamSandwich },
    "grilled-chicken-sandwich": { id: "grilled-chicken-sandwich", name: "Grilled Chicken Sandwich", section: "sandwiches", group: "NON-VEG SANDWICHES", diet: "nonveg", price: 349, image: IMG.toastSandwich },
    "peri-peri-chicken-sandwich": { id: "peri-peri-chicken-sandwich", name: "Peri Peri Chicken Sandwich", section: "sandwiches", group: "NON-VEG SANDWICHES", diet: "nonveg", price: 349, image: IMG.subSandwich },
    "tandoori-chicken-sandwich": { id: "tandoori-chicken-sandwich", name: "Tandoori Chicken Sandwich", section: "sandwiches", group: "NON-VEG SANDWICHES", diet: "nonveg", price: 349, image: IMG.cabbageSandwich },
    "bbq-chicken-sandwich": { id: "bbq-chicken-sandwich", name: "BBQ Chicken Sandwich", section: "sandwiches", group: "NON-VEG SANDWICHES", diet: "nonveg", price: 349, image: IMG.hamSandwich },

    /* ---- shakes-juices ---- */
    /* THICKSHAKES */
    "butterscotch-thick-shake": { id: "butterscotch-thick-shake", name: "Butterscotch Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 279, image: IMG.shake1 },
    "pineapple-passion-thick-shake": { id: "pineapple-passion-thick-shake", name: "Pineapple Passion Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 279, image: IMG.shake2 },
    "mango-blast-thick-shake": { id: "mango-blast-thick-shake", name: "Mango Blast Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 279, image: IMG.shake3 },
    "banana-caramel-thick-shake": { id: "banana-caramel-thick-shake", name: "Banana Caramel Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 279, image: IMG.shake4 },
    "white-chocolate-thick-shake": { id: "white-chocolate-thick-shake", name: "White Chocolate Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 279, image: IMG.shake1 },
    "strawberry-banana-thick-shake": { id: "strawberry-banana-thick-shake", name: "Strawberry Banana Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 299, image: IMG.shake2 },
    "choco-blackcurrant-shake": { id: "choco-blackcurrant-shake", name: "Choco Blackcurrant Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 299, image: IMG.shake3 },
    "oreo-banana-shake": { id: "oreo-banana-shake", name: "Oreo Banana Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 299, image: IMG.shake4 },
    "belgian-chocolate-thick-shake": { id: "belgian-chocolate-thick-shake", name: "Belgian Chocolate Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 299, image: IMG.shake1 },
    "peanut-brownie-thick-shake": { id: "peanut-brownie-thick-shake", name: "Peanut Brownie Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 319, image: IMG.brownie1 },
    "kit-kat-oreo-thick-shake": { id: "kit-kat-oreo-thick-shake", name: "Kit Kat Oreo Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 319, image: IMG.shake2 },
    "oreo-hazelnut-thick-shake": { id: "oreo-hazelnut-thick-shake", name: "Oreo Hazelnut Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 319, image: IMG.shake3 },
    "choco-brownie-thick-shake": { id: "choco-brownie-thick-shake", name: "Choco Brownie Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 329, image: IMG.brownie2 },
    "creamy-kitkat-shake": { id: "creamy-kitkat-shake", name: "Creamy KitKat Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 329, image: IMG.shake4 },
    "nutella-brownie-thick-shake": { id: "nutella-brownie-thick-shake", name: "Nutella Brownie Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 349, image: IMG.brownie1 },
    "strawberry-almond-shake": { id: "strawberry-almond-shake", name: "Strawberry Almond Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 349, image: IMG.shake1 },
    "strawberry-saffron-thick-shake": { id: "strawberry-saffron-thick-shake", name: "Strawberry Saffron Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 349, image: IMG.shake2 },
    "dry-fruit-thick-shake": { id: "dry-fruit-thick-shake", name: "Dry Fruit Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 379, image: IMG.shake3 },
    "ferrero-rocher-freak-shake": { id: "ferrero-rocher-freak-shake", name: "Ferrero Rocher Freak Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 379, image: IMG.brownie2 },
    /* FRESH FRUIT JUICES */
    "black-grape": { id: "black-grape", name: "Black Grape", section: "shakes-juices", group: "FRESH FRUIT JUICES", diet: "veg", price: 149, image: IMG.juice1 },
    "muskmelon": { id: "muskmelon", name: "Muskmelon", section: "shakes-juices", group: "FRESH FRUIT JUICES", diet: "veg", price: 149, image: IMG.juice2 },
    "pineapple": { id: "pineapple", name: "Pineapple", section: "shakes-juices", group: "FRESH FRUIT JUICES", diet: "veg", price: 149, image: IMG.juice3 },
    "watermelon": { id: "watermelon", name: "Watermelon", section: "shakes-juices", group: "FRESH FRUIT JUICES", diet: "veg", price: 149, image: IMG.juice1 },
    "beetroot": { id: "beetroot", name: "Beetroot", section: "shakes-juices", group: "FRESH FRUIT JUICES", diet: "veg", price: 129, image: IMG.juice2 },
    "avocado": { id: "avocado", name: "Avocado", section: "shakes-juices", group: "FRESH FRUIT JUICES", diet: "veg", price: 179, image: IMG.juice3 },
    "abc": { id: "abc", name: "ABC", section: "shakes-juices", group: "FRESH FRUIT JUICES", diet: "veg", price: 179, image: IMG.juice1 },

    /* ---- coffee-chocolate ---- */
    /* ICED COFFEE */
    "iced-americano": { id: "iced-americano", name: "Iced Americano", section: "coffee-chocolate", group: "ICED COFFEE", diet: "veg", price: 179, image: IMG.icedCoffee1 },
    "iced-hazelnut": { id: "iced-hazelnut", name: "Iced Hazelnut", section: "coffee-chocolate", group: "ICED COFFEE", diet: "veg", price: 229, image: IMG.icedCoffee2 },
    "dark-chocolate": { id: "dark-chocolate", name: "Dark Chocolate", section: "coffee-chocolate", group: "ICED COFFEE", diet: "veg", price: 229, image: IMG.icedCoffee3 },
    "iced-caramel": { id: "iced-caramel", name: "Iced Caramel", section: "coffee-chocolate", group: "ICED COFFEE", diet: "veg", price: 229, image: IMG.icedCoffee1 },
    "french-vanilla": { id: "french-vanilla", name: "French Vanilla", section: "coffee-chocolate", group: "ICED COFFEE", diet: "veg", price: 229, image: IMG.icedCoffee2 },
    "iced-latte": { id: "iced-latte", name: "Iced Latte", section: "coffee-chocolate", group: "ICED COFFEE", diet: "veg", price: 229, image: IMG.icedCoffee3 },
    "iced-mocha": { id: "iced-mocha", name: "Iced Mocha", section: "coffee-chocolate", group: "ICED COFFEE", diet: "veg", price: 229, image: IMG.icedCoffee1 },
    /* COLD COFFEE */
    "rich-cold-coffee": { id: "rich-cold-coffee", name: "Rich Cold Coffee", section: "coffee-chocolate", group: "COLD COFFEE", diet: "veg", price: 279, image: IMG.coldCoffee1 },
    "cafe-blast": { id: "cafe-blast", name: "Café Blast", section: "coffee-chocolate", group: "COLD COFFEE", diet: "veg", price: 279, image: IMG.coldCoffee2 },
    "choco-mint-frappe": { id: "choco-mint-frappe", name: "Choco Mint Frappe", section: "coffee-chocolate", group: "COLD COFFEE", diet: "veg", price: 279, image: IMG.coldCoffee3 },
    "chocolate-cold-coffee": { id: "chocolate-cold-coffee", name: "Chocolate Cold Coffee", section: "coffee-chocolate", group: "COLD COFFEE", diet: "veg", price: 279, image: IMG.coldCoffee1 },
    "oreo-frappe": { id: "oreo-frappe", name: "Oreo Frappe", section: "coffee-chocolate", group: "COLD COFFEE", diet: "veg", price: 319, image: IMG.coldCoffee2 },
    "mocha-brownie": { id: "mocha-brownie", name: "Mocha Brownie", section: "coffee-chocolate", group: "COLD COFFEE", diet: "veg", price: 319, image: IMG.brownie1 },
    "nutella-cold-coffee": { id: "nutella-cold-coffee", name: "Nutella Cold Coffee", section: "coffee-chocolate", group: "COLD COFFEE", diet: "veg", price: 319, image: IMG.coldCoffee3 },
    /* HOT CHOCOLATE */
    "dark-hot-chocolate": { id: "dark-hot-chocolate", name: "Dark Hot Chocolate", section: "coffee-chocolate", group: "HOT CHOCOLATE", diet: "veg", price: 229, image: IMG.hotChoc1 },
    "classic-hot-chocolate": { id: "classic-hot-chocolate", name: "Classic Hot Chocolate", section: "coffee-chocolate", group: "HOT CHOCOLATE", diet: "veg", price: 229, image: IMG.hotChoc2 },
    "caramel-hot-chocolate": { id: "caramel-hot-chocolate", name: "Caramel Hot Chocolate", section: "coffee-chocolate", group: "HOT CHOCOLATE", diet: "veg", price: 249, image: IMG.hotChoc3 },
    "oreo-cookies-hot-chocolate": { id: "oreo-cookies-hot-chocolate", name: "Oreo Cookies Hot Chocolate", section: "coffee-chocolate", group: "HOT CHOCOLATE", diet: "veg", price: 249, image: IMG.hotChoc1 },
    "brownie-hot-chocolate": { id: "brownie-hot-chocolate", name: "Brownie Hot Chocolate", section: "coffee-chocolate", group: "HOT CHOCOLATE", diet: "veg", price: 279, image: IMG.brownie1 },
    "nutella-hot-chocolate": { id: "nutella-hot-chocolate", name: "Nutella Hot Chocolate", section: "coffee-chocolate", group: "HOT CHOCOLATE", diet: "veg", price: 299, image: IMG.hotChoc2 },
    "belgian-hot-chocolate": { id: "belgian-hot-chocolate", name: "Belgian Hot Chocolate", section: "coffee-chocolate", group: "HOT CHOCOLATE", diet: "veg", price: 299, image: IMG.hotChoc3 },
    "brazilian-hot-chocolate": { id: "brazilian-hot-chocolate", name: "Brazilian Hot Chocolate", section: "coffee-chocolate", group: "HOT CHOCOLATE", diet: "veg", price: 299, image: IMG.hotChoc1 },
    "colombian-hot-chocolate": { id: "colombian-hot-chocolate", name: "Colombian Hot Chocolate", section: "coffee-chocolate", group: "HOT CHOCOLATE", diet: "veg", price: 299, image: IMG.hotChoc2 },
    "mexican-hot-chocolate": { id: "mexican-hot-chocolate", name: "Mexican Hot Chocolate", section: "coffee-chocolate", group: "HOT CHOCOLATE", diet: "veg", price: 299, image: IMG.hotChoc3 },

    /* ---- desserts ---- */
    /* SUNDAES */
    "choco-brownie": { id: "choco-brownie", name: "Choco Brownie", section: "desserts", group: "SUNDAES", diet: "veg", price: 189, image: IMG.brownie1 },
    "choco-brownie-with-ice-cream": { id: "choco-brownie-with-ice-cream", name: "Choco Brownie with Ice Cream", section: "desserts", group: "SUNDAES", diet: "veg", price: 229, image: IMG.brownie2 },
    "dark-lava-meltdown-cake": { id: "dark-lava-meltdown-cake", name: "Dark Lava Meltdown Cake", section: "desserts", group: "SUNDAES", diet: "veg", price: 189, image: IMG.brownie1 },
    "dark-lava-meltdown-cake-with-ice-cream": { id: "dark-lava-meltdown-cake-with-ice-cream", name: "Dark Lava Meltdown Cake with Ice Cream", section: "desserts", group: "SUNDAES", diet: "veg", price: 229, image: IMG.brownie2 },
    "banana-sundae": { id: "banana-sundae", name: "Banana Sundae", section: "desserts", group: "SUNDAES", diet: "veg", price: 229, image: IMG.sundae1 },
    "pineapple-sundae": { id: "pineapple-sundae", name: "Pineapple Sundae", section: "desserts", group: "SUNDAES", diet: "veg", price: 229, image: IMG.sundae2 },
    "strawberry-sundae": { id: "strawberry-sundae", name: "Strawberry Sundae", section: "desserts", group: "SUNDAES", diet: "veg", price: 229, image: IMG.sundae3 },
    "triple-sundae-top-caramel": { id: "triple-sundae-top-caramel", name: "Triple Sundae Top Caramel", section: "desserts", group: "SUNDAES", diet: "veg", price: 279, image: IMG.sundae1 },
    "brownie-sizzler": { id: "brownie-sizzler", name: "Brownie Sizzler", section: "desserts", group: "SUNDAES", diet: "veg", price: 299, image: IMG.brownie2 },
    /* WAFFLES */
    "choco-waffle": { id: "choco-waffle", name: "Choco Waffle", section: "desserts", group: "WAFFLES", diet: "veg", price: 189, image: IMG.waffle1 },
    "honey-butter-waffle": { id: "honey-butter-waffle", name: "Honey Butter Waffle", section: "desserts", group: "WAFFLES", diet: "veg", price: 189, image: IMG.waffle2 },
    "blueberry-waffle": { id: "blueberry-waffle", name: "Blueberry Waffle", section: "desserts", group: "WAFFLES", diet: "veg", price: 189, image: IMG.waffle3 },
    "strawberry-banana-waffle": { id: "strawberry-banana-waffle", name: "Strawberry Banana Waffle", section: "desserts", group: "WAFFLES", diet: "veg", price: 229, image: IMG.waffle1 },
    "nutella-waffle": { id: "nutella-waffle", name: "Nutella Waffle", section: "desserts", group: "WAFFLES", diet: "veg", price: 229, image: IMG.waffle2 },
    "extra-ice-cream": { id: "extra-ice-cream", name: "Extra Ice Cream", section: "desserts", group: "WAFFLES", diet: "veg", price: 60, image: IMG.sundae1 },
    /* PANCAKES */
    "classic-pancake": { id: "classic-pancake", name: "Classic Pancake", section: "desserts", group: "PANCAKES", diet: "veg", price: 199, image: IMG.pancake1 },
    "banana-pancake": { id: "banana-pancake", name: "Banana Pancake", section: "desserts", group: "PANCAKES", diet: "veg", price: 199, image: IMG.pancake2 },
    "strawberry-pancake": { id: "strawberry-pancake", name: "Strawberry Pancake", section: "desserts", group: "PANCAKES", diet: "veg", price: 199, image: IMG.pancake3 },
    "blueberry-pancake": { id: "blueberry-pancake", name: "Blueberry Pancake", section: "desserts", group: "PANCAKES", diet: "veg", price: 229, image: IMG.pancake4 },
    "chocolate-pancake": { id: "chocolate-pancake", name: "Chocolate Pancake", section: "desserts", group: "PANCAKES", diet: "veg", price: 229, image: IMG.pancake1 },
  };

  /* ————————————————————————————————————————————————————————————————————————
     DO NOT EDIT BELOW — normalization + shared helpers
     ———————————————————————————————————————————————————————————————————————— */

  const toPrice = (value) => {
    if (value === null || value === undefined || value === "") return null;
    const n = Number(value);
    return Number.isFinite(n) && n >= 0 ? Math.round(n) : null;
  };

  const normalizeItem = (key, src) => {
    if (!src || src.available === false) return null;
    const id = String(src.id || key || "").trim();
    const name = String(src.name || "").trim();
    if (!id || !name) return null;

    let variants = null;
    if (Array.isArray(src.variants) && src.variants.length) {
      const list = [];
      src.variants.forEach((variant, index) => {
        if (!variant) return;
        const variantId = String(variant.id || `option-${index + 1}`).trim();
        const price = toPrice(variant.price);
        if (!variantId || price === null) return;
        list.push({
          id: variantId,
          label: String(variant.label || variantId),
          price,
          diet: String(variant.diet || src.diet || "veg"),
        });
      });
      if (list.length) variants = list;
    }

    const price = variants ? Math.min(...variants.map((v) => v.price)) : toPrice(src.price);
    if (price === null) return null;

    const item = {
      id,
      name,
      section: String(src.section || "menu"),
      group: String(src.group || "MENU"),
      diet: String(src.diet || (variants && variants[0] ? variants[0].diet : "veg")),
      price,
      image: String(src.image || ""),
    };
    if (src.note) item.note = String(src.note);
    if (variants) item.variants = variants;
    return item;
  };

  const items = {};
  Object.keys(rawItems).forEach((key) => {
    const item = normalizeItem(key, rawItems[key]);
    if (item) items[item.id] = item;
  });

  const formatINR = (amount) => {
    const n = Number(amount);
    return `₹${(Number.isFinite(n) ? n : 0).toLocaleString("en-IN")}`;
  };

  const getItem = (itemId) => items[itemId] || null;

  const findVariant = (item, variantId) => {
    if (!item || !Array.isArray(item.variants) || !item.variants.length) return null;
    return item.variants.find((v) => v.id === variantId) || null;
  };

  const resolveItem = (itemOrId) => (typeof itemOrId === "string" ? items[itemOrId] || null : itemOrId || null);

  const getUnitPrice = (itemOrId, variantId = "") => {
    const item = resolveItem(itemOrId);
    if (!item) return null;
    if (Array.isArray(item.variants) && item.variants.length) {
      const variant =
        findVariant(item, variantId) || (item.variants.length === 1 && !variantId ? item.variants[0] : null);
      return variant ? variant.price : null;
    }
    return Number.isFinite(item.price) ? item.price : null;
  };

  const getItemLabel = (itemOrId, variantId = "") => {
    const item = resolveItem(itemOrId);
    if (!item) return "";
    const variant = findVariant(item, variantId);
    return variant ? `${item.name} (${variant.label})` : item.name;
  };

  window.A2_MENU = {
    currency: "INR",
    whatsapp: "918143078777",
    maxQtyPerLine: 20,
    sections,
    items,
    formatINR,
    getItem,
    findVariant,
    getUnitPrice,
    getItemLabel,
  };
})();
