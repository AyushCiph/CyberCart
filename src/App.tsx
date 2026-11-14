import { useState } from 'react';
import { AdminAuthModal } from './components/AdminAuthModal';
import { GlassLayout } from './components/GlassLayout';
import { CartDrawer, CartItem } from './components/store/CartDrawer';
import { ProductDetailModal } from './components/store/ProductDetailModal';
import { StoreHeader } from './components/store/StoreHeader';
import { StorefrontView } from './components/store/StorefrontView';
import { CouponsOffersView } from './components/views/CouponsOffersView';
import { OrdersView } from './components/views/OrdersView';
import { OverviewView } from './components/views/OverviewView';
import { PaymentsView } from './components/views/PaymentsView';
import { PlayWinView } from './components/views/PlayWinView';
import { ProductsView } from './components/views/ProductsView';
import { SecurityLogsView } from './components/views/SecurityLogsView';
import { UsersView } from './components/views/UsersView';
import {
  INITIAL_COUPONS,
  INITIAL_ORDERS,
  INITIAL_PAYMENT_METHODS,
  INITIAL_PLAYWIN,
  INITIAL_PRODUCTS,
  INITIAL_SECURITY_LOGS,
  INITIAL_TRANSACTIONS,
  INITIAL_USERS,
} from './data/cybercartData';
import { SecurityOffering } from './data/securityStoreData';
import {
  CouponOffer,
  NavSection,
  Order,
  OrderStatus,
  PaymentMethodConfig,
  PlayWinCampaign,
  Product,
  SecurityLog,
  UserAccount,
  UserRole,
} from './types/admin';

export default function App() {
  const [viewMode, setViewMode] = useState<'storefront' | 'admin'>('storefront');
  const [activeSection, setActiveSection] = useState<NavSection>('overview');

  // Storefront Cart & Modal State
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [inspectedOffering, setInspectedOffering] = useState<SecurityOffering | null>(null);

  // Admin System States
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [users, setUsers] = useState<UserAccount[]>(INITIAL_USERS);
  const [coupons, setCoupons] = useState<CouponOffer[]>(INITIAL_COUPONS);
  const [playWinCampaigns, setPlayWinCampaigns] = useState<PlayWinCampaign[]>(INITIAL_PLAYWIN);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodConfig[]>(INITIAL_PAYMENT_METHODS);
  const [transactions] = useState(INITIAL_TRANSACTIONS);
  const [securityLogs, setSecurityLogs] = useState<SecurityLog[]>(INITIAL_SECURITY_LOGS);
  const [freeDeliveryThreshold, setFreeDeliveryThreshold] = useState<number>(100);

  // Admin Modals & Toast Feedback
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [isCreateCouponOpen, setIsCreateCouponOpen] = useState(false);
  const [isAdminAuthOpen, setIsAdminAuthOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 3200);
  };

  // Storefront Cart Handlers
  const handleAddToCart = (offering: SecurityOffering) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.offering.id === offering.id);
      if (existing) {
        return prev.map((i) =>
          i.offering.id === offering.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { offering, quantity: 1 }];
    });
    setIsCartOpen(true);
    showToast(`Added ${offering.name} to cart.`);
  };

  const handleUpdateCartQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.offering.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.offering.id !== id));
  };

  const handleCompleteStoreOrder = (payload: {
    customerName: string;
    customerEmail: string;
    organization: string;
    couponCode: string | null;
    discountAmount: number;
    subtotal: number;
    total: number;
    itemsSummary: string;
    itemsCount: number;
  }): string => {
    const orderId = `CC-${Math.floor(10420 + Math.random() * 89000)}`;
    const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
    const newOrder: Order = {
      id: orderId,
      customerName: `${payload.customerName} (${payload.organization})`,
      customerEmail: payload.customerEmail,
      itemsCount: payload.itemsCount,
      itemsSummary: payload.itemsSummary,
      subtotal: payload.subtotal,
      couponCode: payload.couponCode,
      discountAmount: payload.discountAmount,
      deliveryFee: 0,
      freeDeliveryEligible: true,
      total: payload.total,
      paymentMethod: 'Card',
      paymentStatus: 'Confirmed',
      orderStatus: 'Processing',
      createdAt: now,
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
    return orderId;
  };

  // Product Handlers
  const handleAddProduct = (
    item: Omit<Product, 'id' | 'status' | 'rating' | 'reviewCount' | 'wishlistCount'>
  ) => {
    const status: Product['status'] =
      item.stock === 0 ? 'Out of Stock' : item.stock <= 10 ? 'Low Stock' : 'In Stock';
    const next: Product = {
      ...item,
      id: `prod-${Date.now()}`,
      status,
      rating: 5.0,
      reviewCount: 0,
      wishlistCount: 0,
    };
    setProducts((prev) => [next, ...prev]);
    showToast(`Added ${next.name} (${next.sku}) to catalog.`);
  };

  const handleAdjustStock = (id: string, delta: number) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const nextStock = Math.max(0, p.stock + delta);
        const nextStatus: Product['status'] =
          nextStock === 0 ? 'Out of Stock' : nextStock <= 10 ? 'Low Stock' : 'In Stock';
        return { ...p, stock: nextStock, status: nextStatus };
      })
    );
  };

  // Order Handlers
  const handleUpdateOrderStatus = (orderId: string, nextStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              orderStatus: nextStatus,
              paymentStatus: nextStatus === 'Cancelled' ? 'Refunded' : o.paymentStatus,
            }
          : o
      )
    );
    showToast(`Order ${orderId} updated to ${nextStatus}.`);
  };

  // User Handlers
  const handleChangeUserRole = (userId: string, role: UserRole) => {
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, role } : u)));
    showToast(`Updated role permissions for ${userId} to ${role}.`);
  };

  const handleToggleUserStatus = (userId: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId
          ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' }
          : u
      )
    );
  };

  const handleRevokeSessions = (userId: string) => {
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, activeSessions: 0 } : u)));
    showToast(`All active sessions revoked for ${userId}.`);
  };

  // Coupons & Delivery Rules
  const handleToggleCoupon = (id: string) => {
    setCoupons((prev) => prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c)));
  };

  const handleCreateCoupon = (coupon: Omit<CouponOffer, 'id' | 'usageCount'>) => {
    const next: CouponOffer = {
      ...coupon,
      id: `CPN-${Math.floor(10 + Math.random() * 89)}`,
      usageCount: 0,
    };
    setCoupons((prev) => [next, ...prev]);
    showToast(`Published coupon ${next.code}.`);
  };

  // Play & Win
  const handleToggleCampaign = (id: string) => {
    setPlayWinCampaigns((prev) =>
      prev.map((g) => (g.id === id ? { ...g, active: !g.active } : g))
    );
  };

  const handleAdjustPlayWinPoints = (id: string, delta: number) => {
    setPlayWinCampaigns((prev) =>
      prev.map((g) =>
        g.id === id ? { ...g, pointsPerPlay: Math.max(5, g.pointsPerPlay + delta) } : g
      )
    );
  };

  // Payments
  const handleTogglePaymentMethod = (id: string) => {
    setPaymentMethods((prev) =>
      prev.map((m) => (m.id === id ? { ...m, enabled: !m.enabled } : m))
    );
  };

  // Security Logs
  const handleResolveLog = (id: string) => {
    setSecurityLogs((prev) => prev.map((l) => (l.id === id ? { ...l, resolved: true } : l)));
    showToast(`Security event ${id} acknowledged.`);
  };

  const handleExportAuditLogs = () => {
    const dataStr =
      'data:text/json;charset=utf-8,' +
      encodeURIComponent(JSON.stringify(securityLogs, null, 2));
    const link = document.createElement('a');
    link.href = dataStr;
    link.download = 'cybercart-security-audit.json';
    link.click();
    showToast('Security audit log exported.');
  };

  const handleAdminUnlockSuccess = (email: string) => {
    const now = new Date().toISOString().slice(0, 19).replace('T', ' ');
    setSecurityLogs((prev) => [
      {
        id: `SEC-${Math.floor(706 + Math.random() * 200)}`,
        category: 'Session Management',
        actor: email,
        ipAddress: '10.42.1.4',
        detail: 'Admin session re-verified successfully via RBAC console guard.',
        severity: 'Info',
        timestamp: now,
        resolved: true,
      },
      ...prev,
    ]);
    showToast('Admin session verified.');
  };

  const handleAdminFailedAttempt = (email: string, remaining: number) => {
    const now = new Date().toISOString().slice(0, 19).replace('T', ' ');
    setSecurityLogs((prev) => [
      {
        id: `SEC-${Math.floor(706 + Math.random() * 200)}`,
        category: 'Login Protection',
        actor: email,
        ipAddress: '10.42.1.4',
        detail: `Failed admin verification attempt recorded (${remaining} attempts remaining).`,
        severity: remaining <= 1 ? 'Critical' : 'Warning',
        timestamp: now,
        resolved: false,
      },
      ...prev,
    ]);
  };

  const getPrimaryActionConfig = (): { label: string; handler: () => void } => {
    switch (activeSection) {
      case 'products':
        return { label: 'Add Product', handler: () => setIsAddProductOpen(true) };
      case 'coupons':
        return { label: 'Create Coupon', handler: () => setIsCreateCouponOpen(true) };
      case 'security':
        return { label: 'Export Audit', handler: handleExportAuditLogs };
      case 'orders':
        return { label: 'Manage Catalog', handler: () => setActiveSection('products') };
      default:
        return {
          label: 'Add Product',
          handler: () => {
            setActiveSection('products');
            setIsAddProductOpen(true);
          },
        };
    }
  };

  const primaryAction = getPrimaryActionConfig();
  const unresolvedAlertCount = securityLogs.filter((l) => !l.resolved).length;
  const totalCartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <>
      {viewMode === 'storefront' ? (
        <div className="min-h-screen flex flex-col">
          <StoreHeader cartCount={totalCartCount} onOpenCart={() => setIsCartOpen(true)} />
          <StorefrontView
            onAddToCart={handleAddToCart}
            onInspectProduct={(offering) => setInspectedOffering(offering)}
            onOpenAdminConsole={() => {
              setViewMode('admin');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />

          <ProductDetailModal
            offering={inspectedOffering}
            onClose={() => setInspectedOffering(null)}
            onAddToCart={handleAddToCart}
          />

          <CartDrawer
            isOpen={isCartOpen}
            items={cartItems}
            onClose={() => setIsCartOpen(false)}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveCartItem}
            onCompleteOrder={handleCompleteStoreOrder}
          />
        </div>
      ) : (
        <GlassLayout
          activeSection={activeSection}
          onSelectSection={setActiveSection}
          primaryActionLabel={primaryAction.label}
          onPrimaryAction={primaryAction.handler}
          onOpenAdminAuth={() => setIsAdminAuthOpen(true)}
          onBackToStorefront={() => {
            setViewMode('storefront');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          unresolvedAlertCount={unresolvedAlertCount}
        >
          {activeSection === 'overview' && (
            <OverviewView
              products={products}
              orders={orders}
              users={users}
              securityLogs={securityLogs}
              freeDeliveryThreshold={freeDeliveryThreshold}
              onNavigate={setActiveSection}
            />
          )}

          {activeSection === 'products' && (
            <ProductsView
              products={products}
              isAddModalOpen={isAddProductOpen}
              onCloseAddModal={() => setIsAddProductOpen(false)}
              onAddProduct={handleAddProduct}
              onAdjustStock={handleAdjustStock}
            />
          )}

          {activeSection === 'orders' && (
            <OrdersView
              orders={orders}
              freeDeliveryThreshold={freeDeliveryThreshold}
              onUpdateOrderStatus={handleUpdateOrderStatus}
            />
          )}

          {activeSection === 'users' && (
            <UsersView
              users={users}
              onChangeRole={handleChangeUserRole}
              onToggleUserStatus={handleToggleUserStatus}
              onRevokeSessions={handleRevokeSessions}
            />
          )}

          {activeSection === 'coupons' && (
            <CouponsOffersView
              coupons={coupons}
              freeDeliveryThreshold={freeDeliveryThreshold}
              onUpdateFreeDeliveryThreshold={(amount) => {
                setFreeDeliveryThreshold(amount);
                showToast(`Free delivery threshold updated to $${amount.toFixed(2)}.`);
              }}
              onToggleCoupon={handleToggleCoupon}
              isCreateModalOpen={isCreateCouponOpen}
              onCloseCreateModal={() => setIsCreateCouponOpen(false)}
              onCreateCoupon={handleCreateCoupon}
            />
          )}

          {activeSection === 'playwin' && (
            <PlayWinView
              campaigns={playWinCampaigns}
              onToggleCampaign={handleToggleCampaign}
              onAdjustPoints={handleAdjustPlayWinPoints}
            />
          )}

          {activeSection === 'payments' && (
            <PaymentsView
              methods={paymentMethods}
              transactions={transactions}
              onToggleMethod={handleTogglePaymentMethod}
            />
          )}

          {activeSection === 'security' && (
            <SecurityLogsView logs={securityLogs} onResolveLog={handleResolveLog} />
          )}
        </GlassLayout>
      )}

      <AdminAuthModal
        isOpen={isAdminAuthOpen}
        onClose={() => setIsAdminAuthOpen(false)}
        onUnlockSuccess={handleAdminUnlockSuccess}
        onFailedAttempt={handleAdminFailedAttempt}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 glass-panel rounded-xl px-4 py-3 text-xs font-medium text-slate-100 border border-blue-400/30 shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </>
  );
}
