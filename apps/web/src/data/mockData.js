export const CATEGORIES = [
  {
    id: 'fresh-produce',
    name: 'Farm Fresh Produce',
    slug: 'fresh-produce',
    icon: '🥦',
    badge: 'HARVESTED TODAY',
    description: 'Pesticide-free leafy greens, vine tomatoes & ripe avocadoes',
    itemCount: 42
  },
  {
    id: 'dairy-breakfast',
    name: 'A2 Dairy & Breakfast',
    slug: 'dairy-breakfast',
    icon: '🥛',
    badge: '100% PURE A2',
    description: 'Farm-fresh Gir cow milk, bilona ghee, probiotic yogurt',
    itemCount: 38
  },
  {
    id: 'bakery-snacks',
    name: 'Artisan Bakery & Snacks',
    slug: 'bakery-snacks',
    icon: '🥐',
    description: 'Stone-baked sourdough loaves, Kashmiri dry-roasted nuts',
    itemCount: 29
  },
  {
    id: 'beverages',
    name: 'Cold-Pressed Drinks',
    slug: 'beverages',
    icon: '🧃',
    badge: 'NO ADDED SUGAR',
    description: '100% Ratnagiri Alphonso mango pulp, kombucha & coconut water',
    itemCount: 19
  },
  {
    id: 'organic-farm',
    name: 'Organic Superfoods',
    slug: 'organic-farm',
    icon: '🥑',
    badge: 'COLD PRESSED',
    description: 'Extra virgin avocado oil, Himalayan pink salt, chia seeds',
    itemCount: 14
  }
];

export const PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Organic Hydroponic Baby Spinach',
    slug: 'organic-hydroponic-baby-spinach',
    brand: 'NexFresh Farms',
    categoryId: 'fresh-produce',
    price: 65,
    originalPrice: 85,
    discountPercentage: 23,
    unit: '250g Pack',
    images: ['https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=800'],
    description: 'Pesticide-free hydroponic spinach grown using nutrient-dense mineral water. Harvested 4 AM today.',
    rating: 4.9,
    reviewsCount: 342,
    stock: 45,
    isOrganic: true,
    isBestSeller: true,
    freshnessScore: 99,
    carbonFootprint: 0.12,
    shelfLife: '5 Days in Fridge',
    nutrition: { calories: 23, protein: 2.9, carbs: 3.6, fats: 0.4, fiber: 2.2, vitamins: ['Vitamin K (483%)', 'Vitamin A (59%)'] },
    origin: 'NexCart Darkstore #4, Indiranagar',
    seller: { id: 'sel-1', name: 'NexFresh Micro-Farms', rating: 4.95, verified: true, location: 'Bengaluru', deliveryPromise: 'Harvested Today' },
    aiBadge: 'High Iron Boost'
  },
  {
    id: 'prod-2',
    name: 'A2 Gir Cow Desi Bilona Whole Milk',
    slug: 'a2-gir-cow-desi-bilona-milk',
    brand: 'PureVeda Organics',
    categoryId: 'dairy-breakfast',
    price: 95,
    originalPrice: 110,
    discountPercentage: 14,
    unit: '1 Litre Glass Bottle',
    images: ['https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=800'],
    description: 'Raw unprocessed A2 milk collected from free-roaming Desi Gir cows. Bottled in eco glass.',
    rating: 4.92,
    reviewsCount: 512,
    stock: 28,
    isOrganic: true,
    freshnessScore: 98,
    carbonFootprint: 0.35,
    shelfLife: '48 Hours',
    nutrition: { calories: 68, protein: 3.5, carbs: 4.8, fats: 4.1, vitamins: ['Calcium (120mg)', 'Vitamin D3'] },
    origin: 'Malur Organic Dairy Belt, Karnataka',
    seller: { id: 'sel-2', name: 'PureVeda Farms', rating: 4.88, verified: true, location: 'Kolar', deliveryPromise: 'Milked at 4 AM' },
    aiBadge: 'Digestive Comfort A2'
  },
  {
    id: 'prod-3',
    name: 'Alfonso Mango Cold-Pressed Juice (100% Pure)',
    slug: 'alfonso-mango-cold-pressed-juice',
    brand: 'NectarCraft',
    categoryId: 'beverages',
    price: 120,
    originalPrice: 150,
    discountPercentage: 20,
    unit: '350ml Bottle',
    images: ['https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&q=80&w=800'],
    description: 'No added sugar, zero preservatives, 100% Ratnagiri Alphonso mango pulp cold-pressed.',
    rating: 4.85,
    reviewsCount: 198,
    stock: 60,
    isBestSeller: true,
    freshnessScore: 95,
    carbonFootprint: 0.18,
    shelfLife: '7 Days Refrigerated',
    nutrition: { calories: 110, protein: 0.8, carbs: 26, fats: 0.2, vitamins: ['Vitamin C (100%)'] },
    origin: 'Ratnagiri Orchards',
    seller: { id: 'sel-3', name: 'NectarCraft Bottlers', rating: 4.9, verified: true, location: 'Maharashtra', deliveryPromise: 'Chilled Delivery' },
    aiBadge: '100% Real Fruit'
  },
  {
    id: 'prod-4',
    name: 'Artisan Wood-Fired Sourdough Loaf',
    slug: 'artisan-wood-fired-sourdough-loaf',
    brand: 'The Daily Crust Bakery',
    categoryId: 'bakery-snacks',
    price: 140,
    originalPrice: 175,
    discountPercentage: 20,
    unit: '400g Loaf',
    images: ['https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&q=80&w=800'],
    description: 'Slow-fermented 36-hour wild sourdough starter baked in traditional stone oven.',
    rating: 4.96,
    reviewsCount: 420,
    stock: 15,
    freshnessScore: 100,
    carbonFootprint: 0.22,
    shelfLife: '4 Days',
    nutrition: { calories: 180, protein: 6.2, carbs: 35, fats: 1.1, fiber: 3.8 },
    origin: 'The Daily Crust Bakehouse, Koramangala',
    seller: { id: 'sel-4', name: 'The Daily Crust', rating: 4.98, verified: true, location: 'Bengaluru', deliveryPromise: 'Warm Out of Oven' },
    aiBadge: 'Gut-Friendly Ferment'
  },
  {
    id: 'prod-5',
    name: 'Himalayan Pink Salt Roasted Almonds & Cashews',
    slug: 'himalayan-roasted-almonds-cashews',
    brand: 'NutriVault',
    categoryId: 'bakery-snacks',
    price: 349,
    originalPrice: 450,
    discountPercentage: 22,
    unit: '300g Tin',
    images: ['https://images.unsplash.com/photo-1508061252966-f7200a8b9f14?auto=format&fit=crop&q=80&w=800'],
    description: 'Jumbo California almonds and W240 Goa cashews dry roasted without oil in Himalayan salt.',
    rating: 4.88,
    reviewsCount: 289,
    stock: 80,
    freshnessScore: 96,
    carbonFootprint: 0.28,
    shelfLife: '6 Months',
    nutrition: { calories: 580, protein: 21, carbs: 22, fats: 48, fiber: 9.5 },
    origin: 'Kashmir & Goa Co-ops',
    seller: { id: 'sel-5', name: 'NutriVault Foods', rating: 4.85, verified: true, location: 'New Delhi', deliveryPromise: 'Vacuum Sealed' },
    aiBadge: 'Keto Friendly'
  },
  {
    id: 'prod-6',
    name: 'Cold-Pressed Extra Virgin Avocado Oil',
    slug: 'cold-pressed-avocado-oil',
    brand: 'OleaOrganics',
    categoryId: 'organic-farm',
    price: 699,
    originalPrice: 899,
    discountPercentage: 22,
    unit: '250ml Glass Bottle',
    images: ['https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=800'],
    description: 'First cold press from Hass avocados. High smoke point of 270°C, ideal for roasting.',
    rating: 4.94,
    reviewsCount: 164,
    stock: 22,
    isOrganic: true,
    freshnessScore: 97,
    carbonFootprint: 0.45,
    shelfLife: '12 Months',
    nutrition: { calories: 884, protein: 0, carbs: 0, fats: 100, vitamins: ['Vitamin E (20%)'] },
    origin: 'Kodaikanal Avocado Orchards',
    seller: { id: 'sel-6', name: 'OleaOrganics Ltd', rating: 4.91, verified: true, location: 'Tamil Nadu', deliveryPromise: 'Dark Glass Shield' },
    aiBadge: 'Heart-Healthy Fats'
  }
];

export const MOCK_RECIPES = [
  {
    id: 'rec-1',
    title: 'Artisan Sourdough Avocado Toast',
    slug: 'sourdough-avocado-toast',
    prepTimeMinutes: 5,
    caloriesPerServing: 320,
    imageUrl: '/story_home_culinary.jpg',
    ingredients: [
      { productId: 'prod-4', name: 'Wood-Fired Sourdough Loaf', qty: '2 slices' },
      { productId: 'prod-6', name: 'Cold-Pressed Avocado Oil', qty: '1 tbsp' }
    ]
  }
];

export const MOCK_USER_PROFILE = {
  id: 'usr-9901',
  name: 'Aarav Sharma',
  email: 'aarav.sharma@nexcart.io',
  membershipTier: 'NexVIP Platinum',
  walletBalance: 450,
  rewardPoints: 1280,
  streakDays: 5
};

export const MOCK_PANTRY = [
  { id: 'pant-1', name: 'A2 Desi Milk', daysLeft: 1, status: 'EXPIRING_SOON', level: 'LOW' },
  { id: 'pant-2', name: 'Hydroponic Spinach', daysLeft: 3, status: 'FRESH', level: 'FULL' },
  { id: 'pant-3', name: 'Sourdough Loaf', daysLeft: 2, status: 'FRESH', level: 'LOW' }
];

export const MOCK_ADMIN_STATS = {
  todayRevenue: 489200,
  monthlyRevenue: 12450000,
  activeOrders: 184,
  totalCustomers: 45290,
  fraudAlertsCount: 0
};
