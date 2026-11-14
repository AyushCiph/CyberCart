import { useMemo, useState } from 'react';
import { Search, ShoppingBag, X } from 'lucide-react';
import { Order, OrderStatus } from '../../types/admin';
import { StatusIndicator } from '../StatusIndicator';

interface OrdersViewProps {
  orders: Order[];
  freeDeliveryThreshold: number;
  onUpdateOrderStatus: (orderId: string, nextStatus: OrderStatus) => void;
}

const ORDER_FILTERS: Array<'All' | OrderStatus> = [
  'All',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled',
];

export function OrdersView({
  orders,
  freeDeliveryThreshold,
  onUpdateOrderStatus,
}: OrdersViewProps) {
  const [statusFilter, setStatusFilter] = useState<'All' | OrderStatus>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [inspectedOrder, setInspectedOrder] = useState<Order | null>(null);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesStatus = statusFilter === 'All' || order.orderStatus === statusFilter;
      const matchesQuery =
        !q ||
        order.id.toLowerCase().includes(q) ||
        order.customerName.toLowerCase().includes(q) ||
        order.itemsSummary.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [orders, statusFilter, searchQuery]);

  const activeOrder = inspectedOrder
    ? orders.find((o) => o.id === inspectedOrder.id) ?? inspectedOrder
    : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-50">
            Order Management & Fulfillment
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Track orders, verify free delivery eligibility (above ${freeDeliveryThreshold.toFixed(2)}), or process cancellations.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-900/80 border border-white/[0.08] overflow-x-auto">
          {ORDER_FILTERS.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                statusFilter === status
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-400/25'
                  : 'text-slate-400 hover:text-slate-100 border border-transparent'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search order ID, customer, or item..."
          aria-label="Search orders"
          className="glass-input w-full min-h-[42px] pl-10 pr-4 py-2 rounded-xl text-sm text-slate-100 placeholder:text-slate-500"
        />
      </div>

      <section className="glass-panel rounded-2xl overflow-hidden">
        {filteredOrders.length === 0 ? (
          <div className="p-12 text-center">
            <ShoppingBag className="w-10 h-10 text-slate-500 mx-auto mb-3" aria-hidden="true" />
            <p className="text-sm font-medium text-slate-200">No orders match this filter</p>
            <p className="text-xs text-slate-400 mt-1">Try switching status tabs or clearing your search query.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.06] text-xs font-medium text-slate-400">
                  <th className="py-3.5 px-6">Order ID</th>
                  <th className="py-3.5 px-4">Customer & Items</th>
                  <th className="py-3.5 px-4">Delivery Rule</th>
                  <th className="py-3.5 px-4">Payment</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Total</th>
                  <th className="py-3.5 px-6 text-right">Fulfillment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-white/[0.025] transition-colors">
                    <td className="py-3.5 px-6 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setInspectedOrder(order)}
                        className="font-mono text-sky-400 hover:text-sky-300 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
                      >
                        {order.id}
                      </button>
                      <p className="font-mono text-[11px] text-slate-500 mt-0.5">{order.createdAt}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-medium text-slate-100">{order.customerName}</p>
                      <p className="text-xs text-slate-400 truncate max-w-[230px]">{order.itemsSummary}</p>
                    </td>
                    <td className="py-3.5 px-4 text-xs whitespace-nowrap">
                      <span className={order.freeDeliveryEligible ? 'text-emerald-400' : 'text-slate-400'}>
                        {order.freeDeliveryEligible ? 'Free Delivery Applied' : `Standard ($${order.deliveryFee.toFixed(2)})`}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-300 whitespace-nowrap">
                      {order.paymentMethod} · {order.paymentStatus}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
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
                    <td className="py-3.5 px-4 text-right font-mono text-slate-100 whitespace-nowrap">
                      ${order.total.toFixed(2)}
                    </td>
                    <td className="py-3.5 px-6 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        {order.orderStatus === 'Processing' && (
                          <button
                            type="button"
                            onClick={() => onUpdateOrderStatus(order.id, 'Shipped')}
                            className="min-h-[32px] px-2.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/25 text-xs font-medium text-sky-300 transition-colors"
                          >
                            Mark Shipped
                          </button>
                        )}
                        {order.orderStatus === 'Shipped' && (
                          <button
                            type="button"
                            onClick={() => onUpdateOrderStatus(order.id, 'Delivered')}
                            className="min-h-[32px] px-2.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/25 text-xs font-medium text-emerald-300 transition-colors"
                          >
                            Mark Delivered
                          </button>
                        )}
                        {(order.orderStatus === 'Processing' || order.orderStatus === 'Shipped') && (
                          <button
                            type="button"
                            onClick={() => onUpdateOrderStatus(order.id, 'Cancelled')}
                            className="min-h-[32px] px-2.5 rounded-lg border border-white/10 hover:bg-rose-500/15 hover:text-rose-300 text-xs font-medium text-slate-400 transition-colors"
                          >
                            Cancel
                          </button>
                        )}
                        {(order.orderStatus === 'Delivered' || order.orderStatus === 'Cancelled') && (
                          <button
                            type="button"
                            onClick={() => setInspectedOrder(order)}
                            className="min-h-[32px] px-2.5 rounded-lg border border-white/10 hover:bg-white/[0.08] text-xs font-medium text-slate-300 transition-colors"
                          >
                            Details
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Order Tracking & Cart Breakdown Drawer */}
      {activeOrder && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Order breakdown"
        >
          <div className="glass-sidebar w-full max-w-md h-full p-6 overflow-y-auto flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                <div>
                  <p className="font-mono text-xs text-sky-400">{activeOrder.id}</p>
                  <h3 className="text-lg font-semibold text-slate-100">Order & Cart Breakdown</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectedOrder(null)}
                  aria-label="Close order details"
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-100 hover:bg-white/[0.08]"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 space-y-5 text-sm">
                <div>
                  <p className="text-xs text-slate-400">Customer</p>
                  <p className="font-medium text-slate-100 mt-0.5">{activeOrder.customerName}</p>
                  <p className="text-xs text-slate-400">{activeOrder.customerEmail}</p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">Items ({activeOrder.itemsCount})</p>
                  <p className="text-slate-200 mt-0.5">{activeOrder.itemsSummary}</p>
                </div>

                <div className="pt-4 border-t border-white/[0.08] space-y-2.5 font-mono text-xs">
                  <div className="flex justify-between text-slate-300">
                    <span>Subtotal</span>
                    <span>${activeOrder.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Coupon ({activeOrder.couponCode ?? 'None'})</span>
                    <span className="text-emerald-400">-${activeOrder.discountAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Delivery Fee</span>
                    <span>
                      {activeOrder.freeDeliveryEligible
                        ? '$0.00 (Free Eligible)'
                        : `$${activeOrder.deliveryFee.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-semibold text-slate-100 pt-2 border-t border-white/[0.08]">
                    <span>Total Charged</span>
                    <span>${activeOrder.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setInspectedOrder(null)}
              className="mt-6 w-full min-h-[42px] rounded-xl bg-white/[0.08] hover:bg-white/[0.12] text-sm font-medium text-slate-100 transition-colors"
            >
              Close Order Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
