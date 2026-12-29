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
        • Add or reorder sections/groups in `sections` below. New groups
          created by added items are appended automatically to their section.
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
  };

  /* Section/group layout configuration used by menu.js.
     - name must match the `group` field on items
     - note is the small right-hand label in the group heading
     - layout: "full" = full width, "half" = half width (halves pair into two columns)
     New groups/items not listed here are still rendered automatically. */
  const sections = [
    {
      id: "small-plates",
      name: "SMALL PLATES",
      groups: [
        { name: "BEST OF QUIKS", note: "NON-VEG", layout: "full" },
        { name: "NON-VEG APPETIZERS", note: "NON-VEG", layout: "half" },
        { name: "PLATTERS", note: "TO SHARE", layout: "half" },
      ],
    },
    {
      id: "pizzas",
      name: "PIZZAS",
      groups: [{ name: "PIZZAS", note: "VEG & NON-VEG", layout: "full" }],
    },
    {
      id: "rice-noodles",
      name: "RICE & NOODLES",
      groups: [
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
  ];

  /* ————————————————————————————————————————————————————————————————————————
     EDIT THE MENU BELOW
     ———————————————————————————————————————————————————————————————————————— */
  const rawItems = {

    /* ---- small-plates ---- */
    "chicken-nuggets": { id: "chicken-nuggets", name: "Chicken Nuggets", section: "small-plates", group: "BEST OF QUIKS", diet: "nonveg", price: 349, image: IMG.nuggets },
    "chicken-popcorn": { id: "chicken-popcorn", name: "Chicken Popcorn", section: "small-plates", group: "BEST OF QUIKS", diet: "nonveg", price: 349, image: IMG.popcorn },
    "crispy-chicken-strips": { id: "crispy-chicken-strips", name: "Crispy Chicken Strips", section: "small-plates", group: "BEST OF QUIKS", diet: "nonveg", price: 349, image: IMG.strips },
    "crispy-fish-strips": { id: "crispy-fish-strips", name: "Crispy Fish Strips", section: "small-plates", group: "BEST OF QUIKS", diet: "nonveg", price: 399, image: IMG.fish },
    "tempura-prawns": { id: "tempura-prawns", name: "Tempura Prawns", section: "small-plates", group: "BEST OF QUIKS", diet: "nonveg", price: 399, image: IMG.prawns },
    "chicken-wings-drums": { id: "chicken-wings-drums", name: "Chicken Wings / Drums", section: "small-plates", group: "BEST OF QUIKS", diet: "nonveg", price: 379, image: IMG.wings },
    "mexican-cheesy-chicken-fries": { id: "mexican-cheesy-chicken-fries", name: "Mexican Cheesy Chicken Fries", section: "small-plates", group: "BEST OF QUIKS", diet: "nonveg", price: 399, image: IMG.fries, note: "Peri Peri \u00b7 BBQ \u00b7 Tandoori spiced" },
    "scrambled-eggs": { id: "scrambled-eggs", name: "Scrambled Eggs", section: "small-plates", group: "BEST OF QUIKS", diet: "egg", price: 249, image: IMG.eggDish },
    "fried-eggs": { id: "fried-eggs", name: "Fried Eggs", section: "small-plates", group: "BEST OF QUIKS", diet: "egg", price: 249, image: IMG.friedEgg },
    "chicken-tender": { id: "chicken-tender", name: "Chicken Tender", section: "small-plates", group: "NON-VEG APPETIZERS", diet: "nonveg", price: 399, image: IMG.tender },
    "garlic-bread": { id: "garlic-bread", name: "Garlic Bread", section: "small-plates", group: "BEST OF QUIKS", diet: "nonveg", price: 249, image: "https://images.unsplash.com/photo-1555653686-c9669d61933f?auto=format&fit=crop&w=160&h=160&q=55" },
    "fish-chips": { id: "fish-chips", name: "Fish & Chips", section: "small-plates", group: "NON-VEG APPETIZERS", diet: "nonveg", price: 399, image: IMG.fish },
    "5-herbs-sauteed-prawns": { id: "5-herbs-sauteed-prawns", name: "5 Herbs Saut\u00e9ed Prawns", section: "small-plates", group: "NON-VEG APPETIZERS", diet: "nonveg", price: 399, image: IMG.prawns },
    "veg-platter": { id: "veg-platter", name: "Veg Platter", section: "small-plates", group: "PLATTERS", diet: "veg", price: 699, image: IMG.vegPlatter },
    "nonveg-platter": { id: "nonveg-platter", name: "Non-veg Platter", section: "small-plates", group: "PLATTERS", diet: "nonveg", price: 799, image: IMG.nonvegPlatter },

    /* ---- pizzas ---- */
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
    "prawns-pizza": { id: "prawns-pizza", name: "Prawn\u2019s Pizza", section: "pizzas", group: "PIZZAS", diet: "nonveg", price: 449, image: IMG.prawnsPizza },
    "amas-elite-special-mix-nonveg-pizza": { id: "amas-elite-special-mix-nonveg-pizza", name: "Amas Elite Special Mix of NonVeg Pizza", section: "pizzas", group: "PIZZAS", diet: "nonveg", price: 599, image: IMG.amasPizza, note: "Chicken \u00b7 Fish \u00b7 Prawns" },

    /* ---- rice-noodles ---- */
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
    "veg-club-sandwich": { id: "veg-club-sandwich", name: "Veg Club Sandwich", section: "sandwiches", group: "VEG SANDWICHES", diet: "veg", price: 279, image: IMG.clubSandwich },
    "veg-grilled-sandwich": { id: "veg-grilled-sandwich", name: "Veg Grilled Sandwich", section: "sandwiches", group: "VEG SANDWICHES", diet: "veg", price: 279, image: IMG.toastSandwich },
    "corn-cheese-sandwich": { id: "corn-cheese-sandwich", name: "Corn Cheese Sandwich", section: "sandwiches", group: "VEG SANDWICHES", diet: "veg", price: 299, image: IMG.subSandwich },
    "spinach-corn-sandwich": { id: "spinach-corn-sandwich", name: "Spinach Corn Sandwich", section: "sandwiches", group: "VEG SANDWICHES", diet: "veg", price: 299, image: IMG.cabbageSandwich },
    "sauteed-paneer-tikka-sandwich": { id: "sauteed-paneer-tikka-sandwich", name: "Saut\u00e9ed Paneer Tikka Sandwich", section: "sandwiches", group: "VEG SANDWICHES", diet: "veg", price: 329, image: IMG.stackedSandwich },
    "egg-mayo-sandwich": { id: "egg-mayo-sandwich", name: "Egg & Mayo Sandwich", section: "sandwiches", group: "VEG SANDWICHES", diet: "egg", price: 299, image: IMG.hamSandwich },
    "chicken-cheese-sandwich": { id: "chicken-cheese-sandwich", name: "Chicken Cheese Sandwich", section: "sandwiches", group: "NON-VEG SANDWICHES", diet: "nonveg", price: 349, image: IMG.hamSandwich },
    "chicken-club-sandwich": { id: "chicken-club-sandwich", name: "Chicken Club Sandwich", section: "sandwiches", group: "NON-VEG SANDWICHES", diet: "nonveg", price: 349, image: IMG.clubSandwich },
    "continental-chicken-sandwich": { id: "continental-chicken-sandwich", name: "Continental Chicken Sandwich", section: "sandwiches", group: "NON-VEG SANDWICHES", diet: "nonveg", price: 379, image: IMG.hamSandwich },
    "grilled-chicken-sandwich": { id: "grilled-chicken-sandwich", name: "Grilled Chicken Sandwich", section: "sandwiches", group: "NON-VEG SANDWICHES", diet: "nonveg", price: 349, image: IMG.toastSandwich },
    "peri-peri-chicken-sandwich": { id: "peri-peri-chicken-sandwich", name: "Peri Peri Chicken Sandwich", section: "sandwiches", group: "NON-VEG SANDWICHES", diet: "nonveg", price: 349, image: IMG.subSandwich },
    "tandoori-chicken-sandwich": { id: "tandoori-chicken-sandwich", name: "Tandoori Chicken Sandwich", section: "sandwiches", group: "NON-VEG SANDWICHES", diet: "nonveg", price: 349, image: IMG.cabbageSandwich },
    "bbq-chicken-sandwich": { id: "bbq-chicken-sandwich", name: "BBQ Chicken Sandwich", section: "sandwiches", group: "NON-VEG SANDWICHES", diet: "nonveg", price: 349, image: IMG.hamSandwich },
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
