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
          automatically at the end of the menu.
   ========================================================================== */

(() => {
  "use strict";

  const sections = [
    {
      "id": "soups-salads",
      "name": "SOUPS & SALADS",
      "groups": [
        {
          "name": "SOUPS — CLEAR & ASIAN",
          "layout": "full"
        },
        {
          "name": "SOUPS — CREAM & CONTINENTAL",
          "layout": "full"
        },
        {
          "name": "SALADS",
          "layout": "full"
        },
        {
          "name": "DIMSUM MOMO'S VEG/NON-VEG",
          "layout": "full"
        }
      ]
    },
    {
      "id": "small-plates",
      "name": "SMALL PLATES",
      "groups": [
        {
          "name": "CHOPSUEY",
          "layout": "full"
        },
        {
          "name": "BEST OF QUIKS (VEG)",
          "layout": "full"
        },
        {
          "name": "BEST OF QUIKS (NON-VEG)",
          "layout": "full"
        },
        {
          "name": "VEG STARTER'S",
          "layout": "full"
        },
        {
          "name": "NON VEG STARTER'S",
          "layout": "full"
        },
        {
          "name": "NON VEG APPETIZER'S",
          "layout": "full"
        },
        {
          "name": "PLATTERS",
          "layout": "full"
        },
        {
          "name": "SIZZLERS",
          "layout": "full"
        }
      ]
    },
    {
      "id": "pizzas",
      "name": "PIZZAS",
      "groups": [
        {
          "name": "PIZZAS",
          "layout": "full"
        }
      ]
    },
    {
      "id": "sandwiches",
      "name": "SANDWICHES & WRAPS",
      "groups": [
        {
          "name": "VEG SANDWICH'S",
          "layout": "full"
        },
        {
          "name": "NON VEG SANDWICH'S",
          "layout": "full"
        },
        {
          "name": "BURRITOS",
          "layout": "full"
        },
        {
          "name": "QUESADILLAS",
          "layout": "full"
        }
      ]
    },
    {
      "id": "south-indian",
      "name": "SOUTH INDIAN",
      "groups": [
        {
          "name": "SOUTH INDIAN STARTERS – VEG",
          "layout": "full"
        },
        {
          "name": "SOUTH INDIAN STARTERS – NON VEG",
          "layout": "full"
        },
        {
          "name": "SOUTH INDIAN PULAO'S",
          "layout": "full"
        },
        {
          "name": "SOUTH INDIAN RICE",
          "layout": "full"
        }
      ]
    },
    {
      "id": "shakes-juices",
      "name": "SHAKES, JUICES & MOCKTAILS",
      "groups": [
        {
          "name": "THICKSHAKES",
          "layout": "full"
        },
        {
          "name": "FRESH FRUIT JUICES",
          "layout": "full"
        },
        {
          "name": "MOCKTAILS",
          "layout": "full"
        },
        {
          "name": "MOJITOS",
          "layout": "full"
        }
      ]
    },
    {
      "id": "coffee-chocolate",
      "name": "TEA, COFFEE & CHOCOLATE",
      "groups": [
        {
          "name": "HOT TEA",
          "layout": "full"
        },
        {
          "name": "ICED TEA",
          "layout": "full"
        },
        {
          "name": "HOT COFFEE",
          "layout": "full"
        },
        {
          "name": "ICED COFFEE",
          "layout": "full"
        },
        {
          "name": "HOT CHOCOLATE",
          "layout": "full"
        },
        {
          "name": "COLD COFFEE",
          "layout": "full"
        }
      ]
    },
    {
      "id": "desserts",
      "name": "DESSERTS",
      "groups": [
        {
          "name": "SUNDAES",
          "layout": "full"
        },
        {
          "name": "WAFFLES",
          "layout": "full"
        },
        {
          "name": "PANCAKES",
          "layout": "full"
        }
      ]
    }
  ];

  const rawItems = {
    /* SOUPS — CLEAR & ASIAN */
    "tom-yum-soup": { id: "tom-yum-soup", name: "Tom Yum Soup", section: "soups-salads", group: "SOUPS — CLEAR & ASIAN", diet: "veg", variants: [
        { id: "veg", label: "Veg", price: 249, diet: "veg" },
        { id: "nonveg", label: "Non Veg", price: 279, diet: "nonveg" }
      ], image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=160&h=160&q=55" },
    "hot-sour-soup": { id: "hot-sour-soup", name: "Hot & Sour Soup", section: "soups-salads", group: "SOUPS — CLEAR & ASIAN", diet: "veg", variants: [
        { id: "veg", label: "Veg", price: 249, diet: "veg" },
        { id: "nonveg", label: "Non Veg", price: 279, diet: "nonveg" }
      ], image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=160&h=160&q=55" },
    "manchow-soup": { id: "manchow-soup", name: "Manchow Soup", section: "soups-salads", group: "SOUPS — CLEAR & ASIAN", diet: "veg", variants: [
        { id: "veg", label: "Veg", price: 249, diet: "veg" },
        { id: "nonveg", label: "Non Veg", price: 279, diet: "nonveg" }
      ], image: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?auto=format&fit=crop&w=160&h=160&q=55" },
    "sweet-corn-soup": { id: "sweet-corn-soup", name: "Sweet Corn Soup", section: "soups-salads", group: "SOUPS — CLEAR & ASIAN", diet: "veg", variants: [
        { id: "veg", label: "Veg", price: 249, diet: "veg" },
        { id: "nonveg", label: "Non Veg", price: 279, diet: "nonveg" }
      ], image: "https://images.unsplash.com/photo-1604152135912-04a022e23696?auto=format&fit=crop&w=160&h=160&q=55" },
    "lemon-coriander-soup": { id: "lemon-coriander-soup", name: "Lemon Coriander Soup", section: "soups-salads", group: "SOUPS — CLEAR & ASIAN", diet: "veg", variants: [
        { id: "veg", label: "Veg", price: 249, diet: "veg" },
        { id: "nonveg", label: "Non Veg", price: 279, diet: "nonveg" }
      ], image: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&w=160&h=160&q=55" },
    /* SOUPS — CREAM & CONTINENTAL */
    "cream-of-mushroom-soup": { id: "cream-of-mushroom-soup", name: "Cream of Mushroom Soup", section: "soups-salads", group: "SOUPS — CREAM & CONTINENTAL", diet: "veg", variants: [
        { id: "veg", label: "Veg", price: 279, diet: "veg" },
        { id: "nonveg", label: "Non Veg", price: 299, diet: "nonveg" }
      ], image: "https://images.unsplash.com/photo-1588566565463-180a5b2090d2?auto=format&fit=crop&w=160&h=160&q=55" },
    "cream-of-broccoli": { id: "cream-of-broccoli", name: "Cream of Broccoli", section: "soups-salads", group: "SOUPS — CREAM & CONTINENTAL", diet: "veg", variants: [
        { id: "veg", label: "Veg", price: 279, diet: "veg" },
        { id: "nonveg", label: "Non Veg", price: 299, diet: "nonveg" }
      ], image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=160&h=160&q=55" },
    "spinach-garlic-soup": { id: "spinach-garlic-soup", name: "Spinach Garlic Soup", section: "soups-salads", group: "SOUPS — CREAM & CONTINENTAL", diet: "veg", variants: [
        { id: "veg", label: "Veg", price: 279, diet: "veg" },
        { id: "nonveg", label: "Non Veg", price: 299, diet: "nonveg" }
      ], image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=160&h=160&q=55" },
    "alfredo-soup-with-chicken-chunks": { id: "alfredo-soup-with-chicken-chunks", name: "Alfredo Soup with Chicken Chunks", section: "soups-salads", group: "SOUPS — CREAM & CONTINENTAL", diet: "nonveg", price: 299, image: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&w=160&h=160&q=55" },
    "cream-of-chicken": { id: "cream-of-chicken", name: "Cream of Chicken", section: "soups-salads", group: "SOUPS — CREAM & CONTINENTAL", diet: "nonveg", price: 299, image: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?auto=format&fit=crop&w=160&h=160&q=55" },
    "mutton-sorba": { id: "mutton-sorba", name: "Mutton Sorba", section: "soups-salads", group: "SOUPS — CREAM & CONTINENTAL", diet: "nonveg", price: 349, image: "https://images.unsplash.com/photo-1604152135912-04a022e23696?auto=format&fit=crop&w=160&h=160&q=55" },
    /* SALADS */
    "caesar-salad": { id: "caesar-salad", name: "Caesar Salad", section: "soups-salads", group: "SALADS", diet: "veg", variants: [
        { id: "veg", label: "Veg", price: 299, diet: "veg" },
        { id: "nonveg", label: "Non Veg", price: 349, diet: "nonveg" }
      ], image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=160&h=160&q=55" },
    "watermelon-feta-cheese-salad": { id: "watermelon-feta-cheese-salad", name: "Watermelon & Feta Cheese Salad", section: "soups-salads", group: "SALADS", diet: "veg", price: 299, image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=160&h=160&q=55" },
    "boiled-egg-salad": { id: "boiled-egg-salad", name: "Boiled Egg Salad", section: "soups-salads", group: "SALADS", diet: "egg", price: 329, image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=160&h=160&q=55" },
    "chicken-pineapple-salad": { id: "chicken-pineapple-salad", name: "Chicken Pineapple Salad", section: "soups-salads", group: "SALADS", diet: "nonveg", price: 329, image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=160&h=160&q=55" },
    "classic-chicken-salad-season-salt": { id: "classic-chicken-salad-season-salt", name: "Classic Chicken Salad with Season Salt", section: "soups-salads", group: "SALADS", diet: "nonveg", price: 329, image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=160&h=160&q=55" },
    /* DIMSUM MOMO'S VEG/NON-VEG */
    "veg-momos": { id: "veg-momos", name: "Veg Momos (6 pieces)", section: "soups-salads", group: "DIMSUM MOMO'S VEG/NON-VEG", diet: "veg", variants: [
        { id: "steamed", label: "Steamed", price: 249, diet: "veg" },
        { id: "fried", label: "Fried", price: 289, diet: "veg" },
        { id: "manch-tossed", label: "Manch. Tossed", price: 329, diet: "veg" }
      ], image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=160&h=160&q=55" },
    "malaysian-toss-momos": { id: "malaysian-toss-momos", name: "Malaysian Toss Momos", section: "soups-salads", group: "DIMSUM MOMO'S VEG/NON-VEG", diet: "veg", variants: [
        { id: "steamed", label: "Steamed", price: 249, diet: "veg" },
        { id: "fried", label: "Fried", price: 289, diet: "veg" },
        { id: "manch-tossed", label: "Manch. Tossed", price: 329, diet: "veg" }
      ], image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=160&h=160&q=55" },
    "chicken-momos": { id: "chicken-momos", name: "Chicken Momos (6 pieces)", section: "soups-salads", group: "DIMSUM MOMO'S VEG/NON-VEG", diet: "nonveg", variants: [
        { id: "steamed", label: "Steamed", price: 279, diet: "nonveg" },
        { id: "fried", label: "Fried", price: 299, diet: "nonveg" },
        { id: "manch-tossed", label: "Manch. Tossed", price: 329, diet: "nonveg" }
      ], image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=160&h=160&q=55" },
    /* CHOPSUEY */
    "american-chopsuey": { id: "american-chopsuey", name: "American Chopsuey", section: "small-plates", group: "CHOPSUEY", diet: "veg", variants: [
        { id: "veg", label: "Veg", price: 299, diet: "veg" },
        { id: "nonveg", label: "Non Veg", price: 349, diet: "nonveg" },
        { id: "mix", label: "Mix", price: 379, diet: "nonveg" }
      ], image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=160&h=160&q=55" },
    "chinese-chopsuey": { id: "chinese-chopsuey", name: "Chinese Chopsuey", section: "small-plates", group: "CHOPSUEY", diet: "veg", variants: [
        { id: "veg", label: "Veg", price: 299, diet: "veg" },
        { id: "nonveg", label: "Non Veg", price: 349, diet: "nonveg" },
        { id: "mix", label: "Mix", price: 379, diet: "nonveg" }
      ], image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=160&h=160&q=55" },
    "schezwan-chopsuey": { id: "schezwan-chopsuey", name: "Schezwan Chopsuey", section: "small-plates", group: "CHOPSUEY", diet: "veg", variants: [
        { id: "veg", label: "Veg", price: 299, diet: "veg" },
        { id: "nonveg", label: "Non Veg", price: 349, diet: "nonveg" },
        { id: "mix", label: "Mix", price: 379, diet: "nonveg" }
      ], image: "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=160&h=160&q=55" },
    /* BEST OF QUIKS (VEG) */
    "french-fries": { id: "french-fries", name: "French Fries", section: "small-plates", group: "BEST OF QUIKS (VEG)", diet: "veg", variants: [
        { id: "salted", label: "Salted", price: 219, diet: "veg" },
        { id: "peri-peri", label: "Peri Peri", price: 229, diet: "veg" },
        { id: "masala", label: "Masala", price: 239, diet: "veg" }
      ], image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=160&h=160&q=55" },
    "potato-cheese-shots": { id: "potato-cheese-shots", name: "Potato Cheese Shots", section: "small-plates", group: "BEST OF QUIKS (VEG)", diet: "veg", price: 239, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=160&h=160&q=55" },
    "potato-wedges": { id: "potato-wedges", name: "Potato Wedges", section: "small-plates", group: "BEST OF QUIKS (VEG)", diet: "veg", price: 219, image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=160&h=160&q=55" },
    "paneer-popcorn": { id: "paneer-popcorn", name: "Paneer Popcorn", section: "small-plates", group: "BEST OF QUIKS (VEG)", diet: "veg", price: 299, image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=160&h=160&q=55" },
    "paneer-sticks": { id: "paneer-sticks", name: "Paneer Sticks", section: "small-plates", group: "BEST OF QUIKS (VEG)", diet: "veg", price: 309, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=160&h=160&q=55" },
    "onion-rings": { id: "onion-rings", name: "Onion Rings", section: "small-plates", group: "BEST OF QUIKS (VEG)", diet: "veg", price: 239, image: "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=160&h=160&q=55" },
    "mexican-cheesy-fries": { id: "mexican-cheesy-fries", name: "Mexican Cheesy Fries", section: "small-plates", group: "BEST OF QUIKS (VEG)", diet: "veg", price: 309, image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=160&h=160&q=55" },
    "loaded-chip-bowl": { id: "loaded-chip-bowl", name: "Loaded Chip Bowl", section: "small-plates", group: "BEST OF QUIKS (VEG)", diet: "veg", price: 269, image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=160&h=160&q=55" },
    "mash-potato": { id: "mash-potato", name: "Mash Potato", section: "small-plates", group: "BEST OF QUIKS (VEG)", diet: "veg", price: 229, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=160&h=160&q=55" },
    "garlic-bread": { id: "garlic-bread", name: "Garlic Bread", section: "small-plates", group: "BEST OF QUIKS (VEG)", diet: "veg", price: 229, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/%22Garlic_Bread%22_%2813348195234%29.jpg/500px-%22Garlic_Bread%22_%2813348195234%29.jpg" },
    "cheese-garlic-bread": { id: "cheese-garlic-bread", name: "Cheese Garlic Bread", section: "small-plates", group: "BEST OF QUIKS (VEG)", diet: "veg", price: 249, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/20240503_Cheese_Garlic_Bread_Restaurant_MeGusto_anagoria.jpg/500px-20240503_Cheese_Garlic_Bread_Restaurant_MeGusto_anagoria.jpg" },
    /* BEST OF QUIKS (NON-VEG) */
    "chicken-nuggets": { id: "chicken-nuggets", name: "Chicken Nuggets", section: "small-plates", group: "BEST OF QUIKS (NON-VEG)", diet: "nonveg", price: 349, image: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=160&h=160&q=55" },
    "chicken-popcorn": { id: "chicken-popcorn", name: "Chicken Popcorn", section: "small-plates", group: "BEST OF QUIKS (NON-VEG)", diet: "nonveg", price: 349, image: "https://images.unsplash.com/photo-1608039755401-742074f0548d?auto=format&fit=crop&w=160&h=160&q=55" },
    "crispy-chicken-strips": { id: "crispy-chicken-strips", name: "Crispy Chicken Strips", section: "small-plates", group: "BEST OF QUIKS (NON-VEG)", diet: "nonveg", price: 349, image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=160&h=160&q=55" },
    "crispy-fish-strips": { id: "crispy-fish-strips", name: "Crispy Fish Strips", section: "small-plates", group: "BEST OF QUIKS (NON-VEG)", diet: "nonveg", price: 399, image: "https://images.unsplash.com/photo-1579208030886-b937da0925dc?auto=format&fit=crop&w=160&h=160&q=55" },
    "tempura-prawns": { id: "tempura-prawns", name: "Tempura Prawns", section: "small-plates", group: "BEST OF QUIKS (NON-VEG)", diet: "nonveg", price: 399, image: "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?auto=format&fit=crop&w=160&h=160&q=55" },
    "chicken-wings-drums": { id: "chicken-wings-drums", name: "Chicken Wings / Drums", section: "small-plates", group: "BEST OF QUIKS (NON-VEG)", diet: "nonveg", price: 379, image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=160&h=160&q=55" },
    "mexican-cheesy-chicken-fries": { id: "mexican-cheesy-chicken-fries", name: "Mexican Cheesy Chicken Fries", section: "small-plates", group: "BEST OF QUIKS (NON-VEG)", diet: "nonveg", note: "Peri Peri · BBQ · Tandoori spiced", price: 399, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=160&h=160&q=55" },
    "scrambled-eggs": { id: "scrambled-eggs", name: "Scrambled Eggs", section: "small-plates", group: "BEST OF QUIKS (NON-VEG)", diet: "egg", price: 249, image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=160&h=160&q=55" },
    "fried-eggs": { id: "fried-eggs", name: "Fried Eggs", section: "small-plates", group: "BEST OF QUIKS (NON-VEG)", diet: "egg", price: 249, image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=160&h=160&q=55" },
    /* VEG STARTER'S */
    "veg-manchurian-chilly-65": { id: "veg-manchurian-chilly-65", name: "Veg Manchurian / Chilly / 65", section: "small-plates", group: "VEG STARTER'S", diet: "veg", price: 289, image: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=160&h=160&q=55" },
    "gobi-manchurian-chilly-65": { id: "gobi-manchurian-chilly-65", name: "Gobi Manchurian / Chilly / 65", section: "small-plates", group: "VEG STARTER'S", diet: "veg", price: 299, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=160&h=160&q=55" },
    "paneer-manchurian-chilly-65": { id: "paneer-manchurian-chilly-65", name: "Paneer Manchurian / Chilly / 65", section: "small-plates", group: "VEG STARTER'S", diet: "veg", price: 329, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=160&h=160&q=55" },
    "mushroom-manchurian-chilly-65": { id: "mushroom-manchurian-chilly-65", name: "Mushroom Manchurian / Chilly / 65", section: "small-plates", group: "VEG STARTER'S", diet: "veg", price: 299, image: "https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop" },
    "baby-corn-manchurian-chilly-65": { id: "baby-corn-manchurian-chilly-65", name: "Baby Corn Manchurian / Chilly / 65", section: "small-plates", group: "VEG STARTER'S", diet: "veg", price: 299, image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=160&h=160&q=55" },
    "paneer-majestic-schezwan": { id: "paneer-majestic-schezwan", name: "Paneer Majestic / Schezwan / Mustard / 3 Flavoured / Pepper / Dragon", section: "small-plates", group: "VEG STARTER'S", diet: "veg", price: 299, image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=160&h=160&q=55" },
    "crispy-corn": { id: "crispy-corn", name: "Crispy Corn", section: "small-plates", group: "VEG STARTER'S", diet: "veg", price: 289, image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=160&h=160&q=55" },
    "crispy-baby-corn": { id: "crispy-baby-corn", name: "Crispy Baby Corn", section: "small-plates", group: "VEG STARTER'S", diet: "veg", price: 289, image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=160&h=160&q=55" },
    /* NON VEG STARTER'S */
    "egg-manchurian-chilly-65": { id: "egg-manchurian-chilly-65", name: "Egg Manchurian / Chilly / 65", section: "small-plates", group: "NON VEG STARTER'S", diet: "egg", price: 299, image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=160&h=160&q=55" },
    "tai-pai-chicken": { id: "tai-pai-chicken", name: "Tai Pai Chicken", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 349, image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=160&h=160&q=55" },
    "kung-pao-chicken": { id: "kung-pao-chicken", name: "Kung Pao Chicken", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 349, image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=160&h=160&q=55" },
    "crispy-chicken-hot-garlic-sauce": { id: "crispy-chicken-hot-garlic-sauce", name: "Crispy Chicken with Hot Garlic Sauce", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 379, image: "https://images.unsplash.com/photo-1608039755401-742074f0548d?auto=format&fit=crop&w=160&h=160&q=55" },
    "butter-garlic-chicken": { id: "butter-garlic-chicken", name: "Butter Garlic Chicken", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 379, image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=160&h=160&q=55" },
    "hot-basil-chicken": { id: "hot-basil-chicken", name: "Hot Basil Chicken", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 349, image: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=160&h=160&q=55" },
    "chicken-manchurian-chilly-65": { id: "chicken-manchurian-chilly-65", name: "Chicken Manchurian / Chilly / 65", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 329, image: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=160&h=160&q=55" },
    "chicken-drumsticks-6-pieces": { id: "chicken-drumsticks-6-pieces", name: "Chicken Drumsticks (6 pieces)", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 349, image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=160&h=160&q=55" },
    "chicken-lollipops-6-pieces": { id: "chicken-lollipops-6-pieces", name: "Chicken Lollipops (6 pieces)", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 349, image: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=160&h=160&q=55" },
    "chicken-majestic-schezwan": { id: "chicken-majestic-schezwan", name: "Chicken Majestic / Schezwan / Mustard / 3 Flavoured / Pepper / Dragon", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 349, image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=160&h=160&q=55" },
    "fish-chilly-ginger": { id: "fish-chilly-ginger", name: "Fish Chilly / Ginger / Apollo / Basil / 3 Flavoured / Crispy", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 399, image: "https://images.unsplash.com/photo-1579208030886-b937da0925dc?auto=format&fit=crop&w=160&h=160&q=55" },
    "pocket-fish": { id: "pocket-fish", name: "Pocket Fish", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 379, image: "https://images.unsplash.com/photo-1579208030886-b937da0925dc?auto=format&fit=crop&w=160&h=160&q=55" },
    "hot-basil-fish": { id: "hot-basil-fish", name: "Hot Basil Fish", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 379, image: "https://images.unsplash.com/photo-1579208030886-b937da0925dc?auto=format&fit=crop&w=160&h=160&q=55" },
    "crispy-fish-hot-garlic-sauce": { id: "crispy-fish-hot-garlic-sauce", name: "Crispy Fish with Hot Garlic Sauce", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 379, image: "https://images.unsplash.com/photo-1579208030886-b937da0925dc?auto=format&fit=crop&w=160&h=160&q=55" },
    "butter-garlic-prawns": { id: "butter-garlic-prawns", name: "Butter Garlic Prawns", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 379, image: "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?auto=format&fit=crop&w=160&h=160&q=55" },
    "oriental-prawns": { id: "oriental-prawns", name: "Oriental Prawns", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 379, image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=160&h=160&q=55" },
    "prawns-manchurian-chilly": { id: "prawns-manchurian-chilly", name: "Prawns Manchurian / Chilly / Ginger / Salt & Pepper / Dragon / 3 Flavoured / Crispy", section: "small-plates", group: "NON VEG STARTER'S", diet: "nonveg", price: 379, image: "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?auto=format&fit=crop&w=160&h=160&q=55" },
    /* NON VEG APPETIZER'S */
    "chicken-tender": { id: "chicken-tender", name: "Chicken Tender", section: "small-plates", group: "NON VEG APPETIZER'S", diet: "nonveg", price: 399, image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=160&h=160&q=55" },
    "fish-chips": { id: "fish-chips", name: "Fish & Chips", section: "small-plates", group: "NON VEG APPETIZER'S", diet: "nonveg", price: 399, image: "https://images.unsplash.com/photo-1579208030886-b937da0925dc?auto=format&fit=crop&w=160&h=160&q=55" },
    "5-herbs-sauteed-prawns": { id: "5-herbs-sauteed-prawns", name: "5 Herbs Sautéed Prawns", section: "small-plates", group: "NON VEG APPETIZER'S", diet: "nonveg", price: 399, image: "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?auto=format&fit=crop&w=160&h=160&q=55" },
    /* PLATTERS */
    "veg-platter": { id: "veg-platter", name: "Veg Platter", section: "small-plates", group: "PLATTERS", diet: "veg", price: 699, image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=160&h=160&q=55" },
    "nonveg-platter": { id: "nonveg-platter", name: "Non-veg Platter", section: "small-plates", group: "PLATTERS", diet: "nonveg", price: 799, image: "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop" },
    /* PIZZAS */
    "margherita-pizza": { id: "margherita-pizza", name: "Margherita Pizza", section: "pizzas", group: "PIZZAS", diet: "veg", price: 349, image: "https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?auto=format&fit=crop&w=160&h=160&q=55" },
    "onion-mushroom-pizza": { id: "onion-mushroom-pizza", name: "Onion Mushroom Pizza", section: "pizzas", group: "PIZZAS", diet: "veg", price: 379, image: "https://images.unsplash.com/photo-1600028068383-ea11a7a101f3?auto=format&fit=crop&w=160&h=160&q=55" },
    "grilled-veg-pizza": { id: "grilled-veg-pizza", name: "Grilled Veg Pizza", section: "pizzas", group: "PIZZAS", diet: "veg", price: 379, image: "https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop" },
    "corn-cheese-pizza": { id: "corn-cheese-pizza", name: "Corn Cheese Pizza", section: "pizzas", group: "PIZZAS", diet: "veg", price: 399, image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=160&h=160&q=55" },
    "paneer-tikka-pizza": { id: "paneer-tikka-pizza", name: "Paneer Tikka Pizza", section: "pizzas", group: "PIZZAS", diet: "veg", price: 399, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=160&h=160&q=55" },
    "bbq-chicken-pizza": { id: "bbq-chicken-pizza", name: "BBQ Chicken Pizza", section: "pizzas", group: "PIZZAS", diet: "nonveg", price: 399, image: "https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop" },
    "peri-peri-chicken-pizza": { id: "peri-peri-chicken-pizza", name: "Peri Peri Chicken Pizza", section: "pizzas", group: "PIZZAS", diet: "nonveg", price: 399, image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=160&h=160&q=55" },
    "tandoori-chicken-pizza": { id: "tandoori-chicken-pizza", name: "Tandoori Chicken Pizza", section: "pizzas", group: "PIZZAS", diet: "nonveg", price: 399, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=160&h=160&q=55" },
    "grilled-chicken-pizza": { id: "grilled-chicken-pizza", name: "Grilled Chicken Pizza", section: "pizzas", group: "PIZZAS", diet: "nonveg", price: 399, image: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=160&h=160&q=55" },
    "chicken-pepperoni-pizza": { id: "chicken-pepperoni-pizza", name: "Chicken Pepperoni Pizza", section: "pizzas", group: "PIZZAS", diet: "nonveg", price: 449, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=160&h=160&q=55" },
    "prawns-pizza": { id: "prawns-pizza", name: "Prawn’s Pizza", section: "pizzas", group: "PIZZAS", diet: "nonveg", price: 449, image: "https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop" },
    "amas-elite-special-mix-nonveg-pizza": { id: "amas-elite-special-mix-nonveg-pizza", name: "Amas Elite Special Mix of NonVeg Pizza", section: "pizzas", group: "PIZZAS", diet: "nonveg", note: "Chicken · Fish · Prawns", price: 599, image: "https://images.pexels.com/photos/708587/pexels-photo-708587.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop" },
    /* VEG SANDWICH'S */
    "veg-club-sandwich": { id: "veg-club-sandwich", name: "Veg Club Sandwich", section: "sandwiches", group: "VEG SANDWICH'S", diet: "veg", price: 279, image: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?auto=format&fit=crop&w=160&h=160&q=55" },
    "veg-grilled-sandwich": { id: "veg-grilled-sandwich", name: "Veg Grilled Sandwich", section: "sandwiches", group: "VEG SANDWICH'S", diet: "veg", price: 279, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=160&h=160&q=55" },
    "corn-cheese-sandwich": { id: "corn-cheese-sandwich", name: "Corn Cheese Sandwich", section: "sandwiches", group: "VEG SANDWICH'S", diet: "veg", price: 299, image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=160&h=160&q=55" },
    "spinach-corn-sandwich": { id: "spinach-corn-sandwich", name: "Spinach Corn Sandwich", section: "sandwiches", group: "VEG SANDWICH'S", diet: "veg", price: 299, image: "https://images.unsplash.com/photo-1481070555726-e2fe8357725c?auto=format&fit=crop&w=160&h=160&q=55" },
    "sauteed-paneer-tikka-sandwich": { id: "sauteed-paneer-tikka-sandwich", name: "Sautéed Paneer Tikka Sandwich", section: "sandwiches", group: "VEG SANDWICH'S", diet: "veg", price: 329, image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=160&h=160&q=55" },
    "egg-mayo-sandwich": { id: "egg-mayo-sandwich", name: "Egg & Mayo Sandwich", section: "sandwiches", group: "VEG SANDWICH'S", diet: "egg", price: 299, image: "https://images.unsplash.com/photo-1550507992-eb63ffee0847?auto=format&fit=crop&w=160&h=160&q=55" },
    /* NON VEG SANDWICH'S */
    "chicken-cheese-sandwich": { id: "chicken-cheese-sandwich", name: "Chicken Cheese Sandwich", section: "sandwiches", group: "NON VEG SANDWICH'S", diet: "nonveg", price: 349, image: "https://images.unsplash.com/photo-1550507992-eb63ffee0847?auto=format&fit=crop&w=160&h=160&q=55" },
    "chicken-club-sandwich": { id: "chicken-club-sandwich", name: "Chicken Club Sandwich", section: "sandwiches", group: "NON VEG SANDWICH'S", diet: "nonveg", price: 349, image: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?auto=format&fit=crop&w=160&h=160&q=55" },
    "continental-chicken-sandwich": { id: "continental-chicken-sandwich", name: "Continental Chicken Sandwich", section: "sandwiches", group: "NON VEG SANDWICH'S", diet: "nonveg", price: 379, image: "https://images.unsplash.com/photo-1550507992-eb63ffee0847?auto=format&fit=crop&w=160&h=160&q=55" },
    "grilled-chicken-sandwich": { id: "grilled-chicken-sandwich", name: "Grilled Chicken Sandwich", section: "sandwiches", group: "NON VEG SANDWICH'S", diet: "nonveg", price: 349, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=160&h=160&q=55" },
    "peri-peri-chicken-sandwich": { id: "peri-peri-chicken-sandwich", name: "Peri Peri Chicken Sandwich", section: "sandwiches", group: "NON VEG SANDWICH'S", diet: "nonveg", price: 349, image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=160&h=160&q=55" },
    "tandoori-chicken-sandwich": { id: "tandoori-chicken-sandwich", name: "Tandoori Chicken Sandwich", section: "sandwiches", group: "NON VEG SANDWICH'S", diet: "nonveg", price: 349, image: "https://images.unsplash.com/photo-1481070555726-e2fe8357725c?auto=format&fit=crop&w=160&h=160&q=55" },
    "bbq-chicken-sandwich": { id: "bbq-chicken-sandwich", name: "BBQ Chicken Sandwich", section: "sandwiches", group: "NON VEG SANDWICH'S", diet: "nonveg", price: 349, image: "https://images.unsplash.com/photo-1550507992-eb63ffee0847?auto=format&fit=crop&w=160&h=160&q=55" },
    /* THICKSHAKES */
    "butterscotch-thick-shake": { id: "butterscotch-thick-shake", name: "Butterscotch Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 279, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=160&h=160&q=55" },
    "pineapple-passion-thick-shake": { id: "pineapple-passion-thick-shake", name: "Pineapple Passion Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 279, image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=160&h=160&q=55" },
    "mango-blast-thick-shake": { id: "mango-blast-thick-shake", name: "Mango Blast Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 279, image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=160&h=160&q=55" },
    "banana-caramel-thick-shake": { id: "banana-caramel-thick-shake", name: "Banana Caramel Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 279, image: "https://images.unsplash.com/photo-1553787499-6f9133860278?auto=format&fit=crop&w=160&h=160&q=55" },
    "white-chocolate-thick-shake": { id: "white-chocolate-thick-shake", name: "White Chocolate Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 279, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=160&h=160&q=55" },
    "strawberry-banana-thick-shake": { id: "strawberry-banana-thick-shake", name: "Strawberry Banana Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 299, image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=160&h=160&q=55" },
    "choco-blackcurrant-shake": { id: "choco-blackcurrant-shake", name: "Choco Blackcurrant Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 299, image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=160&h=160&q=55" },
    "oreo-banana-shake": { id: "oreo-banana-shake", name: "Oreo Banana Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 299, image: "https://images.unsplash.com/photo-1553787499-6f9133860278?auto=format&fit=crop&w=160&h=160&q=55" },
    "belgian-chocolate-thick-shake": { id: "belgian-chocolate-thick-shake", name: "Belgian Chocolate Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 299, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=160&h=160&q=55" },
    "peanut-brownie-thick-shake": { id: "peanut-brownie-thick-shake", name: "Peanut Brownie Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 319, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=160&h=160&q=55" },
    "kit-kat-oreo-thick-shake": { id: "kit-kat-oreo-thick-shake", name: "Kit Kat Oreo Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 319, image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=160&h=160&q=55" },
    "oreo-hazelnut-thick-shake": { id: "oreo-hazelnut-thick-shake", name: "Oreo Hazelnut Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 319, image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=160&h=160&q=55" },
    "choco-brownie-thick-shake": { id: "choco-brownie-thick-shake", name: "Choco Brownie Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 329, image: "https://images.unsplash.com/photo-1607920591413-4ec007e70023?auto=format&fit=crop&w=160&h=160&q=55" },
    "creamy-kitkat-shake": { id: "creamy-kitkat-shake", name: "Creamy KitKat Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 329, image: "https://images.unsplash.com/photo-1553787499-6f9133860278?auto=format&fit=crop&w=160&h=160&q=55" },
    "nutella-brownie-thick-shake": { id: "nutella-brownie-thick-shake", name: "Nutella Brownie Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 349, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=160&h=160&q=55" },
    "strawberry-almond-shake": { id: "strawberry-almond-shake", name: "Strawberry Almond Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 349, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=160&h=160&q=55" },
    "strawberry-saffron-thick-shake": { id: "strawberry-saffron-thick-shake", name: "Strawberry Saffron Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 349, image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=160&h=160&q=55" },
    "dry-fruit-thick-shake": { id: "dry-fruit-thick-shake", name: "Dry Fruit Thick Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 379, image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=160&h=160&q=55" },
    "ferrero-rocher-freak-shake": { id: "ferrero-rocher-freak-shake", name: "Ferrero Rocher Freak Shake", section: "shakes-juices", group: "THICKSHAKES", diet: "veg", price: 379, image: "https://images.unsplash.com/photo-1607920591413-4ec007e70023?auto=format&fit=crop&w=160&h=160&q=55" },
    /* FRESH FRUIT JUICES */
    "black-grape": { id: "black-grape", name: "Black Grape", section: "shakes-juices", group: "FRESH FRUIT JUICES", diet: "veg", price: 149, image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=160&h=160&q=55" },
    "muskmelon": { id: "muskmelon", name: "Muskmelon", section: "shakes-juices", group: "FRESH FRUIT JUICES", diet: "veg", price: 149, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=160&h=160&q=55" },
    "pineapple": { id: "pineapple", name: "Pineapple", section: "shakes-juices", group: "FRESH FRUIT JUICES", diet: "veg", price: 149, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/15-09-26-RalfR-WLC-0067.jpg/500px-15-09-26-RalfR-WLC-0067.jpg" },
    "watermelon": { id: "watermelon", name: "Watermelon", section: "shakes-juices", group: "FRESH FRUIT JUICES", diet: "veg", price: 149, image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=160&h=160&q=55" },
    "beetroot": { id: "beetroot", name: "Beetroot", section: "shakes-juices", group: "FRESH FRUIT JUICES", diet: "veg", price: 129, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=160&h=160&q=55" },
    "avocado": { id: "avocado", name: "Avocado", section: "shakes-juices", group: "FRESH FRUIT JUICES", diet: "veg", price: 179, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/15-09-26-RalfR-WLC-0067.jpg/500px-15-09-26-RalfR-WLC-0067.jpg" },
    "abc": { id: "abc", name: "ABC", section: "shakes-juices", group: "FRESH FRUIT JUICES", diet: "veg", price: 179, image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=160&h=160&q=55" },
    /* HOT TEA */
    "regular-chai": { id: "regular-chai", name: "Regular Chai", section: "coffee-chocolate", group: "HOT TEA", diet: "veg", price: 109, image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=160&h=160&q=55" },
    "black-tea": { id: "black-tea", name: "Black Tea", section: "coffee-chocolate", group: "HOT TEA", diet: "veg", price: 109, image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=160&h=160&q=55" },
    "masala-chai": { id: "masala-chai", name: "Masala Chai", section: "coffee-chocolate", group: "HOT TEA", diet: "veg", price: 129, image: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?auto=format&fit=crop&w=160&h=160&q=55" },
    "ginger-honey-tea": { id: "ginger-honey-tea", name: "Ginger Honey Tea", section: "coffee-chocolate", group: "HOT TEA", diet: "veg", price: 129, image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=160&h=160&q=55" },
    "saffron-chai": { id: "saffron-chai", name: "Saffron Chai", section: "coffee-chocolate", group: "HOT TEA", diet: "veg", price: 129, image: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?auto=format&fit=crop&w=160&h=160&q=55" },
    "saffron-masala-chai": { id: "saffron-masala-chai", name: "Saffron Masala Chai", section: "coffee-chocolate", group: "HOT TEA", diet: "veg", price: 149, image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=160&h=160&q=55" },
    "lemon-tea": { id: "lemon-tea", name: "Lemon Tea", section: "coffee-chocolate", group: "HOT TEA", diet: "veg", price: 149, image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=160&h=160&q=55" },
    "green-tea": { id: "green-tea", name: "Green Tea", section: "coffee-chocolate", group: "HOT TEA", diet: "veg", price: 149, image: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?auto=format&fit=crop&w=160&h=160&q=55" },
    /* ICED TEA */
    "lemon-ice-tea": { id: "lemon-ice-tea", name: "Lemon Ice Tea", section: "coffee-chocolate", group: "ICED TEA", diet: "veg", price: 149, image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=160&h=160&q=55" },
    "tropical-ice-tea": { id: "tropical-ice-tea", name: "Tropical Ice Tea", section: "coffee-chocolate", group: "ICED TEA", diet: "veg", price: 179, image: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?auto=format&fit=crop&w=160&h=160&q=55" },
    "mango-slushie": { id: "mango-slushie", name: "Mango Slushie", section: "coffee-chocolate", group: "ICED TEA", diet: "veg", price: 179, image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=160&h=160&q=55" },
    "raspberry-peach": { id: "raspberry-peach", name: "Raspberry Peach", section: "coffee-chocolate", group: "ICED TEA", diet: "veg", price: 179, image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=160&h=160&q=55" },
    "green-apple-ice-tea": { id: "green-apple-ice-tea", name: "Green Apple Ice Tea", section: "coffee-chocolate", group: "ICED TEA", diet: "veg", price: 179, image: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?auto=format&fit=crop&w=160&h=160&q=55" },
    "cinnamon-ice-tea": { id: "cinnamon-ice-tea", name: "Cinnamon Ice Tea", section: "coffee-chocolate", group: "ICED TEA", diet: "veg", price: 179, image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=160&h=160&q=55" },
    "peach-ice-tea": { id: "peach-ice-tea", name: "Peach Ice Tea", section: "coffee-chocolate", group: "ICED TEA", diet: "veg", price: 199, image: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?auto=format&fit=crop&w=160&h=160&q=55" },
    "orange-vanilla": { id: "orange-vanilla", name: "Orange Vanilla", section: "coffee-chocolate", group: "ICED TEA", diet: "veg", price: 199, image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=160&h=160&q=55" },
    "strawberry-ice-tea": { id: "strawberry-ice-tea", name: "Strawberry Ice Tea", section: "coffee-chocolate", group: "ICED TEA", diet: "veg", price: 199, image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=160&h=160&q=55" },
    "blueberry-ice-tea": { id: "blueberry-ice-tea", name: "Blueberry Ice Tea", section: "coffee-chocolate", group: "ICED TEA", diet: "veg", price: 199, image: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?auto=format&fit=crop&w=160&h=160&q=55" },
    /* HOT COFFEE */
    "espresso": { id: "espresso", name: "Espresso", section: "coffee-chocolate", group: "HOT COFFEE", diet: "veg", price: 129, image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=160&h=160&q=55" },
    "south-indian-filter-coffee": { id: "south-indian-filter-coffee", name: "South Indian Filter Coffee", section: "coffee-chocolate", group: "HOT COFFEE", diet: "veg", price: 129, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=160&h=160&q=55" },
    "double-espresso": { id: "double-espresso", name: "Double Espresso", section: "coffee-chocolate", group: "HOT COFFEE", diet: "veg", price: 179, image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=160&h=160&q=55" },
    "affogato": { id: "affogato", name: "Affogato", section: "coffee-chocolate", group: "HOT COFFEE", diet: "veg", price: 179, image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=160&h=160&q=55" },
    "black-coffee": { id: "black-coffee", name: "Black Coffee", section: "coffee-chocolate", group: "HOT COFFEE", diet: "veg", price: 179, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=160&h=160&q=55" },
    "cappuccino": { id: "cappuccino", name: "Cappuccino", section: "coffee-chocolate", group: "HOT COFFEE", diet: "veg", price: 199, image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=160&h=160&q=55" },
    "cafe-latte": { id: "cafe-latte", name: "Café Latte", section: "coffee-chocolate", group: "HOT COFFEE", diet: "veg", price: 199, image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=160&h=160&q=55" },
    "cinnamon-latte": { id: "cinnamon-latte", name: "Cinnamon Latte", section: "coffee-chocolate", group: "HOT COFFEE", diet: "veg", price: 199, image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=160&h=160&q=55" },
    "cafe-mocha": { id: "cafe-mocha", name: "Café Mocha", section: "coffee-chocolate", group: "HOT COFFEE", diet: "veg", price: 199, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=160&h=160&q=55" },
    "cappuccino-large": { id: "cappuccino-large", name: "Cappuccino Large", section: "coffee-chocolate", group: "HOT COFFEE", diet: "veg", price: 279, image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=160&h=160&q=55" },
    "add-on-flavours": { id: "add-on-flavours", name: "Add-on Flavours", section: "coffee-chocolate", group: "HOT COFFEE", diet: "veg", note: "Hazelnut · Vanilla · Caramel · Irish", price: 49, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=160&h=160&q=55" },
    /* ICED COFFEE */
    "iced-americano": { id: "iced-americano", name: "Iced Americano", section: "coffee-chocolate", group: "ICED COFFEE", diet: "veg", price: 179, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=160&h=160&q=55" },
    "iced-hazelnut": { id: "iced-hazelnut", name: "Iced Hazelnut", section: "coffee-chocolate", group: "ICED COFFEE", diet: "veg", price: 229, image: "https://images.unsplash.com/photo-1517959105821-eaf2591984ca?auto=format&fit=crop&w=160&h=160&q=55" },
    "dark-chocolate": { id: "dark-chocolate", name: "Dark Chocolate", section: "coffee-chocolate", group: "ICED COFFEE", diet: "veg", price: 229, image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=160&h=160&q=55" },
    "iced-caramel": { id: "iced-caramel", name: "Iced Caramel", section: "coffee-chocolate", group: "ICED COFFEE", diet: "veg", price: 229, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=160&h=160&q=55" },
    "french-vanilla": { id: "french-vanilla", name: "French Vanilla", section: "coffee-chocolate", group: "ICED COFFEE", diet: "veg", price: 229, image: "https://images.unsplash.com/photo-1517959105821-eaf2591984ca?auto=format&fit=crop&w=160&h=160&q=55" },
    "iced-latte": { id: "iced-latte", name: "Iced Latte", section: "coffee-chocolate", group: "ICED COFFEE", diet: "veg", price: 229, image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=160&h=160&q=55" },
    "iced-mocha": { id: "iced-mocha", name: "Iced Mocha", section: "coffee-chocolate", group: "ICED COFFEE", diet: "veg", price: 229, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=160&h=160&q=55" },
    /* HOT CHOCOLATE */
    "dark-hot-chocolate": { id: "dark-hot-chocolate", name: "Dark Hot Chocolate", section: "coffee-chocolate", group: "HOT CHOCOLATE", diet: "veg", price: 229, image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=160&h=160&q=55" },
    "classic-hot-chocolate": { id: "classic-hot-chocolate", name: "Classic Hot Chocolate", section: "coffee-chocolate", group: "HOT CHOCOLATE", diet: "veg", price: 229, image: "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?auto=format&fit=crop&w=160&h=160&q=55" },
    "caramel-hot-chocolate": { id: "caramel-hot-chocolate", name: "Caramel Hot Chocolate", section: "coffee-chocolate", group: "HOT CHOCOLATE", diet: "veg", price: 249, image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=160&h=160&q=55" },
    "oreo-cookies-hot-chocolate": { id: "oreo-cookies-hot-chocolate", name: "Oreo Cookies Hot Chocolate", section: "coffee-chocolate", group: "HOT CHOCOLATE", diet: "veg", price: 249, image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=160&h=160&q=55" },
    "brownie-hot-chocolate": { id: "brownie-hot-chocolate", name: "Brownie Hot Chocolate", section: "coffee-chocolate", group: "HOT CHOCOLATE", diet: "veg", price: 279, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=160&h=160&q=55" },
    "nutella-hot-chocolate": { id: "nutella-hot-chocolate", name: "Nutella Hot Chocolate", section: "coffee-chocolate", group: "HOT CHOCOLATE", diet: "veg", price: 299, image: "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?auto=format&fit=crop&w=160&h=160&q=55" },
    "belgian-hot-chocolate": { id: "belgian-hot-chocolate", name: "Belgian Hot Chocolate", section: "coffee-chocolate", group: "HOT CHOCOLATE", diet: "veg", price: 299, image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=160&h=160&q=55" },
    "brazilian-hot-chocolate": { id: "brazilian-hot-chocolate", name: "Brazilian Hot Chocolate", section: "coffee-chocolate", group: "HOT CHOCOLATE", diet: "veg", price: 299, image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=160&h=160&q=55" },
    "colombian-hot-chocolate": { id: "colombian-hot-chocolate", name: "Colombian Hot Chocolate", section: "coffee-chocolate", group: "HOT CHOCOLATE", diet: "veg", price: 299, image: "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?auto=format&fit=crop&w=160&h=160&q=55" },
    "mexican-hot-chocolate": { id: "mexican-hot-chocolate", name: "Mexican Hot Chocolate", section: "coffee-chocolate", group: "HOT CHOCOLATE", diet: "veg", price: 299, image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=160&h=160&q=55" },
    /* COLD COFFEE */
    "rich-cold-coffee": { id: "rich-cold-coffee", name: "Rich Cold Coffee", section: "coffee-chocolate", group: "COLD COFFEE", diet: "veg", price: 279, image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=160&h=160&q=55" },
    "cafe-blast": { id: "cafe-blast", name: "Café Blast", section: "coffee-chocolate", group: "COLD COFFEE", diet: "veg", price: 279, image: "https://images.unsplash.com/photo-1517959105821-eaf2591984ca?auto=format&fit=crop&w=160&h=160&q=55" },
    "choco-mint-frappe": { id: "choco-mint-frappe", name: "Choco Mint Frappe", section: "coffee-chocolate", group: "COLD COFFEE", diet: "veg", price: 279, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=160&h=160&q=55" },
    "chocolate-cold-coffee": { id: "chocolate-cold-coffee", name: "Chocolate Cold Coffee", section: "coffee-chocolate", group: "COLD COFFEE", diet: "veg", price: 279, image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=160&h=160&q=55" },
    "oreo-frappe": { id: "oreo-frappe", name: "Oreo Frappe", section: "coffee-chocolate", group: "COLD COFFEE", diet: "veg", price: 319, image: "https://images.unsplash.com/photo-1517959105821-eaf2591984ca?auto=format&fit=crop&w=160&h=160&q=55" },
    "mocha-brownie": { id: "mocha-brownie", name: "Mocha Brownie", section: "coffee-chocolate", group: "COLD COFFEE", diet: "veg", price: 319, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=160&h=160&q=55" },
    "nutella-cold-coffee": { id: "nutella-cold-coffee", name: "Nutella Cold Coffee", section: "coffee-chocolate", group: "COLD COFFEE", diet: "veg", price: 319, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=160&h=160&q=55" },
    /* SUNDAES */
    "choco-brownie": { id: "choco-brownie", name: "Choco Brownie", section: "desserts", group: "SUNDAES", diet: "veg", price: 189, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=160&h=160&q=55" },
    "choco-brownie-with-ice-cream": { id: "choco-brownie-with-ice-cream", name: "Choco Brownie with Ice Cream", section: "desserts", group: "SUNDAES", diet: "veg", price: 229, image: "https://images.unsplash.com/photo-1607920591413-4ec007e70023?auto=format&fit=crop&w=160&h=160&q=55" },
    "dark-lava-meltdown-cake": { id: "dark-lava-meltdown-cake", name: "Dark Lava Meltdown Cake", section: "desserts", group: "SUNDAES", diet: "veg", price: 189, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=160&h=160&q=55" },
    "dark-lava-meltdown-cake-with-ice-cream": { id: "dark-lava-meltdown-cake-with-ice-cream", name: "Dark Lava Meltdown Cake with Ice Cream", section: "desserts", group: "SUNDAES", diet: "veg", price: 229, image: "https://images.unsplash.com/photo-1607920591413-4ec007e70023?auto=format&fit=crop&w=160&h=160&q=55" },
    "banana-sundae": { id: "banana-sundae", name: "Banana Sundae", section: "desserts", group: "SUNDAES", diet: "veg", price: 229, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=160&h=160&q=55" },
    "pineapple-sundae": { id: "pineapple-sundae", name: "Pineapple Sundae", section: "desserts", group: "SUNDAES", diet: "veg", price: 229, image: "https://images.unsplash.com/photo-1560008581-09826d1de69e?auto=format&fit=crop&w=160&h=160&q=55" },
    "strawberry-sundae": { id: "strawberry-sundae", name: "Strawberry Sundae", section: "desserts", group: "SUNDAES", diet: "veg", price: 229, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=160&h=160&q=55" },
    "triple-sundae-top-caramel": { id: "triple-sundae-top-caramel", name: "Triple Sundae Top Caramel", section: "desserts", group: "SUNDAES", diet: "veg", price: 279, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=160&h=160&q=55" },
    "brownie-sizzler": { id: "brownie-sizzler", name: "Brownie Sizzler", section: "desserts", group: "SUNDAES", diet: "veg", price: 299, image: "https://images.unsplash.com/photo-1607920591413-4ec007e70023?auto=format&fit=crop&w=160&h=160&q=55" },
    /* WAFFLES */
    "choco-waffle": { id: "choco-waffle", name: "Choco Waffle", section: "desserts", group: "WAFFLES", diet: "veg", price: 189, image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=160&h=160&q=55" },
    "honey-butter-waffle": { id: "honey-butter-waffle", name: "Honey Butter Waffle", section: "desserts", group: "WAFFLES", diet: "veg", price: 189, image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=160&h=160&q=55" },
    "blueberry-waffle": { id: "blueberry-waffle", name: "Blueberry Waffle", section: "desserts", group: "WAFFLES", diet: "veg", price: 189, image: "https://images.unsplash.com/photo-1598214886806-c87b84b7078b?auto=format&fit=crop&w=160&h=160&q=55" },
    "strawberry-banana-waffle": { id: "strawberry-banana-waffle", name: "Strawberry Banana Waffle", section: "desserts", group: "WAFFLES", diet: "veg", price: 229, image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=160&h=160&q=55" },
    "nutella-waffle": { id: "nutella-waffle", name: "Nutella Waffle", section: "desserts", group: "WAFFLES", diet: "veg", price: 229, image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=160&h=160&q=55" },
    "extra-ice-cream": { id: "extra-ice-cream", name: "Extra Ice Cream", section: "desserts", group: "WAFFLES", diet: "veg", price: 60, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=160&h=160&q=55" },
    /* PANCAKES */
    "classic-pancake": { id: "classic-pancake", name: "Classic Pancake", section: "desserts", group: "PANCAKES", diet: "veg", price: 199, image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=160&h=160&q=55" },
    "banana-pancake": { id: "banana-pancake", name: "Banana Pancake", section: "desserts", group: "PANCAKES", diet: "veg", price: 199, image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=160&h=160&q=55" },
    "strawberry-pancake": { id: "strawberry-pancake", name: "Strawberry Pancake", section: "desserts", group: "PANCAKES", diet: "veg", price: 199, image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=160&h=160&q=55" },
    "blueberry-pancake": { id: "blueberry-pancake", name: "Blueberry Pancake", section: "desserts", group: "PANCAKES", diet: "veg", price: 229, image: "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&w=160&h=160&q=55" },
    "chocolate-pancake": { id: "chocolate-pancake", name: "Chocolate Pancake", section: "desserts", group: "PANCAKES", diet: "veg", price: 229, image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=160&h=160&q=55" },
    /* SOUTH INDIAN STARTERS – VEG */
    "nalla-karam-paneer": { id: "nalla-karam-paneer", name: "Nalla Karam Paneer", section: "south-indian", group: "SOUTH INDIAN STARTERS – VEG", diet: "veg", price: 299, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Paneer_Fry_03062015.jpg/500px-Paneer_Fry_03062015.jpg" },
    "paneer-ghee-roast": { id: "paneer-ghee-roast", name: "Paneer Ghee Roast", section: "south-indian", group: "SOUTH INDIAN STARTERS – VEG", diet: "veg", price: 299, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Paneer_Fry_03062015.jpg/500px-Paneer_Fry_03062015.jpg" },
    "karivepaku-mushroom": { id: "karivepaku-mushroom", name: "Karivepaku Mushroom", section: "south-indian", group: "SOUTH INDIAN STARTERS – VEG", diet: "veg", price: 349, image: "https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop" },
    "mushroom-vepudu": { id: "mushroom-vepudu", name: "Mushroom Vepudu", section: "south-indian", group: "SOUTH INDIAN STARTERS – VEG", diet: "veg", price: 349, image: "https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop" },
    "mushroom-ghee-roast": { id: "mushroom-ghee-roast", name: "Mushroom Ghee Roast", section: "south-indian", group: "SOUTH INDIAN STARTERS – VEG", diet: "veg", price: 349, image: "https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&fit=crop" },
    "pachi-mirchi-paneer": { id: "pachi-mirchi-paneer", name: "Pachi Mirchi Paneer", section: "south-indian", group: "SOUTH INDIAN STARTERS – VEG", diet: "veg", price: 349, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Paneer_Fry_03062015.jpg/500px-Paneer_Fry_03062015.jpg" },
    /* SOUTH INDIAN STARTERS – NON VEG */
    "telangana-kodi-vepudu": { id: "telangana-kodi-vepudu", name: "Telangana Kodi Vepudu", section: "south-indian", group: "SOUTH INDIAN STARTERS – NON VEG", diet: "nonveg", price: 349, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Chicken_65_%28Dish%29.jpg/330px-Chicken_65_%28Dish%29.jpg" },
    "vellipaya-kodi-vepudu": { id: "vellipaya-kodi-vepudu", name: "Vellipaya Kodi Vepudu", section: "south-indian", group: "SOUTH INDIAN STARTERS – NON VEG", diet: "nonveg", price: 349, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Chicken_65_%28Dish%29.jpg/330px-Chicken_65_%28Dish%29.jpg" },
    "kaju-chicken-pakodi": { id: "kaju-chicken-pakodi", name: "Kaju Chicken Pakodi", section: "south-indian", group: "SOUTH INDIAN STARTERS – NON VEG", diet: "nonveg", price: 349, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Chicken_Pakoda.jpg/500px-Chicken_Pakoda.jpg" },
    "telangana-chicken-fry": { id: "telangana-chicken-fry", name: "Telangana Chicken Fry", section: "south-indian", group: "SOUTH INDIAN STARTERS – NON VEG", diet: "nonveg", price: 399, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Chicken_65_%28Dish%29.jpg/330px-Chicken_65_%28Dish%29.jpg" },
    "chicken-ghee-roast": { id: "chicken-ghee-roast", name: "Chicken Ghee Roast", section: "south-indian", group: "SOUTH INDIAN STARTERS – NON VEG", diet: "nonveg", price: 399, image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=160&h=160&q=55" },
    "karivepaku-mirchi-kodi-vepudu": { id: "karivepaku-mirchi-kodi-vepudu", name: "Karivepaku Mirchi Kodi Vepudu", section: "south-indian", group: "SOUTH INDIAN STARTERS – NON VEG", diet: "nonveg", price: 399, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Chicken_65_%28Dish%29.jpg/330px-Chicken_65_%28Dish%29.jpg" },
    "a2-special-mutton-ghee-roast": { id: "a2-special-mutton-ghee-roast", name: "A² Special Mutton Ghee Roast", section: "south-indian", group: "SOUTH INDIAN STARTERS – NON VEG", diet: "nonveg", price: 399, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Mutton_Dry-Fry.jpg/500px-Mutton_Dry-Fry.jpg" },
    "telangana-mutton-fry": { id: "telangana-mutton-fry", name: "Telangana Mutton Fry", section: "south-indian", group: "SOUTH INDIAN STARTERS – NON VEG", diet: "nonveg", price: 399, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/2_Mutton_Fry.jpg/330px-2_Mutton_Fry.jpg" },
    "royyala-vepudu": { id: "royyala-vepudu", name: "Royyala Vepudu", section: "south-indian", group: "SOUTH INDIAN STARTERS – NON VEG", diet: "nonveg", price: 399, image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=160&h=160&q=55" },
    "fish-vepudu": { id: "fish-vepudu", name: "Fish Vepudu", section: "south-indian", group: "SOUTH INDIAN STARTERS – NON VEG", diet: "nonveg", price: 399, image: "https://images.unsplash.com/photo-1579208030886-b937da0925dc?auto=format&fit=crop&w=160&h=160&q=55" },
    "natu-kodi-fry": { id: "natu-kodi-fry", name: "Natu Kodi Fry", section: "south-indian", group: "SOUTH INDIAN STARTERS – NON VEG", diet: "nonveg", price: 399, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Chicken_65_%28Dish%29.jpg/330px-Chicken_65_%28Dish%29.jpg" },
    /* SOUTH INDIAN PULAO'S */
    "paneer-pulao": { id: "paneer-pulao", name: "Paneer Pulao", section: "south-indian", group: "SOUTH INDIAN PULAO'S", diet: "veg", price: 279, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Homemade_Indian_vegetarian_vegetable_pulao_garnished_with_coriander_on_a_steel_plate_in_Hyderabad%2C_India.jpg/500px-Homemade_Indian_vegetarian_vegetable_pulao_garnished_with_coriander_on_a_steel_plate_in_Hyderabad%2C_India.jpg" },
    "mushroom-pulao": { id: "mushroom-pulao", name: "Mushroom Pulao", section: "south-indian", group: "SOUTH INDIAN PULAO'S", diet: "veg", price: 279, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Homemade_Indian_vegetarian_vegetable_pulao_garnished_with_coriander_on_a_steel_plate_in_Hyderabad%2C_India.jpg/500px-Homemade_Indian_vegetarian_vegetable_pulao_garnished_with_coriander_on_a_steel_plate_in_Hyderabad%2C_India.jpg" },
    "kaju-paneer-pulao": { id: "kaju-paneer-pulao", name: "Kaju Paneer Pulao", section: "south-indian", group: "SOUTH INDIAN PULAO'S", diet: "veg", price: 329, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Homemade_Indian_vegetarian_vegetable_pulao_garnished_with_coriander_on_a_steel_plate_in_Hyderabad%2C_India.jpg/500px-Homemade_Indian_vegetarian_vegetable_pulao_garnished_with_coriander_on_a_steel_plate_in_Hyderabad%2C_India.jpg" },
    "a2-special-veg-pulao": { id: "a2-special-veg-pulao", name: "A² Special Veg Pulao", section: "south-indian", group: "SOUTH INDIAN PULAO'S", diet: "veg", price: 349, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Homemade_Indian_vegetarian_vegetable_pulao_garnished_with_coriander_on_a_steel_plate_in_Hyderabad%2C_India.jpg/500px-Homemade_Indian_vegetarian_vegetable_pulao_garnished_with_coriander_on_a_steel_plate_in_Hyderabad%2C_India.jpg" },
    "kodi-pulao": { id: "kodi-pulao", name: "Kodi Pulao", section: "south-indian", group: "SOUTH INDIAN PULAO'S", diet: "nonveg", price: 349, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Andhra_Chicken_Pulao.jpg/500px-Andhra_Chicken_Pulao.jpg" },
    "chicken-ghee-roast-pulao": { id: "chicken-ghee-roast-pulao", name: "Chicken Ghee Roast Pulao", section: "south-indian", group: "SOUTH INDIAN PULAO'S", diet: "nonveg", price: 379, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Andhra_Chicken_Pulao.jpg/500px-Andhra_Chicken_Pulao.jpg" },
    "kaju-chicken-pulao": { id: "kaju-chicken-pulao", name: "Kaju Chicken Pulao", section: "south-indian", group: "SOUTH INDIAN PULAO'S", diet: "nonveg", price: 499, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Andhra_Chicken_Pulao.jpg/500px-Andhra_Chicken_Pulao.jpg" },
    "a2-special-mutton-pulao": { id: "a2-special-mutton-pulao", name: "A² Special Mutton Pulao", section: "south-indian", group: "SOUTH INDIAN PULAO'S", diet: "nonveg", price: 549, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Ambur_Mutton_Briyani.jpg/500px-Ambur_Mutton_Briyani.jpg" },
    /* SOUTH INDIAN RICE */
    "sambar-rice": { id: "sambar-rice", name: "Sambar Rice", section: "south-indian", group: "SOUTH INDIAN RICE", diet: "veg", price: 249, image: "https://live.staticflickr.com/109/303071888_05b391e9bd_z.jpg" },
    "chicken-sambar-rice": { id: "chicken-sambar-rice", name: "Chicken Sambar Rice", section: "south-indian", group: "SOUTH INDIAN RICE", diet: "nonveg", price: 299, image: "https://live.staticflickr.com/109/303071888_05b391e9bd_z.jpg" },
    "mutton-sambar-rice": { id: "mutton-sambar-rice", name: "Mutton Sambar Rice", section: "south-indian", group: "SOUTH INDIAN RICE", diet: "nonveg", price: 379, image: "https://live.staticflickr.com/109/303071888_05b391e9bd_z.jpg" },
    "a2-special-mutton-keema-pulao-sambar-rice": { id: "a2-special-mutton-keema-pulao-sambar-rice", name: "A² Special Mutton Keema Pulao Sambar Rice", section: "south-indian", group: "SOUTH INDIAN RICE", diet: "nonveg", price: 399, image: "https://live.staticflickr.com/109/303071888_05b391e9bd_z.jpg" },
    /* SIZZLERS */
    "grilled-veg-sizzler": { id: "grilled-veg-sizzler", name: "Grilled Veg Sizzler", section: "small-plates", group: "SIZZLERS", diet: "veg", price: 399, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Sizzler_with_cheese_balls_and_spaghetti_pasta.jpg/500px-Sizzler_with_cheese_balls_and_spaghetti_pasta.jpg" },
    "cottage-cheese-sizzler": { id: "cottage-cheese-sizzler", name: "Cottage Cheese Sizzler", section: "small-plates", group: "SIZZLERS", diet: "veg", price: 399, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Sizzler_with_cheese_balls_and_spaghetti_pasta.jpg/500px-Sizzler_with_cheese_balls_and_spaghetti_pasta.jpg" },
    "peri-peri-chicken-sizzler": { id: "peri-peri-chicken-sizzler", name: "Peri Peri Chicken Sizzler", section: "small-plates", group: "SIZZLERS", diet: "nonveg", price: 429, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Grilled_Chicken_Tikka_served_on_a_sizzling_platter_with_vegetables.jpg/500px-Grilled_Chicken_Tikka_served_on_a_sizzling_platter_with_vegetables.jpg" },
    "seasoning-fish-prawns-sizzler": { id: "seasoning-fish-prawns-sizzler", name: "Seasoning Fish & Prawns Sizzler", section: "small-plates", group: "SIZZLERS", diet: "nonveg", price: 449, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Grilled_Chicken_Tikka_served_on_a_sizzling_platter_with_vegetables.jpg/500px-Grilled_Chicken_Tikka_served_on_a_sizzling_platter_with_vegetables.jpg" },
    /* BURRITOS */
    "crispy-veg-burrito-baked-beans": { id: "crispy-veg-burrito-baked-beans", name: "Crispy Veg Burrito with Baked Beans", section: "sandwiches", group: "BURRITOS", diet: "veg", price: 349, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Bean_and_cheese_burrito.jpg/500px-Bean_and_cheese_burrito.jpg" },
    "grilled-veg-burrito-baked-beans": { id: "grilled-veg-burrito-baked-beans", name: "Grilled Veg Burrito with Baked Beans", section: "sandwiches", group: "BURRITOS", diet: "veg", price: 349, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Bean_and_cheese_burrito.jpg/500px-Bean_and_cheese_burrito.jpg" },
    "paneer-tikka-burrito-baked-beans": { id: "paneer-tikka-burrito-baked-beans", name: "Paneer Tikka Burrito with Baked Beans", section: "sandwiches", group: "BURRITOS", diet: "veg", price: 379, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Bean_and_cheese_burrito.jpg/500px-Bean_and_cheese_burrito.jpg" },
    "grilled-chicken-burrito-baked-beans": { id: "grilled-chicken-burrito-baked-beans", name: "Grilled Chicken Burrito with Baked Beans", section: "sandwiches", group: "BURRITOS", diet: "nonveg", price: 399, image: "assets/photos/food-wrap.webp" },
    "crispy-chicken-burrito-baked-beans": { id: "crispy-chicken-burrito-baked-beans", name: "Crispy Chicken Burrito with Baked Beans", section: "sandwiches", group: "BURRITOS", diet: "nonveg", price: 399, image: "assets/photos/food-wrap.webp" },
    /* QUESADILLAS */
    "grilled-veggies-quesadilla": { id: "grilled-veggies-quesadilla", name: "Grilled Veggies Quesadilla", section: "sandwiches", group: "QUESADILLAS", diet: "veg", price: 299, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/01_Quesadillas_con_guacamole.jpg/500px-01_Quesadillas_con_guacamole.jpg" },
    "corn-cheese-quesadilla": { id: "corn-cheese-quesadilla", name: "Corn Cheese Quesadilla", section: "sandwiches", group: "QUESADILLAS", diet: "veg", price: 299, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/01_Quesadillas_con_guacamole.jpg/500px-01_Quesadillas_con_guacamole.jpg" },
    "mushroom-onion-quesadilla": { id: "mushroom-onion-quesadilla", name: "Mushroom Onion Quesadilla", section: "sandwiches", group: "QUESADILLAS", diet: "veg", price: 329, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/01_Quesadillas_con_guacamole.jpg/500px-01_Quesadillas_con_guacamole.jpg" },
    "paneer-tikka-quesadilla": { id: "paneer-tikka-quesadilla", name: "Paneer Tikka Quesadilla", section: "sandwiches", group: "QUESADILLAS", diet: "veg", price: 329, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/01_Quesadillas_con_guacamole.jpg/500px-01_Quesadillas_con_guacamole.jpg" },
    "grilled-chicken-quesadilla": { id: "grilled-chicken-quesadilla", name: "Grilled Chicken Quesadilla", section: "sandwiches", group: "QUESADILLAS", diet: "nonveg", price: 399, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/2019-02-25_19_29_02_Chicken_quesadilla_at_the_Applebee%27s_in_Fair_Lakes%2C_Fairfax_County%2C_Virginia.jpg/500px-2019-02-25_19_29_02_Chicken_quesadilla_at_the_Applebee%27s_in_Fair_Lakes%2C_Fairfax_County%2C_Virginia.jpg" },
    /* MOCKTAILS */
    "fresh-lime-soda": { id: "fresh-lime-soda", name: "Fresh Lime Soda", section: "shakes-juices", group: "MOCKTAILS", diet: "veg", price: 149, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Lemon_lime_soda.jpg/500px-Lemon_lime_soda.jpg" },
    "ginger-lime-lemonade": { id: "ginger-lime-lemonade", name: "Ginger Lime Lemonade", section: "shakes-juices", group: "MOCKTAILS", diet: "veg", price: 249, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Lemon_lime_soda.jpg/500px-Lemon_lime_soda.jpg" },
    "tropical-cooler": { id: "tropical-cooler", name: "Tropical Cooler", section: "shakes-juices", group: "MOCKTAILS", diet: "veg", price: 269, image: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?auto=format&fit=crop&w=160&h=160&q=55" },
    "pink-panther": { id: "pink-panther", name: "Pink Panther", section: "shakes-juices", group: "MOCKTAILS", diet: "veg", price: 269, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Assorted_Mocktails.jpg/500px-Assorted_Mocktails.jpg" },
    "sweet-and-sour": { id: "sweet-and-sour", name: "Sweet & Sour", section: "shakes-juices", group: "MOCKTAILS", diet: "veg", price: 269, image: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?auto=format&fit=crop&w=160&h=160&q=55" },
    "chilli-guava": { id: "chilli-guava", name: "Chilli Guava", section: "shakes-juices", group: "MOCKTAILS", diet: "veg", price: 269, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Guava_juice_%283110765359%29.jpg/500px-Guava_juice_%283110765359%29.jpg" },
    "berry-delight": { id: "berry-delight", name: "Berry Delight", section: "shakes-juices", group: "MOCKTAILS", diet: "veg", price: 269, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Assorted_Mocktails.jpg/500px-Assorted_Mocktails.jpg" },
    "kiwi-delight": { id: "kiwi-delight", name: "Kiwi Delight", section: "shakes-juices", group: "MOCKTAILS", diet: "veg", price: 269, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/15-09-26-RalfR-WLC-0067.jpg/500px-15-09-26-RalfR-WLC-0067.jpg" },
    "strawberry-basil": { id: "strawberry-basil", name: "Strawberry & Basil", section: "shakes-juices", group: "MOCKTAILS", diet: "veg", price: 269, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Assorted_Mocktails.jpg/500px-Assorted_Mocktails.jpg" },
    "kala-khatta-jaljeera": { id: "kala-khatta-jaljeera", name: "Kala Khatta Jaljeera", section: "shakes-juices", group: "MOCKTAILS", diet: "veg", price: 269, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Jal_Zeera.jpg/500px-Jal_Zeera.jpg" },
    "cool-n-cooler": { id: "cool-n-cooler", name: "Cool N Cooler", section: "shakes-juices", group: "MOCKTAILS", diet: "veg", price: 289, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Blueberry_Lime_Mocktail_-_Savory_Sea_Shell_Restaurant_-_Chennai_-_Tamil_Nadu_-_20191013.jpg/500px-Blueberry_Lime_Mocktail_-_Savory_Sea_Shell_Restaurant_-_Chennai_-_Tamil_Nadu_-_20191013.jpg" },
    "devil-drink": { id: "devil-drink", name: "Devil Drink", section: "shakes-juices", group: "MOCKTAILS", diet: "veg", price: 289, image: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?auto=format&fit=crop&w=160&h=160&q=55" },
    "point-blank-raspberry": { id: "point-blank-raspberry", name: "Point Blank Raspberry", section: "shakes-juices", group: "MOCKTAILS", diet: "veg", price: 289, image: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?auto=format&fit=crop&w=160&h=160&q=55" },
    /* MOJITOS */
    "wild-blueberry-mojito": { id: "wild-blueberry-mojito", name: "Wild Blueberry Mojito", section: "shakes-juices", group: "MOJITOS", diet: "veg", price: 229, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Blueberry_Lime_Mocktail_-_Savory_Sea_Shell_Restaurant_-_Chennai_-_Tamil_Nadu_-_20191013.jpg/500px-Blueberry_Lime_Mocktail_-_Savory_Sea_Shell_Restaurant_-_Chennai_-_Tamil_Nadu_-_20191013.jpg" },
    "virgin-mojito": { id: "virgin-mojito", name: "Virgin Mojito", section: "shakes-juices", group: "MOJITOS", diet: "veg", price: 229, image: "https://live.staticflickr.com/1201/634286271_eae85a3af9_z.jpg" },
    "blue-curacao-mojito": { id: "blue-curacao-mojito", name: "Blue Curacao Mojito", section: "shakes-juices", group: "MOJITOS", diet: "veg", price: 229, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Blueberry_Lime_Mocktail_-_Savory_Sea_Shell_Restaurant_-_Chennai_-_Tamil_Nadu_-_20191013.jpg/500px-Blueberry_Lime_Mocktail_-_Savory_Sea_Shell_Restaurant_-_Chennai_-_Tamil_Nadu_-_20191013.jpg" },
    "sunset-mojito": { id: "sunset-mojito", name: "Sunset Mojito", section: "shakes-juices", group: "MOJITOS", diet: "veg", price: 269, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Colourful_cocktails_%282879198548%29.jpg/500px-Colourful_cocktails_%282879198548%29.jpg" },
    "green-apple-mojito": { id: "green-apple-mojito", name: "Green Apple Mojito", section: "shakes-juices", group: "MOJITOS", diet: "veg", price: 269, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/15-09-26-RalfR-WLC-0067.jpg/500px-15-09-26-RalfR-WLC-0067.jpg" },
    "strawberry-mojito": { id: "strawberry-mojito", name: "Strawberry Mojito", section: "shakes-juices", group: "MOJITOS", diet: "veg", price: 269, image: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?auto=format&fit=crop&w=160&h=160&q=55" },
    "mango-mojito": { id: "mango-mojito", name: "Mango Mojito", section: "shakes-juices", group: "MOJITOS", diet: "veg", price: 269, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Mango_mojito.jpg/500px-Mango_mojito.jpg" },
    "lychee-mojito": { id: "lychee-mojito", name: "Lychee Mojito", section: "shakes-juices", group: "MOJITOS", diet: "veg", price: 269, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Cocktail_Mojito.jpg/500px-Cocktail_Mojito.jpg" },
    "kiwi-mojito": { id: "kiwi-mojito", name: "Kiwi Mojito", section: "shakes-juices", group: "MOJITOS", diet: "veg", price: 279, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/15-09-26-RalfR-WLC-0067.jpg/500px-15-09-26-RalfR-WLC-0067.jpg" },
    "mojito-jar": { id: "mojito-jar", name: "Mojito Jar", section: "shakes-juices", group: "MOJITOS", diet: "veg", price: 799, image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Blueberry_Mojito.jpg/500px-Blueberry_Mojito.jpg" },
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
