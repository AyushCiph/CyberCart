import { ArrowUpRight } from 'lucide-react';
import { WEEKLY_REVENUE_SERIES } from '../../data/cybercartData';
import { NavSection, Order, Product, SecurityLog, UserAccount } from '../../types/admin';
import { StatusIndicator } from '../StatusIndicator';

interface OverviewViewProps {
  products: Product[];
  orders: Order[];
  users: UserAccount[];
  securityLogs: SecurityLog[];
  freeDeliveryThreshold: number;
  onNavigate: (section: NavSection) => void;
}

const SYSTEM_MODULES: Array<{
  title: string;
  section: NavSection;
  capabilities: string;
}> = [
  {
    title: 'User Management',
    section: 'users',
    capabilities: 'Registration · Login · Profile · Password Management',
  },
  {
    title: 'Product Management',
    section: 'products',
    capabilities: 'Search · Categories · Details · Reviews · Wishlist',
  },
  {
    title: 'Orders & Cart Rules',
    section: 'orders',
    capabilities: 'Track & Cancel Orders · Coupons · Free Delivery',
  },
  {
    title: 'Play & Win',
    section: 'playwin',
    capabilities: 'Mini Games · Earn Points · Win Coupons · Redeem',
  },
  {
    title: 'Offers & Rewards',
    section: 'coupons',
    capabilities: 'Discount Coupons · Festival Offers · Purchase Rewards',
  },
  {
    title: 'Payment Processing',
    section: 'payments',
    capabilities: 'Payment Selection · Confirmation · Transaction History',
  },
  {
    title: 'Security Architecture',
    section: 'security',
    capabilities: 'Argon2id Hashing · Input Validation · RBAC · Audit Logs',
  },
];

export function OverviewView({
  products,
  orders,
  users,
  securityLogs,
  freeDeliveryThreshold,
  onNavigate,
}: OverviewViewProps) {
  const totalRevenue = orders
    .filter((o) => o.orderStatus !== 'Cancelled')
    .reduce((acc, o) => acc + o.total, 0);
  const activeOrdersCount = orders.filter(
    (o) => o.orderStatus === 'Processing' || o.orderStatus === 'Shipped'
  ).length;
  const activeUsersCount = users.filter((u) => u.status === 'Active').length;
  const unresolvedAlerts = securityLogs.filter((l) => !l.resolved).length;
  const maxWeeklyRevenue = Math.max(...WEEKLY_REVENUE_SERIES.map((d) => d.revenue), 1);

  return (
    <div className="space-y-6">
      {/* Page Intro */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-50 text-balance">
            Storefront Operations Overview
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Monitor order fulfillment, catalog health, rewards engagement, and security posture.
          </p>
        </div>
        <p className="text-xs text-slate-400 font-mono">
          Free Delivery Threshold: ${freeDeliveryThreshold.toFixed(2)}
        </p>
      </div>

      {/* 4-Column KPI Strip */}
      <section aria-label="Key Metrics" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="glass-panel rounded-2xl p-5">
          <p className="text-xs font-medium text-slate-400">Net Order Revenue</p>
          <p className="mt-2 text-2xl font-semibold font-mono text-slate-50">
            ${totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <p className="mt-2 text-xs text-slate-400">
            {orders.filter((o) => o.orderStatus !== 'Cancelled').length} confirmed orders · Active cycle
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <p className="text-xs font-medium text-slate-400">Active Fulfillment</p>
          <p className="mt-2 text-2xl font-semibold font-mono text-slate-50">
            {activeOrdersCount}
          </p>
          <p className="mt-2 text-xs text-slate-400">
            {products.filter((p) => p.stock <= 10).length} low-stock items · {products.length} SKUs
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <p className="text-xs font-medium text-slate-400">Verified Accounts</p>
          <p className="mt-2 text-2xl font-semibold font-mono text-slate-50">
            {activeUsersCount}
          </p>
          <p className="mt-2 text-xs text-slate-400">
            {users.length} total users · Role-based access active
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <p className="text-xs font-medium text-slate-400">Open Security Events</p>
          <p className="mt-2 text-2xl font-semibold font-mono text-slate-50">
            {unresolvedAlerts}
          </p>
          <div className="mt-2">
            {unresolvedAlerts > 0 ? (
              <StatusIndicator label="Review recommended" tone="warning" icon="warning" />
            ) : (
              <StatusIndicator label="All events resolved" tone="success" icon="check" />
            )}
          </div>
        </div>
      </section>

      {/* Main Split: Weekly Revenue Chart + System Module Directory */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Weekly Revenue Bar Chart */}
        <section className="xl:col-span-2 glass-panel rounded-2xl p-6 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <h3 className="text-base font-semibold text-slate-100">Weekly Revenue & Volume</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                7-day gross merchandise value across confirmed checkouts
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('payments')}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 hover:text-sky-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-lg px-2 py-1"
            >
              <span>View Transactions</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-2 sm:gap-4 items-end h-52 pt-4 border-b border-white/[0.08] pb-3">
            {WEEKLY_REVENUE_SERIES.map((point) => {
              const heightPct = Math.round((point.revenue / maxWeeklyRevenue) * 100);
              return (
                <div key={point.day} className="flex flex-col items-center h-full justify-end gap-2 group">
                  <span className="font-mono text-[11px] text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    ${(point.revenue / 1000).toFixed(1)}k
                  </span>
                  <div className="w-full max-w-[44px] flex-1 flex items-end">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className="w-full rounded-t-lg bg-gradient-to-t from-sky-500/35 to-sky-400/80 border border-sky-300/25 transition-opacity group-hover:opacity-95"
                      title={`${point.day}: $${point.revenue.toLocaleString()} (${point.orders} orders)`}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-7 gap-2 sm:gap-4 pt-3 text-center">
            {WEEKLY_REVENUE_SERIES.map((point) => (
              <div key={point.day}>
                <p className="text-xs font-medium text-slate-300">{point.day}</p>
                <p className="font-mono text-[11px] text-slate-500">{point.orders} ord</p>
              </div>
            ))}
          </div>
        </section>

        {/* System Architecture Directory */}
        <section className="glass-panel rounded-2xl p-6">
          <div className="mb-4">
            <h3 className="text-base font-semibold text-slate-100">System Modules</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Direct navigation across CyberCart subsystems
            </p>
          </div>
          <div className="divide-y divide-white/[0.06]">
            {SYSTEM_MODULES.map((mod) => (
              <button
                key={mod.section}
                type="button"
                onClick={() => onNavigate(mod.section)}
                className="w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-white/[0.03] -mx-2 px-2 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-100 truncate">{mod.title}</p>
                  <p className="text-xs text-slate-400 truncate mt-0.5">{mod.capabilities}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Recent Orders Table */}
      <section className="glass-panel rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-slate-100">Recent Orders</h3>
            <p className="text-xs text-slate-400 mt-0.5">Latest customer checkouts and delivery eligibility</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('orders')}
            className="text-xs font-medium text-sky-400 hover:text-sky-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-lg px-2 py-1"
          >
            Manage All Orders
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.06] text-xs font-medium text-slate-400">
                <th className="py-3 px-6">Order ID</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Coupon</th>
                <th className="py-3 px-4">Order Status</th>
                <th className="py-3 px-6 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-sm">
              {orders.slice(0, 4).map((order) => (
                <tr key={order.id} className="hover:bg-white/[0.025] transition-colors">
                  <td className="py-3.5 px-6 font-mono text-slate-200 whitespace-nowrap">{order.id}</td>
                  <td className="py-3.5 px-4">
                    <p className="font-medium text-slate-100">{order.customerName}</p>
                    <p className="text-xs text-slate-400 truncate max-w-[240px]">{order.itemsSummary}</p>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs text-slate-300 whitespace-nowrap">
                    {order.couponCode ?? 'None'}
                  </td>
                  <td className="py-3.5 px-4">
                    {order.orderStatus === 'Delivered' && (
                      <StatusIndicator label="Delivered" tone="success" icon="check" />
                    )}
                    {order.orderStatus === 'Shipped' && (
                      <StatusIndicator label="Shipped" tone="info" icon="truck" />
                    )}
                    {order.orderStatus === 'Processing' && (
                      <StatusIndicator label="Processing" tone="warning" icon="clock" />
                    )}
                    {order.orderStatus === 'Cancelled' && (
                      <StatusIndicator label="Cancelled" tone="danger" icon="cancel" />
                    )}
                  </td>
                  <td className="py-3.5 px-6 text-right font-mono text-slate-100 whitespace-nowrap">
                    ${order.total.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
