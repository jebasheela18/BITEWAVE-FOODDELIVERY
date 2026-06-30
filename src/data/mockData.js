export const mockUsers = [
  {
    id: "u1",
    name: "Maya Chen",
    email: "user@paint.com",
    password: "password123",
    role: "customer",
    phone: "+1 555-0101",
    addresses: [
      { id: "a1", label: "Home", street: "42 Maple Avenue", city: "Downtown", zip: "10001", isDefault: true },
      { id: "a2", label: "Office", street: "88 Commerce St, Floor 12", city: "Midtown", zip: "10018", isDefault: false },
    ],
    paymentMethods: [
      { id: "p1", type: "card", label: "Visa ending 4242", last4: "4242", isDefault: true },
      { id: "p2", type: "card", label: "Mastercard ending 8888", last4: "8888", isDefault: false },
    ],
  },
  {
    id: "admin1",
    name: "Admin User",
    email: "admin@paint.com",
    password: "admin123",
    role: "admin",
    phone: "+1 555-0199",
    addresses: [],
    paymentMethods: [],
  },
];

const menuItems = {
  truffle: [
    { id: "d1", name: "Margherita Luxe", category: "Pizza", price: 18.99, description: "San Marzano tomatoes, fresh mozzarella, basil.", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80", isPopular: true },
    { id: "d2", name: "Truffle Burrata", category: "Starters", price: 14.5, description: "Creamy burrata with black truffle honey.", image: "https://images.unsplash.com/photo-1608897010297-3e8e1e8b0a0b?auto=format&fit=crop&w=600&q=80", isPopular: true },
    { id: "d3", name: "Rigatoni Amatriciana", category: "Pasta", price: 21.0, description: "Guanciale, pecorino, slow-cooked tomato.", image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=600&q=80", isPopular: false },
    { id: "d4", name: "Tiramisu Classico", category: "Desserts", price: 9.5, description: "Espresso-soaked ladyfingers, mascarpone cream.", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80", isPopular: false },
  ],
  green: [
    { id: "d5", name: "Harvest Power Bowl", category: "Bowls", price: 15.99, description: "Quinoa, roasted squash, tahini dressing.", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80", isPopular: true },
    { id: "d6", name: "Green Goddess Salad", category: "Salads", price: 13.5, description: "Mixed greens, avocado, hemp seeds.", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80", isPopular: true },
    { id: "d7", name: "Cold-Pressed Juice", category: "Drinks", price: 7.99, description: "Kale, apple, ginger, lemon.", image: "https://images.unsplash.com/photo-1622597467836-f8802a0f2a4a?auto=format&fit=crop&w=600&q=80", isPopular: false },
  ],
  nori: [
    { id: "d8", name: "Omakase Nigiri Set", category: "Sushi", price: 32.0, description: "Chef-selected 10-piece nigiri.", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80", isPopular: true },
    { id: "d9", name: "Spicy Miso Ramen", category: "Ramen", price: 17.5, description: "Rich broth, chashu, soft egg, nori.", image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80", isPopular: true },
    { id: "d10", name: "Edamame Sea Salt", category: "Starters", price: 6.5, description: "Steamed edamame with flaky sea salt.", image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd08?auto=format&fit=crop&w=600&q=80", isPopular: false },
  ],
  spice: [
    { id: "d11", name: "Butter Chicken", category: "Curries", price: 16.99, description: "Tomato-cream sauce, basmati rice, naan.", image: "https://images.unsplash.com/photo-1603894584375-5e8e2f9d2e3b?auto=format&fit=crop&w=600&q=80", isPopular: true },
    { id: "d12", name: "Lamb Biryani", category: "Rice", price: 19.5, description: "Slow-cooked lamb, saffron rice, raita.", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80", isPopular: true },
    { id: "d13", name: "Garlic Naan", category: "Sides", price: 4.5, description: "Tandoor-baked with garlic butter.", image: "https://images.unsplash.com/photo-1626074353765-517a5e0a951e?auto=format&fit=crop&w=600&q=80", isPopular: false },
  ],
  taco: [
    { id: "d14", name: "Al Pastor Tacos", category: "Tacos", price: 12.99, description: "Three tacos, pineapple salsa, cilantro.", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80", isPopular: true },
    { id: "d15", name: "Loaded Nachos", category: "Starters", price: 11.5, description: "Queso, jalapeños, guacamole, sour cream.", image: "https://images.unsplash.com/photo-1513456852971-3ed9c56af914?auto=format&fit=crop&w=600&q=80", isPopular: false },
    { id: "d16", name: "Horchata", category: "Drinks", price: 4.99, description: "Cinnamon rice milk, served chilled.", image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=600&q=80", isPopular: false },
  ],
  burger: [
    { id: "d17", name: "Paint Smash Burger", category: "Burgers", price: 14.99, description: "Double patty, aged cheddar, secret sauce.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80", isPopular: true },
    { id: "d18", name: "Truffle Fries", category: "Sides", price: 7.5, description: "Parmesan, truffle oil, herbs.", image: "https://images.unsplash.com/photo-1573080496219-bb0809454799?auto=format&fit=crop&w=600&q=80", isPopular: true },
    { id: "d19", name: "Classic Milkshake", category: "Drinks", price: 6.99, description: "Vanilla bean, whipped cream.", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80", isPopular: false },
  ],
};

export const mockRestaurants = [
  {
    id: "r1",
    name: "Truffle Melt Bistro",
    cuisine: ["Italian", "Pizza"],
    rating: 4.9,
    reviewCount: 328,
    priceLevel: 2,
    deliveryTimeMin: 18,
    deliveryTimeMax: 25,
    location: "Downtown",
    badge: "Best seller",
    accent: "from-tomato to-saffron",
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=900&q=80",
    description: "Artisan Italian kitchen known for wood-fired pizzas and seasonal pasta.",
    menu: menuItems.truffle,
    reviews: [
      { id: "rev1", user: "Maya Chen", rating: 5, text: "The Margherita Luxe is unreal. Fast delivery too!", date: "2026-05-12" },
      { id: "rev2", user: "James Wu", rating: 5, text: "Best Italian in downtown. Packaging was premium.", date: "2026-04-28" },
    ],
  },
  {
    id: "r2",
    name: "Green Bowl Society",
    cuisine: ["Healthy", "Vegan"],
    rating: 4.8,
    reviewCount: 214,
    priceLevel: 2,
    deliveryTimeMin: 20,
    deliveryTimeMax: 30,
    location: "Westside",
    badge: "Fresh pick",
    accent: "from-mint to-emerald-300",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
    description: "Plant-forward bowls and salads made with local organic produce.",
    menu: menuItems.green,
    reviews: [
      { id: "rev3", user: "Sofia Rivera", rating: 5, text: "My go-to for clean eating. Love the power bowl.", date: "2026-05-01" },
    ],
  },
  {
    id: "r3",
    name: "Nori Night Market",
    cuisine: ["Japanese"],
    rating: 4.9,
    reviewCount: 412,
    priceLevel: 3,
    deliveryTimeMin: 25,
    deliveryTimeMax: 35,
    location: "Harbor District",
    badge: "Premium",
    accent: "from-berry to-pink-400",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=80",
    description: "Modern izakaya with sushi, ramen, and late-night small plates.",
    menu: menuItems.nori,
    reviews: [
      { id: "rev4", user: "Arjun Patel", rating: 5, text: "Omakase set arrives perfectly arranged every time.", date: "2026-05-08" },
    ],
  },
  {
    id: "r4",
    name: "Spice Route Kitchen",
    cuisine: ["Indian"],
    rating: 4.7,
    reviewCount: 189,
    priceLevel: 2,
    deliveryTimeMin: 22,
    deliveryTimeMax: 32,
    location: "East Village",
    badge: "Spicy favorite",
    accent: "from-orange-500 to-saffron",
    image: "https://images.unsplash.com/photo-1585937421612-70a008296f36?auto=format&fit=crop&w=900&q=80",
    description: "Authentic North Indian curries and tandoor specialties.",
    menu: menuItems.spice,
    reviews: [
      { id: "rev5", user: "Priya Nair", rating: 5, text: "Butter chicken tastes just like home.", date: "2026-04-15" },
    ],
  },
  {
    id: "r5",
    name: "Casa Verde Tacos",
    cuisine: ["Mexican"],
    rating: 4.6,
    reviewCount: 156,
    priceLevel: 1,
    deliveryTimeMin: 15,
    deliveryTimeMax: 22,
    location: "Midtown",
    badge: "Fast delivery",
    accent: "from-emerald-500 to-lime-400",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=900&q=80",
    description: "Street-style tacos and bold salsas from a family-run kitchen.",
    menu: menuItems.taco,
    reviews: [
      { id: "rev6", user: "Leo Martinez", rating: 4, text: "Al pastor tacos are fire. Quick delivery.", date: "2026-05-10" },
    ],
  },
  {
    id: "r6",
    name: "Sizzle Lab Burgers",
    cuisine: ["American"],
    rating: 4.8,
    reviewCount: 267,
    priceLevel: 2,
    deliveryTimeMin: 16,
    deliveryTimeMax: 24,
    location: "Downtown",
    badge: "Top rated",
    accent: "from-red-500 to-orange-400",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
    description: "Smash burgers, loaded fries, and classic shakes done right.",
    menu: menuItems.burger,
    reviews: [
      { id: "rev7", user: "Emma Brooks", rating: 5, text: "Best burger in the city. Fries stay crispy!", date: "2026-05-14" },
    ],
  },
];

export const mockDeliveryPartners = [
  { id: "dp1", name: "Alex Rivera", vehicle: "E-Bike", status: "active", rating: 4.9, deliveries: 1240 },
  { id: "dp2", name: "Jordan Lee", vehicle: "Scooter", status: "active", rating: 4.8, deliveries: 890 },
  { id: "dp3", name: "Sam Okonkwo", vehicle: "Car", status: "offline", rating: 4.7, deliveries: 2100 },
];

export const mockOffers = [
  { id: "o1", code: "SAVE10", description: "10% off any order", discount: "10%", status: "active", expires: "2026-12-31" },
  { id: "o2", code: "FREESHIP", description: "Free delivery", discount: "Free delivery", status: "active", expires: "2026-12-31" },
  { id: "o3", code: "PAINT20", description: "20% off orders over $40", discount: "20%", status: "active", expires: "2026-09-30" },
];

export const mockAdminOrders = [
  { id: "ORD-1001", customer: "Maya Chen", restaurant: "Truffle Melt Bistro", total: 42.5, status: "delivered", date: "2026-06-20" },
  { id: "ORD-1002", customer: "James Wu", restaurant: "Nori Night Market", total: 58.0, status: "preparing", date: "2026-06-21" },
  { id: "ORD-1003", customer: "Sofia Rivera", restaurant: "Green Bowl Society", total: 31.2, status: "out_for_delivery", date: "2026-06-21" },
];

export const mockAdminReviews = mockRestaurants.flatMap((r) =>
  r.reviews.map((rev) => ({ ...rev, restaurant: r.name, restaurantId: r.id }))
);
