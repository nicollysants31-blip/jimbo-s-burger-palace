export type MenuCategoryId =
  | "burgers"
  | "breakfast"
  | "chicken"
  | "sides"
  | "shakes";

export interface MenuModifierOption {
  id: string;
  label: string;
  priceCents: number;
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  priceCents: number;
  badge?: string;
  customizable: boolean;
  allowedModifiers: string[];
}

export interface BranchLocation {
  id: "willis-bronx" | "burnside-bronx" | "harlem-amsterdam";
  shortName: string;
  name: string;
  borough: string;
  address: string;
  cityStateZip: string;
  phoneDisplay: string;
  phoneHref: string;
  hoursWeekday: string;
  hoursWeekend: string;
  pickupMinutes: number;
  deliveryMinutes: number;
  highlight: string;
  mapsUrl: string;
}

export const MENU_CATEGORIES: Array<{
  id: MenuCategoryId;
  label: string;
  tagline: string;
}> = [
  { id: "burgers", label: "Signature Burgers", tagline: "Hand-smashed beef seared crisp on a seasoned flat-top" },
  { id: "breakfast", label: "Breakfast & Platters", tagline: "Served hot all morning — buttermilk pancakes, eggs & buttery grits" },
  { id: "chicken", label: "Chicken & Sandwiches", tagline: "Crispy buttermilk chicken & iconic NYC hot griddle sandwiches" },
  { id: "sides", label: "Sides & Fries", tagline: "Golden crinkle-cuts, loaded cheddar & crispy rings" },
  { id: "shakes", label: "Shakes & Drinks", tagline: "Hand-spun thick diner shakes & cold fountain pours" },
];

export const MODIFIER_CATALOG: Record<string, MenuModifierOption> = {
  "american-cheese": { id: "american-cheese", label: "Extra Melted American Cheese", priceCents: 125 },
  "cheddar-cheese": { id: "cheddar-cheese", label: "Aged Cheddar Slice", priceCents: 150 },
  "extra-patty": { id: "extra-patty", label: "Add Extra Smashed Beef Patty", priceCents: 350 },
  "beef-bacon": { id: "beef-bacon", label: "Crispy Beef Bacon", priceCents: 225 },
  "grilled-onions": { id: "grilled-onions", label: "Caramelized Griddle Onions", priceCents: 75 },
  "make-combo": { id: "make-combo", label: "Make It a Combo (Crinkle Fries + Drink)", priceCents: 450 },
  "extra-egg": { id: "extra-egg", label: "Add Extra Farm Egg", priceCents: 175 },
  "side-grits": { id: "side-grits", label: "Add Side of Buttery Grits", priceCents: 275 },
  "spicy-glaze": { id: "spicy-glaze", label: "Hot Honey Mustard Glaze", priceCents: 75 },
  "cheese-sauce": { id: "cheese-sauce", label: "Warm Cheddar Cheese Cup", priceCents: 150 },
  "whipped-cream": { id: "whipped-cream", label: "Extra Whipped Cream & Cherry", priceCents: 50 },
};

const BURGER_MODS = ["american-cheese", "extra-patty", "beef-bacon", "grilled-onions", "make-combo"];
const SANDWICH_MODS = ["american-cheese", "beef-bacon", "spicy-glaze", "make-combo"];
const BREAKFAST_MODS = ["american-cheese", "extra-egg", "side-grits"];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "famous-double-palace",
    category: "burgers",
    name: "The Famous Double Palace",
    description: "Two lacy-edge smashed beef patties, double American cheese, crinkle dill pickles, shredded lettuce, and house Jimbo's sauce on a toasted sesame potato bun.",
    priceCents: 1095,
    badge: "Most Popular",
    customizable: true,
    allowedModifiers: BURGER_MODS,
  },
  {
    id: "classic-jimbos-smash",
    category: "burgers",
    name: "Classic 1970 Smashed Cheeseburger",
    description: "Single griddled beef patty, melted American cheese, crisp onions, pickles, ketchup, and mustard — the original Amsterdam Ave legend.",
    priceCents: 795,
    badge: "Since 1970",
    customizable: true,
    allowedModifiers: BURGER_MODS,
  },
  {
    id: "harlem-bacon-deluxe",
    category: "burgers",
    name: "Harlem Smokehouse Bacon Burger",
    description: "Double smashed beef topped with crispy beef bacon, sharp cheddar, caramelized onions, and smoky diner BBQ mayo.",
    priceCents: 1245,
    customizable: true,
    allowedModifiers: BURGER_MODS,
  },
  {
    id: "willis-ave-chili-burger",
    category: "burgers",
    name: "Willis Ave Chili Cheese Burger",
    description: "Seasoned smashed patty ladled with slow-simmered beef chili, melted cheddar sauce, and diced white onion.",
    priceCents: 1145,
    badge: "Bronx Favorite",
    customizable: true,
    allowedModifiers: BURGER_MODS,
  },
  {
    id: "blueberry-pancake-platter",
    category: "breakfast",
    name: "Blueberry Buttermilk Pancake Platter",
    description: "Three fluffy blueberry pancakes with whipped butter and warm syrup, two eggs any style, seared beef sausage links, and creamy grits.",
    priceCents: 1295,
    badge: "All-Day Hit",
    customizable: true,
    allowedModifiers: BREAKFAST_MODS,
  },
  {
    id: "classic-nyc-bec",
    category: "breakfast",
    name: "NYC Bacon, Egg & Cheese on a Roll",
    description: "Two freshly cracked eggs folded with melted American cheese and crispy beef bacon on a warm buttered kaiser roll.",
    priceCents: 695,
    badge: "Morning Classic",
    customizable: true,
    allowedModifiers: BREAKFAST_MODS,
  },
  {
    id: "palace-grits-eggs-platter",
    category: "breakfast",
    name: "Palace Big Breakfast Platter",
    description: "Two eggs your way, buttery Southern-style grits or crispy home fries, choice of beef bacon or sausage, and toasted buttered bread.",
    priceCents: 1095,
    customizable: true,
    allowedModifiers: BREAKFAST_MODS,
  },
  {
    id: "golden-french-toast",
    category: "breakfast",
    name: "Thick-Cut Challah French Toast",
    description: "Cinnamon-vanilla dipped challah grilled golden brown, dusted with powdered sugar and served with warm maple syrup.",
    priceCents: 995,
    customizable: true,
    allowedModifiers: BREAKFAST_MODS,
  },
  {
    id: "crispy-buttermilk-chicken",
    category: "chicken",
    name: "Crispy Buttermilk Chicken Sandwich",
    description: "Hand-breaded crunchy chicken breast, tangy slaw, crinkle pickles, and house honey mustard glaze on toasted brioche.",
    priceCents: 1045,
    badge: "Fan Favorite",
    customizable: true,
    allowedModifiers: SANDWICH_MODS,
  },
  {
    id: "bronx-chopped-cheese",
    category: "chicken",
    name: "Harlem & Bronx Chopped Cheese",
    description: "Chopped seasoned beef seared with onions and melted American cheese on a toasted hero with lettuce, tomato, and house mayo.",
    priceCents: 995,
    badge: "NYC Staple",
    customizable: true,
    allowedModifiers: SANDWICH_MODS,
  },
  {
    id: "philly-cheesesteak-hero",
    category: "chicken",
    name: "Griddle Philly Cheesesteak",
    description: "Thinly shaved ribeye steak seared with sweet peppers, onions, and gooey provolone on a toasted 8-inch hero roll.",
    priceCents: 1195,
    customizable: true,
    allowedModifiers: SANDWICH_MODS,
  },
  {
    id: "crispy-chicken-tenders",
    category: "chicken",
    name: "Buttermilk Chicken Tenders (4 pc)",
    description: "Four juicy hand-dredged chicken tenders fried golden and served with honey mustard or smoky BBQ dipping sauce.",
    priceCents: 975,
    customizable: true,
    allowedModifiers: ["spicy-glaze", "cheese-sauce", "make-combo"],
  },
  {
    id: "crinkle-cut-fries",
    category: "sides",
    name: "Golden Crinkle-Cut Fries",
    description: "Hot, extra-crispy diner crinkle fries tossed with seasoned sea salt.",
    priceCents: 445,
    customizable: true,
    allowedModifiers: ["cheese-sauce", "beef-bacon"],
  },
  {
    id: "loaded-cheese-fries",
    category: "sides",
    name: "Loaded Cheddar & Bacon Fries",
    description: "Generous basket of crinkle fries smothered in warm cheddar cheese sauce and chopped crispy beef bacon.",
    priceCents: 695,
    badge: "Popular Side",
    customizable: true,
    allowedModifiers: ["cheese-sauce", "grilled-onions"],
  },
  {
    id: "crispy-onion-rings",
    category: "sides",
    name: "Crispy Golden Onion Rings",
    description: "Thick-cut sweet onion rings battered crisp and served piping hot with Jimbo's dipping sauce.",
    priceCents: 525,
    customizable: true,
    allowedModifiers: ["cheese-sauce", "spicy-glaze"],
  },
  {
    id: "mozzarella-sticks",
    category: "sides",
    name: "Golden Mozzarella Sticks (6 pc)",
    description: "Six crispy seasoned mozzarella sticks with a warm marinara dipping cup.",
    priceCents: 675,
    customizable: false,
    allowedModifiers: [],
  },
  {
    id: "chocolate-fudge-shake",
    category: "shakes",
    name: "Hand-Spun Chocolate Fudge Shake",
    description: "Rich ice cream spun thick with dark chocolate fudge syrup and finished with whipped cream.",
    priceCents: 645,
    badge: "Hand-Spun",
    customizable: true,
    allowedModifiers: ["whipped-cream"],
  },
  {
    id: "fresh-strawberry-shake",
    category: "shakes",
    name: "Classic Strawberry Diner Shake",
    description: "Creamy vanilla ice cream blended with real strawberry puree and topped with whipped cream.",
    priceCents: 645,
    customizable: true,
    allowedModifiers: ["whipped-cream"],
  },
  {
    id: "vanilla-bean-malt",
    category: "shakes",
    name: "Old-School Vanilla Bean Shake",
    description: "Velvety classic fountain vanilla shake spun cold to order.",
    priceCents: 595,
    customizable: true,
    allowedModifiers: ["whipped-cream"],
  },
  {
    id: "half-and-half-iced-tea",
    category: "shakes",
    name: "Fresh Half & Half Iced Tea Lemonade",
    description: "20 oz cold brewed sweet tea balanced with tangy house lemonade over pebble ice.",
    priceCents: 325,
    customizable: false,
    allowedModifiers: [],
  },
];

export const LOCATIONS: BranchLocation[] = [
  {
    id: "willis-bronx",
    shortName: "Bronx — Willis Ave",
    name: "Jimbo's Bronx — Willis Ave",
    borough: "South Bronx (10454)",
    address: "372 Willis Ave",
    cityStateZip: "Bronx, NY 10454",
    phoneDisplay: "(718) 555-0154",
    phoneHref: "tel:+17185550154",
    hoursWeekday: "Mon–Thu: 7:00 AM – 11:00 PM",
    hoursWeekend: "Fri–Sun: 7:00 AM – 12:00 AM",
    pickupMinutes: 15,
    deliveryMinutes: 30,
    highlight: "Flagship South Bronx Grill • Fast Direct Pickup",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jimbo's+Hamburger+Palace+Willis+Ave+Bronx+NY+10454",
  },
  {
    id: "burnside-bronx",
    shortName: "Bronx — Burnside",
    name: "Jimbo's Bronx — Burnside Ave",
    borough: "West Bronx (10453)",
    address: "2040 Jerome Ave at Burnside",
    cityStateZip: "Bronx, NY 10453",
    phoneDisplay: "(718) 555-0182",
    phoneHref: "tel:+17185550182",
    hoursWeekday: "Mon–Thu: 7:00 AM – 11:00 PM",
    hoursWeekend: "Fri–Sun: 7:00 AM – 12:00 AM",
    pickupMinutes: 15,
    deliveryMinutes: 35,
    highlight: "Neighborhood Landmark • Late-Night Burgers",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jimbo's+Hamburger+Palace+Burnside+Ave+Bronx+NY+10453",
  },
  {
    id: "harlem-amsterdam",
    shortName: "Harlem — Amsterdam Ave",
    name: "Jimbo's Harlem — Amsterdam Ave",
    borough: "Manhattan / Harlem (10027)",
    address: "125 Amsterdam Ave",
    cityStateZip: "New York, NY 10027",
    phoneDisplay: "(212) 555-0170",
    phoneHref: "tel:+12125550170",
    hoursWeekday: "Mon–Thu: 7:00 AM – 10:30 PM",
    hoursWeekend: "Fri–Sun: 7:00 AM – 11:30 PM",
    pickupMinutes: 15,
    deliveryMinutes: 30,
    highlight: "Original Roots Since 1970 • Breakfast & Smash Burgers",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=125+Amsterdam+Ave+New+York+NY",
  },
];

export function getLocationById(id: string): BranchLocation {
  return LOCATIONS.find((loc) => loc.id === id) ?? LOCATIONS[0]!;
}

export function getMenuItemById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}

export function formatCents(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}