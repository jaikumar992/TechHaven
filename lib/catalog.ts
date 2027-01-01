export const categories = [
  "Smartphones",
  "Laptops",
  "Audio",
  "Gaming",
  "Smart TVs",
  "Cameras",
  "Accessories",
  "Smartwatches",
];
export const descriptions = [
  "Capture and connect",
  "Create wherever you are",
  "Find your sound",
  "Build your setup",
  "Home cinema",
  "Tell your story",
  "Power and precision",
  "Track your day",
];
export const featured = [17, 3, 9, 21, 34, 13, 5, 20];
export const nav: Record<string, string> = {
  "/": "Home",
  "/shop": "Shop",
  "/categories": "Categories",
  "/brands": "Brands",
  "/offers": "Offers",
  "/about": "Showroom",
  "/contact": "Contact",
};
export const shopConfig = {
  announcement: "TECHHAVEN   •   Electronics showroom   ·   2027 collection",
  promo: "UPGRADE YOUR WORLD.",
  address: process.env.NEXT_PUBLIC_ADDRESS || "",
  hours: process.env.NEXT_PUBLIC_HOURS || "",
  phone: process.env.NEXT_PUBLIC_PHONE || "",
  social: {
    Instagram: process.env.NEXT_PUBLIC_INSTAGRAM,
    Facebook: process.env.NEXT_PUBLIC_FACEBOOK,
    YouTube: process.env.NEXT_PUBLIC_YOUTUBE,
  },
};
// Sample merchandising data. Replace with supplier-approved information before transacting.
// category, brand, model, demo INR, type, suggested use
const rows: [number, string, string, number, string, string][] = [
  [0, "Apple", "iPhone 17 Pro Max", 149900, "Smartphone", "Mobile filmmaking"],
  [0, "Apple", "iPhone 17", 82900, "Smartphone", "Daily photography"],
  [
    0,
    "Samsung",
    "Galaxy S25 Ultra",
    124999,
    "Smartphone",
    "Mobile productivity",
  ],
  [0, "Samsung", "Galaxy S25", 74999, "Smartphone", "Everyday communication"],
  [0, "Google", "Pixel 10 Pro", 104999, "Smartphone", "Portrait photography"],
  [0, "OnePlus", "OnePlus 13", 64999, "Smartphone", "Mobile gaming"],
  [0, "Xiaomi", "Xiaomi 15 Ultra", 99999, "Smartphone", "Travel photography"],
  [
    0,
    "Nothing",
    "Nothing Phone (3)",
    74999,
    "Smartphone",
    "Everyday creativity",
  ],
  [1, "Apple", "MacBook Pro 14", 164900, "Notebook", "Professional editing"],
  [1, "Apple", "MacBook Air 15", 124900, "Notebook", "Study and travel"],
  [1, "Dell", "XPS 14", 154990, "Notebook", "Creative work"],
  [
    1,
    "HP",
    "Spectre x360",
    139999,
    "Convertible laptop",
    "Presentations and sketching",
  ],
  [1, "Lenovo", "ThinkPad X1 Carbon", 159999, "Business laptop", "Remote work"],
  [
    1,
    "ASUS",
    "ROG Zephyrus G16",
    189990,
    "Gaming laptop",
    "Gaming and streaming",
  ],
  [
    1,
    "Acer",
    "Predator Helios Neo",
    119999,
    "Gaming laptop",
    "Competitive gaming",
  ],
  [1, "ASUS", "Vivobook 16", 55990, "Notebook", "Campus and office"],
  [2, "Sony", "WH-1000XM6", 39990, "Over-ear headphones", "Focused listening"],
  [2, "Apple", "AirPods Pro 3", 24900, "Wireless earbuds", "Music on the move"],
  [
    2,
    "Samsung",
    "Galaxy Buds3 Pro",
    17999,
    "Wireless earbuds",
    "Calls and podcasts",
  ],
  [2, "JBL", "Charge 6", 16999, "Portable speaker", "Outdoor listening"],
  [
    2,
    "Bose",
    "QuietComfort Ultra",
    35900,
    "Over-ear headphones",
    "Long journeys",
  ],
  [2, "Nothing", "Nothing Ear", 9999, "Wireless earbuds", "Daily listening"],
  [3, "Sony", "PlayStation 5", 54990, "Home console", "Living room gaming"],
  [3, "Microsoft", "Xbox Series X", 55990, "Home console", "Multiplayer games"],
  [
    3,
    "Nintendo",
    "Nintendo Switch 2",
    49990,
    "Hybrid console",
    "Portable gaming",
  ],
  [
    3,
    "Logitech",
    "G Pro X Headset",
    12995,
    "Gaming headset",
    "Team voice chat",
  ],
  [3, "ASUS", "ROG Gaming Mouse", 6999, "Gaming mouse", "Competitive play"],
  [
    4,
    "Samsung",
    "OLED 4K Smart TV",
    139990,
    "OLED television",
    "Cinema nights",
  ],
  [4, "LG", "C5 OLED TV", 144990, "OLED television", "Films and gaming"],
  [4, "Sony", "Bravia 4K TV", 85990, "4K television", "Family viewing"],
  [4, "Xiaomi", "Xiaomi Smart TV", 34999, "Smart television", "Streaming"],
  [
    5,
    "Canon",
    "EOS R6 Mark III",
    219990,
    "Mirrorless camera",
    "Events and portraits",
  ],
  [
    5,
    "Sony",
    "Alpha A7 IV",
    189990,
    "Mirrorless camera",
    "Video and photography",
  ],
  [5, "Nikon", "Z6 III", 209990, "Mirrorless camera", "Action photography"],
  [6, "Apple", "MagSafe Charger", 4490, "Magnetic charger", "Desk charging"],
  [6, "Samsung", "45W Charger", 3299, "Wall charger", "Device charging"],
  [6, "Anker", "100W USB-C Charger", 6799, "USB-C charger", "Travel charging"],
  [6, "SanDisk", "Portable SSD", 8499, "External storage", "File backups"],
  [
    6,
    "Logitech",
    "MX Master 3S",
    9995,
    "Wireless mouse",
    "Desktop productivity",
  ],
  [6, "Apple", "Magic Keyboard", 10900, "Keyboard", "Writing and editing"],
  [7, "Apple", "Watch Series 10", 46900, "Smartwatch", "Daily activity"],
  [7, "Samsung", "Galaxy Watch7", 29999, "Smartwatch", "Fitness tracking"],
  [7, "Garmin", "Venu 3", 50990, "GPS watch", "Training"],
  [7, "Google", "Pixel Watch 3", 39900, "Smartwatch", "Health tracking"],
  [7, "OnePlus", "OnePlus Watch 3", 26999, "Smartwatch", "Everyday wear"],
  [0, "Apple", "iPhone 17 Pro", 134900, "Smartphone", "Mobile photography"],
  [0, "Samsung", "Galaxy S25 Plus", 99999, "Smartphone", "Travel"],
  [2, "Sony", "WH-1000XM5", 29990, "Headphones", "Travel"],
  [2, "Apple", "AirPods 4", 12900, "Earbuds", "Music"],
  [3, "Sony", "DualSense", 5990, "Wireless controller", "Console gaming"],
];
export const products = rows.map(([c, brand, model, price, type, use], i) => {
  const id = i + 1,
    name = model.startsWith(brand) ? model : brand + " " + model;
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-$/, "");
  return {
    id,
    slug,
    name,
    brand,
    model,
    type,
    use,
    category: categories[c],
    price,
    mrp:
      price +
      (i % 4 === 1
        ? 0
        : Math.round((price * (0.08 + (i % 5) * 0.03)) / 100) * 100),
    stock: [12, 28, 35].includes(id) ? 0 : 2 + ((i * 7) % 15),
    rating: (41 + ((i * 3) % 9)) / 10,
    popularity: 100 + ((i * 73) % 271),
    description:
      name +
      " is a " +
      type.toLowerCase() +
      " option for " +
      use.toLowerCase() +
      ". Ask the showroom about available configurations, compatibility and warranty before buying.",
    image:
      id <= 40
        ? "/devices/" + id + ".webp"
        : [
            "/model5.webp",
            "/model5.webp",
            "/model5.webp",
            "/model5.webp",
            "/model5.webp",
            "/model1.webp",
            "/devices/4.webp",
            "/model0.webp",
            "/model4.webp",
            "/model3.webp",
          ][id - 41],
  };
});
export type Product = (typeof products)[number];
export const brands = [...new Set(products.map((p) => p.brand))].sort();
export const matches = (p: Product, q: string) =>
  q
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .every((w) =>
      [p.name, p.brand, p.type, p.category, p.use]
        .join(" ")
        .toLowerCase()
        .includes(w),
    );
export const money = (n: number) => "₹" + n.toLocaleString("en-IN");
export const path = (p: Product) => "/products/" + p.slug;
export const filtered = (field: string, value: string) =>
  "/shop?" + new URLSearchParams({ [field]: value });
