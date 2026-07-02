import {
  Beef,
  Bike,
  ChefHat,
  Coffee,
  Cookie,
  Fish,
  Flame,
  Leaf,
  Pizza,
  Salad,
  Sandwich,
  Soup,
  Star,
  Utensils,
} from "lucide-react";

export const navLinks = [
  { label: "Home", to: "/", end: true },
  { label: "Restaurants", to: "/restaurants" },
  { label: "Foods", to: "/foods" },
  { label: "Categories", to: "/categories" },
  { label: "Offers", to: "/offers" },
];

export const stats = [
  { value: "18k+", label: "curated restaurants" },
  { value: "24 min", label: "average delivery" },
  { value: "4.9", label: "guest rating" },
];

export const heroHighlights = [
  { icon: Bike, title: "Priority delivery", text: "Live routed riders and sealed premium packaging." },
  { icon: ChefHat, title: "Chef-led picks", text: "Menus reviewed daily by local food editors." },
  { icon: Star, title: "Trusted taste", text: "Only top-rated restaurants make the front page." },
];

export const categories = [
  { name: "Pizza", count: "420 places", icon: Pizza, color: "bg-tomato/12 text-tomato" },
  { name: "Healthy", count: "310 places", icon: Salad, color: "bg-mint/12 text-mint" },
  { name: "Sushi", count: "86 places", icon: Fish, color: "bg-berry/12 text-berry" },
  { name: "Burgers", count: "265 places", icon: Beef, color: "bg-saffron/20 text-[#b87500]" },
  { name: "Coffee", count: "190 places", icon: Coffee, color: "bg-[#7b4b2a]/10 text-[#7b4b2a]" },
  { name: "Desserts", count: "144 places", icon: Cookie, color: "bg-pink-500/10 text-pink-500" },
  { name: "Vegan", count: "118 places", icon: Leaf, color: "bg-emerald-500/10 text-emerald-600" },
  { name: "Comfort", count: "203 places", icon: Soup, color: "bg-orange-500/10 text-orange-500" },
];

/**
 * fullCategories — must match the actual `item.category` values used in menu data.
 * These values appear in mockData.js menuItems and any Supabase menu_items rows.
 */
export const fullCategories = [
  // Actual categories from mockData.js
  "Pizza",
  "Starters",
  "Pasta",
  "Desserts",
  "Bowls",
  "Salads",
  "Drinks",
  "Sushi",
  "Ramen",
  "Curries",
  "Rice",
  "Sides",
  "Tacos",
  "Burgers",
  // Extra popular categories (will show empty until menu_items are added)
  "Sandwiches",
  "Biryani",
  "Noodles",
  "Seafood",
  "Soups",
  "Wraps",
];

export const chennaiCollections = [
  "Trending",
  "Top Rated",
  "Luxury Dining",
  "Budget Friendly",
  "Family Restaurants",
  "Romantic Dining",
  "Rooftop Restaurants",
  "Beachside Restaurants",
  "Street Food",
  "Cafes",
  "Bakeries",
  "Dessert Shops",
  "Seafood",
  "BBQ",
  "Biryani Specialists",
  "South Indian",
  "North Indian",
  "Chinese",
];

export const products = [
  {
    name: "Truffle Melt Bistro",
    cuisine: "Italian, artisan pizza",
    rating: "4.9",
    time: "18-25 min",
    price: "$$",
    badge: "Best seller",
    accent: "from-tomato to-saffron",
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Green Bowl Society",
    cuisine: "Bowls, vegan, salads",
    rating: "4.8",
    time: "20-30 min",
    price: "$$",
    badge: "Fresh pick",
    accent: "from-mint to-emerald-300",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Nori Night Market",
    cuisine: "Sushi, ramen, izakaya",
    rating: "4.9",
    time: "25-35 min",
    price: "$$$",
    badge: "Premium",
    accent: "from-berry to-pink-400",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=80",
  },
];

export const reviews = [
  {
    name: "Maya Chen",
    role: "Product designer",
    text: "Paint makes restaurant discovery feel curated, not random. The photos, filters, and delivery estimates are always spot on.",
    rating: 5,
  },
  {
    name: "Arjun Patel",
    role: "Founder",
    text: "The premium picks are excellent. I can book dinner, send lunch to the team, and find new places in under a minute.",
    rating: 5,
  },
  {
    name: "Sofia Rivera",
    role: "Food editor",
    text: "Colorful, fast, and polished. It feels like a magazine-grade food guide with delivery built in.",
    rating: 5,
  },
];

export const brands = ["FreshFork", "Urban Tandoor", "Sizzle Lab", "Bao & Co", "Casa Verde", "Nori Club"];

export const footerLinks = [
  {
    title: "Company",
    items: [
      { label: "About", to: "/about" },
      { label: "Careers", to: "/about" },
      { label: "Press", to: "/about" },
      { label: "Partners", to: "/contact" },
    ],
  },
  {
    title: "Explore",
    items: [
      { label: "Restaurants", to: "/restaurants" },
      { label: "Foods", to: "/foods" },
      { label: "Offers", to: "/offers" },
      { label: "Categories", to: "/categories" },
    ],
  },
  {
    title: "Support",
    items: [
      { label: "Help center", to: "/contact" },
      { label: "Safety", to: "/about" },
      { label: "Contact", to: "/contact" },
      { label: "Accessibility", to: "/about" },
    ],
  },
];

export const footerSocial = [Flame, Utensils, Sandwich];
