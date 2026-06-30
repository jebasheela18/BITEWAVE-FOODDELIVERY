export const APP_NAME = "Paint";
export const DELIVERY_FEE = 3.99;
export const TAX_RATE = 0.08;

export const ORDER_STATUSES = [
  { key: "placed", label: "Order placed", progress: 10 },
  { key: "confirmed", label: "Confirmed", progress: 25 },
  { key: "preparing", label: "Preparing", progress: 50 },
  { key: "out_for_delivery", label: "Out for delivery", progress: 75 },
  { key: "delivered", label: "Delivered", progress: 100 },
];

export const COUPONS = {
  SAVE10: { code: "SAVE10", type: "percent", value: 10, label: "10% off order" },
  FREESHIP: { code: "FREESHIP", type: "delivery", value: 0, label: "Free delivery" },
  PAINT20: { code: "PAINT20", type: "percent", value: 20, label: "20% off (min $40)" },
};

export const CUISINES = [
  "Italian",
  "Japanese",
  "Indian",
  "Mexican",
  "American",
  "Healthy",
  "Thai",
  "Chinese",
  "Mediterranean",
  "Vegan",
];

export const LOCATIONS = ["Downtown", "Midtown", "Westside", "East Village", "Harbor District"];

export const PRICE_LEVELS = [
  { value: 1, label: "$" },
  { value: 2, label: "$$" },
  { value: 3, label: "$$$" },
];

export const STORAGE_KEYS = {
  auth: "paint-auth",
  cart: "paint-cart",
  favorites: "paint-favorites",
  preferences: "paint-preferences",
  recentlyViewed: "paint-recently-viewed",
  orders: "paint-orders",
};
