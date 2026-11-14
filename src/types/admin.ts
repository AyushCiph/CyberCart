export type NavSection =
  | 'overview'
  | 'products'
  | 'orders'
  | 'users'
  | 'coupons'
  | 'playwin'
  | 'payments'
  | 'security';

export type ProductCategory = 'Audio' | 'Peripherals' | 'Wearables' | 'Accessories';

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: ProductCategory;
  price: number;
  stock: number;
  rating: number;
  reviewCount: number;
  wishlistCount: number;
  image: string;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
  description: string;
}

export type OrderStatus = 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
export type PaymentStatus = 'Confirmed' | 'Pending' | 'Refunded' | 'Failed';

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  itemsCount: number;
  itemsSummary: string;
  subtotal: number;
  couponCode: string | null;
  discountAmount: number;
  deliveryFee: number;
  freeDeliveryEligible: boolean;
  total: number;
  paymentMethod: 'Card' | 'Digital Wallet' | 'Instant Bank' | 'Cash on Delivery';
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  createdAt: string;
}

export type UserRole = 'Customer' | 'Moderator' | 'Admin';

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  registeredAt: string;
  lastLogin: string;
  passwordPolicy: 'Argon2id Verified' | 'Reset Required';
  activeSessions: number;
  ordersCount: number;
  totalSpent: number;
  status: 'Active' | 'Locked' | 'Suspended';
}

export interface CouponOffer {
  id: string;
  code: string;
  title: string;
  offerType: 'Discount Coupon' | 'Festival Offer' | 'Purchase Reward' | 'Play & Win';
  discountDisplay: string;
  minOrderAmount: number;
  usageCount: number;
  usageLimit: number;
  validUntil: string;
  active: boolean;
}

export interface PlayWinCampaign {
  id: string;
  gameName: string;
  mechanic: string;
  pointsPerPlay: number;
  rewardTier: string;
  pointsToRedeem: number;
  redemptions: number;
  active: boolean;
}

export interface PaymentMethodConfig {
  id: string;
  name: 'Card' | 'Digital Wallet' | 'Instant Bank' | 'Cash on Delivery';
  provider: string;
  processingFee: string;
  settlementTime: string;
  enabled: boolean;
}

export interface PaymentTransaction {
  id: string;
  orderId: string;
  customerName: string;
  method: string;
  amount: number;
  status: PaymentStatus;
  timestamp: string;
  reference: string;
}

export type LogSeverity = 'Info' | 'Warning' | 'Critical';

export interface SecurityLog {
  id: string;
  category:
    | 'Login Protection'
    | 'Session Management'
    | 'Role-Based Access'
    | 'Input Validation'
    | 'Password Hashing';
  actor: string;
  ipAddress: string;
  detail: string;
  severity: LogSeverity;
  timestamp: string;
  resolved: boolean;
}
