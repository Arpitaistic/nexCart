import { Category, Product, Recipe, PantryItem, UserProfile, AdminAnalyticsStats } from '@nexcart/types';

export const CATEGORIES: Category[] = [
  {
    id: 'fresh-produce',
    name: 'Farm Fresh Produce',
    icon: '🥗',
    description: 'Crisp organic vegetables, fruits & herbs harvested daily from local farms',
    badge: '10 Min Express',
    itemCount: 142,
    gradient: 'from-emerald-500 to-teal-700',
  },
  {
    id: 'dairy-breakfast',
    name: 'Dairy & Breakfast',
    icon: '🥛',
    description: 'A2 Organic milk, farm eggs, artisan butter, yogurt & breakfast cereals',
    badge: 'Farm Direct',
    itemCount: 98,
    gradient: 'from-amber-400 to-orange-600',
  },
  {
    id: 'bakery-snacks',
    name: 'Artisan Bakery & Snacks',
    icon: '🥐',
    description: 'Fresh sourdough, gourmet cookies, roasted nuts & healthy muesli',
    badge: 'Freshly Baked',
    itemCount: 115,
    gradient: 'from-yellow-400 to-amber-600',
  },
  {
    id: 'beverages',
    name: 'Beverages & Cold Pressed',
    icon: '🧃',
    description: 'Cold-pressed juices, specialty coffees, kombucha & herbal teas',
    badge: '100% Raw',
    itemCount: 86,
    gradient: 'from-lime-400 to-emerald-600',
  },
  {
    id: 'organic-farm',
    name: 'Organic & Superfoods',
    icon: '🌱',
    description: 'Chia seeds, quinoa, cold-pressed oils & certified organic grains',
    badge: 'Certified Organic',
    itemCount: 74,
    gradient: 'from-emerald-600 to-green-800',
  },
  {
    id: 'household-cleaning',
    name: 'Eco Household & Cleaners',
    icon: '✨',
    description: 'Plant-based detergents, organic dishwashers & sustainable essentials',
    badge: 'Zero Chemical',
    itemCount: 65,
    gradient: 'from-cyan-500 to-blue-700',
  },
  {
    id: 'personal-care',
    name: 'Beauty & Personal Care',
    icon: '🌸',
    description: 'Sulfate-free shampoos, organic skin serums & luxury body scrubs',
    badge: 'Dermat Tested',
    itemCount: 110,
    gradient: 'from-rose-400 to-pink-600',
  },
  {
    id: 'baby-care',
    name: 'Baby Essentials & Nutrition',
    icon: '🍼',
    description: 'Organic baby food, hypoallergenic wipes & gentle care formulas',
    badge: 'Pediatrician Approved',
    itemCount: 48,
    gradient: 'from-violet-400 to-purple-600',
  },
  {
    id: 'pet-care',
    name: 'Pet Foods & Treats',
    icon: '🐾',
    description: 'Grain-free kibble, organic cat food & gourmet training treats',
    badge: 'Vet Formulated',
    itemCount: 52,
    gradient: 'from-amber-600 to-stone-700',
  },
  {
    id: 'medicines',
    name: 'Wellness & First Aid',
    icon: '💊',
    description: 'Multivitamins, whey protein, immune boosters & essential first aid',
    badge: '24/7 Express',
    itemCount: 90,
    gradient: 'from-blue-500 to-indigo-700',
  },
  {
    id: 'electronics-home',
    name: 'Smart Kitchen & Appliances',
    icon: '⚡',
    description: 'Air fryers, nutri-blenders, digital coffee makers & silicone tools',
    badge: 'NexBrand Warranty',
    itemCount: 38,
    gradient: 'from-slate-700 to-zinc-900',
  },
  {
    id: 'frozen-foods',
    name: 'Gourmet Frozen Foods',
    icon: '🧊',
    description: 'Flash-frozen berries, artisanal momos & plant-based meat nuggets',
    badge: 'Sub-Zero Express',
    itemCount: 60,
    gradient: 'from-sky-400 to-cyan-700',
  },
];

export const PRODUCTS: Product[] = [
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
    images: [
      'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Pesticide-free hydroponic spinach grown using nutrient-dense mineral water. Packed within 2 hours of harvesting.',
    rating: 4.9,
    reviewsCount: 342,
    stock: 45,
    isOrganic: true,
    isBestSeller: true,
    freshnessScore: 99,
    carbonFootprint: 0.12,
    shelfLife: '5 Days in Fridge',
    nutrition: {
      calories: 23,
      protein: 2.9,
      carbs: 3.6,
      fats: 0.4,
      fiber: 2.2,
      vitamins: ['Vitamin K (483%)', 'Vitamin A (59%)', 'Iron (15%)']
    },
    ingredients: ['100% Hydroponic Baby Spinach Leaves'],
    origin: 'NexCart Tech Hydroponic Darkstore #4, Indiranagar',
    seller: {
      id: 'sel-1',
      name: 'NexFresh Micro-Farms',
      rating: 4.95,
      verified: true,
      location: 'Bengaluru East',
      deliveryPromise: 'Harvested Today'
    },
    aiBadge: 'High Iron Boost',
    priceHistory: [
      { date: 'Jul 18', price: 75 },
      { date: 'Jul 20', price: 70 },
      { date: 'Jul 24', price: 65 }
    ],
    recipeTags: ['Green Smoothie', 'Palak Paneer', 'Superfood Salad'],
    storageGuide: 'Keep refrigerated in moisture-lock pouch between 2-4°C.'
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
    images: [
      'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Raw unprocessed A2 milk collected from free-roaming Desi Gir cows. Bottled in eco-friendly glass containers.',
    rating: 4.92,
    reviewsCount: 512,
    stock: 28,
    isOrganic: true,
    isTrending: true,
    freshnessScore: 98,
    carbonFootprint: 0.35,
    shelfLife: '48 Hours (Pasteurized on order)',
    nutrition: {
      calories: 68,
      protein: 3.5,
      carbs: 4.8,
      fats: 4.1,
      vitamins: ['Calcium (120mg)', 'Vitamin D3', 'Vitamin B12']
    },
    origin: 'Malur Organic Dairy Belt, Karnataka',
    seller: {
      id: 'sel-2',
      name: 'PureVeda Farms',
      rating: 4.88,
      verified: true,
      location: 'Kolar',
      deliveryPromise: 'Milked at 4 AM'
    },
    aiBadge: 'Digestive Comfort A2',
    storageGuide: 'Boil within 4 hours of delivery. Refrigerate immediately.'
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
    images: [
      'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'No added sugar, zero preservatives, 100% Ratnagiri Alphonso mango pulp cold-pressed under high pressure.',
    rating: 4.85,
    reviewsCount: 198,
    stock: 60,
    isBestSeller: true,
    freshnessScore: 95,
    carbonFootprint: 0.18,
    shelfLife: '7 Days Refrigerated',
    nutrition: {
      calories: 110,
      protein: 0.8,
      carbs: 26,
      fats: 0.2,
      vitamins: ['Vitamin C (100%)', 'Beta-Carotene']
    },
    origin: 'Ratnagiri Orchards',
    seller: {
      id: 'sel-3',
      name: 'NectarCraft Bottlers',
      rating: 4.9,
      verified: true,
      location: 'Maharashtra',
      deliveryPromise: 'Chilled Delivery'
    },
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
    images: [
      'https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Slow-fermented 36-hour wild sourdough starter baked in traditional stone oven. Crispy crust with open airy crumb.',
    rating: 4.96,
    reviewsCount: 420,
    stock: 15,
    isNewArrival: true,
    freshnessScore: 100,
    carbonFootprint: 0.22,
    shelfLife: '4 Days',
    nutrition: {
      calories: 180,
      protein: 6.2,
      carbs: 35,
      fats: 1.1,
      fiber: 3.8
    },
    origin: 'The Daily Crust Bakehouse, Koramangala',
    seller: {
      id: 'sel-4',
      name: 'The Daily Crust',
      rating: 4.98,
      verified: true,
      location: 'Bengaluru South',
      deliveryPromise: 'Warm Out of Oven'
    },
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
    images: [
      'https://images.unsplash.com/photo-1508061252966-f7200a8b9f14?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Jumbo California almonds and W240 Goa cashews dry roasted without oil and tossed in coarse Himalayan mineral salt.',
    rating: 4.88,
    reviewsCount: 289,
    stock: 80,
    freshnessScore: 96,
    carbonFootprint: 0.28,
    shelfLife: '6 Months',
    nutrition: {
      calories: 580,
      protein: 21,
      carbs: 22,
      fats: 48,
      fiber: 9.5
    },
    origin: 'Kashmir & Goa Co-ops',
    seller: {
      id: 'sel-5',
      name: 'NutriVault Foods',
      rating: 4.85,
      verified: true,
      location: 'New Delhi',
      deliveryPromise: 'Vacuum Sealed'
    },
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
    images: [
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'First cold press from Hass avocados. High smoke point of 270°C, ideal for roasting, searing, and salad dressing.',
    rating: 4.94,
    reviewsCount: 164,
    stock: 22,
    isOrganic: true,
    freshnessScore: 97,
    carbonFootprint: 0.45,
    shelfLife: '12 Months',
    nutrition: {
      calories: 884,
      protein: 0,
      carbs: 0,
      fats: 100,
      vitamins: ['Vitamin E (20%)', 'Omega-9 Oleic Acid']
    },
    origin: 'Kodaikanal Avocado Orchards',
    seller: {
      id: 'sel-6',
      name: 'OleaOrganics Ltd',
      rating: 4.91,
      verified: true,
      location: 'Tamil Nadu',
      deliveryPromise: 'Dark Glass Shield'
    },
    aiBadge: 'Heart-Healthy Fats'
  },
  {
    id: 'prod-7',
    name: 'Plant-Based Biodegradable Laundry Detergent Sheets',
    slug: 'eco-laundry-detergent-sheets',
    brand: 'NexClean Green',
    categoryId: 'household-cleaning',
    price: 399,
    originalPrice: 499,
    discountPercentage: 20,
    unit: '60 Pre-measured Sheets',
    images: [
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Zero plastic waste packaging. Ultra-concentrated laundry detergent sheets that dissolve completely in warm or cold water.',
    rating: 4.89,
    reviewsCount: 230,
    stock: 95,
    freshnessScore: 99,
    carbonFootprint: 0.05,
    shelfLife: '24 Months',
    nutrition: { calories: 0, protein: 0, carbs: 0, fats: 0 },
    origin: 'NexCart Green Tech Facility',
    seller: {
      id: 'sel-7',
      name: 'NexClean Labs',
      rating: 4.93,
      verified: true,
      location: 'Bengaluru',
      deliveryPromise: 'Zero Plastic Box'
    },
    aiBadge: 'Zero Plastic Waste'
  },
  {
    id: 'prod-8',
    name: 'Hydroponic Cherry Tomatoes (Ruby Sweet)',
    slug: 'hydroponic-cherry-tomatoes',
    brand: 'NexFresh Farms',
    categoryId: 'fresh-produce',
    price: 89,
    originalPrice: 110,
    discountPercentage: 19,
    unit: '300g Clamshell',
    images: [
      'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Vine-ripened ruby red cherry tomatoes packed with intense sweetness and lycopene antioxidants.',
    rating: 4.91,
    reviewsCount: 310,
    stock: 50,
    isOrganic: true,
    freshnessScore: 98,
    carbonFootprint: 0.10,
    shelfLife: '7 Days',
    nutrition: {
      calories: 27,
      protein: 1.3,
      carbs: 5.8,
      fats: 0.3,
      vitamins: ['Lycopene (3.2mg)', 'Vitamin C (28%)']
    },
    origin: 'NexFresh Darkstore #2',
    seller: {
      id: 'sel-1',
      name: 'NexFresh Micro-Farms',
      rating: 4.95,
      verified: true,
      location: 'Bengaluru',
      deliveryPromise: 'Vine Ripened'
    },
    aiBadge: 'Antioxidant Power'
  }
];

export const MOCK_RECIPES: Recipe[] = [
  {
    id: 'rec-1',
    title: 'Superfood Power Spinach & Avocado Salad',
    description: 'A nutrient-dense 10-minute salad packed with iron, healthy fats, and crunchy roasted seeds.',
    prepTimeMinutes: 8,
    cookTimeMinutes: 0,
    servings: 2,
    caloriesPerServing: 320,
    difficulty: 'Easy',
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800',
    tags: ['Keto', 'High Protein', 'Under 10 Mins'],
    ingredients: [
      { productId: 'prod-1', productName: 'Organic Hydroponic Baby Spinach', quantityRequired: '250g', productPrice: 65 },
      { productId: 'prod-8', productName: 'Hydroponic Cherry Tomatoes', quantityRequired: '150g', productPrice: 89 },
      { productId: 'prod-5', productName: 'Himalayan Roasted Almonds', quantityRequired: '50g', productPrice: 349 },
      { productId: 'prod-6', productName: 'Extra Virgin Avocado Oil', quantityRequired: '2 tbsp', productPrice: 699 }
    ],
    instructions: [
      'Rinse organic baby spinach and pat dry with paper towel.',
      'Halve the cherry tomatoes and slice avocado.',
      'Whisk 2 tbsp avocado oil with lemon juice, salt, and freshly cracked black pepper.',
      'Toss greens with dressing and top with roasted almonds for crunch.'
    ]
  },
  {
    id: 'rec-2',
    title: 'Artisan Sourdough Avocado Toast with Cherry Tomatoes',
    description: 'Café-style toasted sourdough smeared with smashed avocado and topped with sweet vine-ripened cherry tomatoes.',
    prepTimeMinutes: 5,
    cookTimeMinutes: 4,
    servings: 2,
    caloriesPerServing: 290,
    difficulty: 'Easy',
    imageUrl: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=800',
    tags: ['Breakfast', 'Vegan', 'Chef Special'],
    ingredients: [
      { productId: 'prod-4', productName: 'Artisan Wood-Fired Sourdough Loaf', quantityRequired: '2 Slices', productPrice: 140 },
      { productId: 'prod-8', productName: 'Hydroponic Cherry Tomatoes', quantityRequired: '100g', productPrice: 89 },
      { productId: 'prod-6', productName: 'Cold-Pressed Extra Virgin Avocado Oil', quantityRequired: '1 tbsp', productPrice: 699 }
    ],
    instructions: [
      'Toast sourdough slices in a skillet or toaster until golden and crisp.',
      'Roughly mash avocado with salt, chili flakes, and lemon juice.',
      'Spread thick layer onto warm toast, top with cherry tomato halves.',
      'Drizzle with extra virgin avocado oil.'
    ]
  }
];

export const MOCK_PANTRY_ITEMS: PantryItem[] = [
  {
    id: 'pantry-1',
    productId: 'prod-2',
    productName: 'A2 Gir Cow Desi Bilona Whole Milk',
    productImage: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=800',
    category: 'dairy-breakfast',
    purchasedDate: '2026-07-22',
    expiryDate: '2026-07-25',
    daysRemaining: 1,
    quantityRemainingPercentage: 20,
    needsRestock: true,
    suggestedRestockDate: '2026-07-25'
  },
  {
    id: 'pantry-2',
    productId: 'prod-4',
    productName: 'Artisan Wood-Fired Sourdough Loaf',
    productImage: 'https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&q=80&w=800',
    category: 'bakery-snacks',
    purchasedDate: '2026-07-21',
    expiryDate: '2026-07-26',
    daysRemaining: 2,
    quantityRemainingPercentage: 45,
    needsRestock: false,
    suggestedRestockDate: '2026-07-26'
  },
  {
    id: 'pantry-3',
    productId: 'prod-1',
    productName: 'Organic Hydroponic Baby Spinach',
    productImage: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=800',
    category: 'fresh-produce',
    purchasedDate: '2026-07-23',
    expiryDate: '2026-07-28',
    daysRemaining: 4,
    quantityRemainingPercentage: 80,
    needsRestock: false,
    suggestedRestockDate: '2026-07-28'
  }
];

export const MOCK_USER: UserProfile = {
  id: 'usr-9901',
  name: 'Aarav Sharma',
  email: 'aarav.sharma@nexcart.io',
  phone: '+91 98765 43210',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
  walletBalance: 450,
  rewardPoints: 1280,
  membershipTier: 'NexVIP Platinum',
  dietaryPreferences: ['High Protein', 'Organic Only', 'Sugar Free'],
  savedAddresses: [
    {
      id: 'addr-1',
      type: 'Home',
      address: 'Flat 402, Green Glen Layout, Bellandur',
      city: 'Bengaluru',
      isDefault: true
    },
    {
      id: 'addr-2',
      type: 'Work',
      address: 'NexCart Tech Park, Outer Ring Road, Devarabesanahalli',
      city: 'Bengaluru',
      isDefault: false
    }
  ],
  streakDays: 5
};

export const MOCK_ADMIN_STATS: AdminAnalyticsStats = {
  todayRevenue: 489200,
  monthlyRevenue: 12450000,
  activeOrders: 184,
  totalCustomers: 45290,
  topSellingCategories: [
    { category: 'Farm Fresh Produce', revenue: 3450000, percentage: 32 },
    { category: 'Dairy & Breakfast', revenue: 2890000, percentage: 26 },
    { category: 'Beverages & Juices', revenue: 1980000, percentage: 18 },
    { category: 'Bakery & Snacks', revenue: 1450000, percentage: 13 },
    { category: 'Organic Superfoods', revenue: 1100000, percentage: 11 }
  ],
  revenueTrend: [
    { hour: '06:00', revenue: 12000, orders: 45 },
    { hour: '08:00', revenue: 45000, orders: 120 },
    { hour: '10:00', revenue: 89000, orders: 210 },
    { hour: '12:00', revenue: 64000, orders: 160 },
    { hour: '14:00', revenue: 42000, orders: 115 },
    { hour: '16:00', revenue: 78000, orders: 190 },
    { hour: '18:00', revenue: 112000, orders: 280 },
    { hour: '20:00', revenue: 95000, orders: 230 }
  ],
  inventoryAlertsCount: 3,
  fraudAlertsCount: 0
};
