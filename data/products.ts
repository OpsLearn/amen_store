// ─────────────────────────────────────────────
// ADD / EDIT PRODUCTS HERE
//
// image: put your photo in /public/products/ and write the path, e.g. "/products/filename.jpeg"
//        OR use a full Unsplash URL
//
// category: "fresh-produce" | "spices" | "grains" | "snacks" | "meat-fish" | "drinks" | "cooking-oil" | "indomie-pasta" | "pantry" | "bakery"
// badge: optional label shown on the card, e.g. "New" or "Best Seller"
// inStock: set to false to show "Out of stock"
// ─────────────────────────────────────────────

export type Product = {
  id: string;
  name: string;
  description?: string;
  category: "fresh-produce" | "spices" | "grains" | "snacks" | "meat-fish" | "drinks" | "cooking-oil" | "indomie-pasta" | "pantry" | "bakery";
  image: string;
  badge?: string;
  inStock?: boolean;
  price?: number;
};

const products: Product[] = [

  // ── FRESH PRODUCE & VEGETABLES ─────────────
  {
    id: "fp1",
    name: "Ripe & Unripe Plantains",
    description: "Available ripe (sweet, golden — perfect for dodo) and unripe (firm, starchy — ideal for boiling, boli, or porridge).",
    category: "fresh-produce",
    image: "/plantain_202606281131.jpeg",
    inStock: true,
  },
  {
    id: "fp3",
    name: "Fresh Okra",
    description: "Tender, freshly harvested okra pods — essential for drawing soups including okra and ogbono.",
    category: "fresh-produce",
    image: "/products/santanu_manna-ladys-finger-3445963_1920.jpg",
    inStock: true,
  },
  {
    id: "fp4",
    name: "Fresh Ugwu Leaves",
    description: "Fresh fluted pumpkin leaves (ugwu) — the go-to vegetable for egusi soup and ofe onugbu.",
    category: "fresh-produce",
    image: "/ugwu_202606281132.jpeg",
    inStock: true,
  },
  {
    id: "fp5",
    name: "Yam (per kg)",
    description: "Premium white yam, versatile for pounding, frying, boiling, or roasting.",
    category: "fresh-produce",
    image: "/products/Yam_on_plain_background_202606091117.jpeg",
    inStock: true,
  },

  // ── SPICES & SEASONINGS ─────────────────────
  {
    id: "sp1",
    name: "Knorr Chicken Seasoning Cubes",
    description: "A kitchen essential — Knorr seasoning cubes bring authentic depth and savour to every dish.",
    category: "spices",
    image: "/products/Knorr_Chicken_Seasoning_Cubes_baÔÇª_202606091118.jpeg",
    inStock: true,
  },
  {
    id: "sp2",
    name: "Dunns River Seasoning",
    description: "The original all-purpose Caribbean seasoning blend, trusted by generations of home cooks.",
    category: "spices",
    image: "/products/Dunns_River_Seasoning_plain_backÔÇª_202606091118.jpeg",
    inStock: true,
  },
  {
    id: "sp3",
    name: "Tropical Sun Seasoning",
    description: "A premium blend of herbs and spices that captures the essence of African and Caribbean cooking.",
    category: "spices",
    image: "/products/Tropical_Sun_Seasoning_plain_bacÔÇª_202606091118.jpeg",
    inStock: true,
  },
  {
    id: "sp5",
    name: "Jumbo Jollof Seasoning",
    description: "Specially formulated to give your jollof rice that iconic, restaurant-quality taste every time.",
    category: "spices",
    image: "/products/Jumbo_Jollof_Seasoning_plain_bacÔÇª_202606091119.jpeg",
    inStock: true,
  },
  {
    id: "sp6",
    name: "Curry Powder",
    description: "A warm, aromatic blend perfect for rice dishes, stews, and curried goat.",
    category: "spices",
    image: "/products/Curry_powder_on_background_202606091119.jpeg",
    inStock: true,
  },
  {
    id: "sp7",
    name: "Jerk Seasoning",
    description: "Fiery Caribbean jerk seasoning — the ultimate rub for chicken, fish, and pork.",
    category: "spices",
    image: "/products/Jerk_Seasoning_on_background_202606091119.jpeg",
    inStock: true,
  },

  // ── RICE & GRAINS ───────────────────────────
  {
    id: "gr1",
    name: "Long Grain Rice",
    description: "Premium quality long grain rice, ideal for jollof, fried rice, and everyday cooking.",
    category: "grains",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80",
    inStock: true,
  },
  {
    id: "gr2",
    name: "Garri (1kg)",
    description: "Premium cassava granules — a versatile West African staple. Enjoy as eba or soaked cold.",
    category: "grains",
    image: "/garri_202606281132.jpeg",
    inStock: true,
  },
  {
    id: "gr3",
    name: "Pounded Yam Flour",
    description: "Experience the authentic taste of freshly pounded yam in minutes — smooth, consistent, and delicious.",
    category: "grains",
    image: "/poundedyam_202606281131.jpeg",
    inStock: true,
  },
  {
    id: "gr5",
    name: "Semovita",
    description: "Smooth semolina swallow — pairs beautifully with egusi, okra, and all your favourite soups.",
    category: "grains",
    image: "/semovita_202606281131.jpeg",
    inStock: true,
  },
  {
    id: "gr6",
    name: "Elubo (Yam & Plantain Flour)",
    description: "Traditional amala flour — earthy and filling, best served with ewedu or gbegiri soup.",
    category: "grains",
    image: "/elubo_202606281131.jpeg",
    inStock: true,
  },
  {
    id: "gr7",
    name: "Pap / Ogi / Akamu",
    description: "Smooth, fermented corn porridge — a gentle breakfast staple and beloved baby food.",
    category: "grains",
    image: "/pap_202606281131.jpeg",
    inStock: true,
  },
  {
    id: "gr8",
    name: "Black Eye Beans",
    description: "Tender white beans — the foundation of moi moi, akara, and porridge beans.",
    category: "grains",
    image: "/products/Black_Eye_Beans_plain_background_202606091137.jpeg",
    inStock: true,
  },

  // ── COOKING OIL ─────────────────────────────
  {
    id: "co1",
    name: "Palm Oil (Red Oil)",
    description: "Rich, authentic red palm oil — the cornerstone of West African cooking, essential for soups and stews.",
    category: "cooking-oil",
    image: "/products/Palm_Oil_on_plain_background_202606091137.jpeg",
    inStock: true,
  },
  {
    id: "co2",
    name: "Vegetable Oil",
    description: "Light, versatile vegetable oil — perfect for frying, sautéing, and everyday cooking.",
    category: "cooking-oil",
    image: "/products/Vegetable_oil_on_background_202606091137.jpeg",
    inStock: true,
  },

  // ── INDOMIE & PASTA ─────────────────────────
  {
    id: "ip1",
    name: "Indomie Noodles",
    description: "The nation's favourite instant noodle — available in chicken, onion chicken, and more flavours. Quick, satisfying, and full of flavour.",
    category: "indomie-pasta",
    image: "/products/Indomie_Noodles_Chicken_Flavour_202606091137.jpeg",
    inStock: true,
  },
  {
    id: "ip3",
    name: "Spaghetti",
    description: "Premium quality spaghetti — great for jollof spaghetti, bolognese, and everyday pasta dishes.",
    category: "indomie-pasta",
    image: "/spaghetti_202606281131.jpeg",
    inStock: true,
  },
  {
    id: "ip4",
    name: "Macaroni",
    description: "Classic macaroni pasta — perfect for macaroni salad, pasta bakes, and soups.",
    category: "indomie-pasta",
    image: "/products/Macaroni_on_plain_background_202606091137.jpeg",
    inStock: true,
  },

  // ── SNACKS, BEVERAGES & CEREAL ──────────────
  {
    id: "sn1",
    name: "Chin Chin",
    description: "Crunchy, golden-fried dough snacks lightly seasoned with a hint of nutmeg — a beloved West African classic.",
    category: "snacks",
    image: "/products/Chin_Chin_on_background_202606091137.jpeg",
    inStock: true,
  },
  {
    id: "sn4",
    name: "Cashew Nuts",
    description: "Premium roasted cashew nuts — rich, buttery, and naturally packed with protein and healthy fats.",
    category: "snacks",
    image: "/cashewnut_202606281131.jpeg",
    inStock: true,
  },
  {
    id: "sn7",
    name: "Peak Milk (Evaporated)",
    description: "Peak full cream evaporated milk — perfect for enriching porridge, custard, pap, and tea.",
    category: "snacks",
    image: "/products/Peak_Milk_packaging_plain_backgrÔÇª_202606091142.jpeg",
    inStock: true,
  },
  {
    id: "sn9",
    name: "Milo (Tin)",
    description: "Nestlé Milo chocolate malt drink — enjoyed hot or cold, a firm family favourite for all ages.",
    category: "snacks",
    image: "/products/Milo_in_packaging_background_202606091142.jpeg",
    inStock: true,
  },
  {
    id: "sn10",
    name: "Milo Cubes",
    description: "Bite-sized Milo chocolate cubes — a fun, energy-packed snack you can enjoy straight from the pack.",
    category: "snacks",
    image: "/products/Milo_Cubes_in_packaging_202606091142.jpeg",
    inStock: true,
  },
  {
    id: "sn12",
    name: "Sardine",
    description: "Premium sardine in tomato sauce — rich in omega-3 and ideal for stews and rice dishes.",
    category: "snacks",
    image: "/sardine.jpeg",
    inStock: true,
  },

  // ── MEAT, FISH & FROZEN ─────────────────────
  {
    id: "mf1",
    name: "Stockfish (Okporoko)",
    description: "Dried Atlantic cod — a cornerstone of Nigerian soups, lending a deep, distinctive flavour to egusi and banga.",
    category: "meat-fish",
    image: "/products/Stockfish_on_plain_background_202606091143.jpeg",
    inStock: true,
  },
  {
    id: "mf3",
    name: "Dried Crayfish",
    description: "Ground and whole dried crayfish — essential for adding authentic depth to soups and sauces.",
    category: "meat-fish",
    image: "/products/Dried_Crayfish_on_background_202606091143.jpeg",
    inStock: true,
  },
  {
    id: "mf4",
    name: "Ponmo (Cow Skin)",
    description: "Tender, cooked cow skin — a popular delicacy used in soups, pepper soup, and as a protein accompaniment.",
    category: "meat-fish",
    image: "/products/Ponmo_on_plain_background_202606091143.jpeg",
    inStock: true,
  },
  {
    id: "mf5",
    name: "Turkey Mid Wings",
    description: "Premium frozen turkey mid wings — perfect for grilling, frying, and special occasions.",
    category: "meat-fish",
    image: "/frozen-turkey.jpeg",

    inStock: true,
  },
  {
    id: "mf6",
    name: "Frozen Chicken",
    description: "Whole frozen chicken and cuts — versatile, great for grilling, stewing, frying, and jollof rice.",
    category: "meat-fish",
    image: "/chicken_202606282230.jpeg",

    inStock: true,
  },
  {
    id: "mf7",
    name: "Frozen Fish (Tilapia & Croaker)",
    description: "Fresh frozen tilapia and croaker fish — ideal for pepper soup, grilling, and frying.",
    category: "meat-fish",
    image: "/fish_202606282231.jpeg",

    inStock: true,
  },

  // ── DRINKS ──────────────────────────────────
  {
    id: "dr1",
    name: "Malta Guinness",
    description: "Rich, smooth non-alcoholic malt drink — energising and refreshing, a West African household favourite.",
    category: "drinks",
    image: "/Malta_202606282231.jpeg",
    inStock: true,
  },
  {
    id: "dr5",
    name: "Lacasera",
    description: "The beloved Nigerian apple-flavoured carbonated soft drink — refreshing and uniquely West African.",
    category: "drinks",
    image: "/lacacera.jpeg",
    inStock: true,
  },

  {
    id: "dr6",
    name: "Vita Milk",
    description: "Smooth, nutritious flavoured milk drink — a popular West African favourite enjoyed by all ages.",
    category: "drinks",
    image: "/vitamilk.jpeg",
    inStock: true,
  },
  {
    id: "dr7",
    name: "Chivita",
    description: "Premium fruit juice drink in a range of tropical flavours — refreshing and packed with vitamins.",
    category: "drinks",
    image: "/chivita.jpeg",
    inStock: true,
  },

  // ── PANTRY ──────────────────────────────────
  {
    id: "pa1",
    name: "Tomato Paste",
    description: "Rich, concentrated tomato paste — the base of countless stews, soups, and jollof rice.",
    category: "pantry",
    image: "/products/Tomato_Paste_on_background_202606091143.jpeg",
    inStock: true,
  },
  {
    id: "pa2",
    name: "Egusi (Melon Seeds)",
    description: "Ground and whole melon seeds — the key ingredient for the beloved egusi soup.",
    category: "pantry",
    image: "/egusi_202606282231.jpeg",
    inStock: true,
  },
  {
    id: "pa3",
    name: "Locust Beans (Iru / Ogiri)",
    description: "Fermented locust beans that add a deep, umami richness to soups and stews.",
    category: "pantry",
    image: "/products/Locust_Beans_on_background_202606091143.jpeg",
    inStock: true,
  },
  {
    id: "pa5",
    name: "Ogbono (African Mango Seeds)",
    description: "Dried ogbono seeds that draw into a thick, hearty soup — a Nigerian classic.",
    category: "pantry",
    image: "/ogbono_202606282231.jpeg",
    inStock: true,
  },


];

export default products;
