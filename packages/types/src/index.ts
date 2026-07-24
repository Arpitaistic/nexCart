export type CategoryId = 
  | 'fresh-produce'
  | 'dairy-breakfast'
  | 'bakery-snacks'
  | 'beverages'
  | 'organic-farm'
  | 'household-cleaning'
  | 'personal-care'
  | 'baby-care'
  | 'pet-care'
  | 'medicines'
  | 'electronics-home'
  | 'frozen-foods'
  | 'gourmet-world';

export interface Category {
  id: CategoryId;
  name: string;
  icon: string;
  description: string;
  badge?: string;
  itemCount: number;
  gradient: string;
}

export interface ProductNutrition {
  calories: number; // in kcal
  protein: number;  // in g
  carbs: number;    // in g
  fats: number;     // in g
  fiber?: number;   // in g
  sugar?: number;   // in g
  vitamins?: string[];
}

export interface ProductSeller {
  id: string;
  name: string;
  rating: number;
  verified: boolean;
  location: string;
  deliveryPromise: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  brand: string;
  categoryId: CategoryId;
  price: number;
  originalPrice: number;
  discountPercentage: number;
  unit: string; // e.g., '500g', '1L', ' Pack of 6'
  images: string[];
  description: string;
  rating: number;
  reviewsCount: number;
  stock: number;
  isOrganic?: boolean;
  isBestSeller?: boolean;
  isTrending?: boolean;
  isNewArrival?: boolean;
  freshnessScore: number; // 0-100%
  carbonFootprint: number; // kg CO2 equivalent
  shelfLife: string; // e.g. "3 Days", "6 Months"
  nutrition: ProductNutrition;
  ingredients?: string[];
  origin: string;
  seller: ProductSeller;
  aiBadge?: string; // e.g., 'Smart Choice', 'High Protein', 'Eco Champion'
  priceHistory?: { date: string; price: number }[];
  recipeTags?: string[];
  storageGuide?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  addedAt: string;
  isSwapSuggested?: boolean;
  suggestedAlternative?: Product;
}

export interface SmartCartOptimization {
  originalTotal: number;
  optimizedTotal: number;
  totalSavings: number;
  savingsScore: number; // 0-100
  nutritionScore: number; // 0-100
  carbonScore: number; // 0-100
  freshnessScore: number; // 0-100
  suggestedSwaps: {
    from: Product;
    to: Product;
    reason: string;
    savings: number;
    healthGain: string;
  }[];
  unlockedCoupons: {
    code: string;
    discountAmount: number;
    description: string;
  }[];
  bulkSavingsTip?: string;
  wasteReductionTip?: string;
}

export type OrderStatus = 
  | 'ORDER_PLACED'
  | 'PACKING'
  | 'DISPATCHED'
  | 'ON_THE_WAY'
  | 'DELIVERED'
  | 'CANCELLED';

export interface DeliveryPartner {
  name: string;
  phone: string;
  vehicleNumber: string;
  rating: number;
  photoUrl: string;
  currentLat: number;
  currentLng: number;
}

export interface OrderTimelineStep {
  status: OrderStatus;
  label: string;
  timestamp: string;
  completed: boolean;
}

export interface Order {
  id: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  totalAmount: number;
  status: OrderStatus;
  deliverySlot: string;
  deliveryAddress: {
    label: string; // Home, Work, etc.
    fullAddress: string;
    city: string;
    pincode: string;
  };
  paymentMethod: 'RAZORPAY' | 'STRIPE' | 'NEX_WALLET' | 'COD';
  paymentId: string;
  partner?: DeliveryPartner;
  etaMinutes: number;
  timeline: OrderTimelineStep[];
  carbonSavedKg: number;
  nutritionPointsEarned: number;
}

export interface PantryItem {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  category: CategoryId;
  purchasedDate: string;
  expiryDate: string;
  daysRemaining: number;
  quantityRemainingPercentage: number;
  needsRestock: boolean;
  suggestedRestockDate: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  caloriesPerServing: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  imageUrl: string;
  tags: string[];
  ingredients: {
    productId: string;
    productName: string;
    quantityRequired: string;
    productPrice: number;
  }[];
  instructions: string[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  walletBalance: number;
  rewardPoints: number;
  membershipTier: 'Silver' | 'Gold' | 'NexVIP Platinum';
  dietaryPreferences: string[];
  savedAddresses: {
    id: string;
    type: 'Home' | 'Work' | 'Other';
    address: string;
    city: string;
    isDefault: boolean;
  }[];
  streakDays: number;
}

export interface AdminAnalyticsStats {
  todayRevenue: number;
  monthlyRevenue: number;
  activeOrders: number;
  totalCustomers: number;
  topSellingCategories: { category: string; revenue: number; percentage: number }[];
  revenueTrend: { hour: string; revenue: number; orders: number }[];
  inventoryAlertsCount: number;
  fraudAlertsCount: number;
}
