import React, { useState } from 'react';
import { Truck, X } from 'lucide-react';
import { CouponOffer } from '../../types/admin';
import { StatusIndicator } from '../StatusIndicator';

interface CouponsOffersViewProps {
  coupons: CouponOffer[];
  freeDeliveryThreshold: number;
  onUpdateFreeDeliveryThreshold: (amount: number) => void;
  onToggleCoupon: (id: string) => void;
  isCreateModalOpen: boolean;
  onCloseCreateModal: () => void;
  onCreateCoupon: (coupon: Omit<CouponOffer, 'id' | 'usageCount'>) => void;
}

export function CouponsOffersView({
  coupons,
  freeDeliveryThreshold,
  onUpdateFreeDeliveryThreshold,
  onToggleCoupon,
  isCreateModalOpen,
  onCloseCreateModal,
  onCreateCoupon,
}: CouponsOffersViewProps) {
  const [thresholdInput, setThresholdInput] = useState(String(freeDeliveryThreshold));
  const [code, setCode] = useState('');
  const [title, setTitle] = useState('');
  const [offerType, setOfferType] = useState<CouponOffer['offerType']>('Discount Coupon');
  const [discountDisplay, setDiscountDisplay] = useState('15% off');
  const [minOrderAmount, setMinOrderAmount] = useState('100');
  const [usageLimit, setUsageLimit] = useState('250');
  const [validUntil, setValidUntil] = useState('2026-12-31');

  const handleSaveThreshold = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Math.max(0, Number(thresholdInput) || 0);
    onUpdateFreeDeliveryThreshold(numeric);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || !title.trim()) return;
    onCreateCoupon({
      code: code.trim().toUpperCase(),
      title: title.trim(),
      offerType,
      discountDisplay: discountDisplay.trim(),
      minOrderAmount: Math.max(0, Number(minOrderAmount) || 0),
      usageLimit: Math.max(1, Number(usageLimit) || 100),
      validUntil,
      active: true,
    });
    setCode('');
    setTitle('');
    onCloseCreateModal();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-50">
          Coupons, Festival Offers & Delivery Rules
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Configure discount coupons, festival promotions, purchase-based rewards, and free delivery minimums.
        </p>
      </div>

      {/* Free Delivery Above Minimum Amount Rule */}
      <section className="glass-panel rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/25 flex items-center justify-center text-sky-400 shrink-0">
            <Truck className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-100">Free Delivery Minimum Threshold</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Shopping carts meeting or exceeding this subtotal automatically qualify for free shipping.
            </p>
          </div>
        </div>

        <form onSubmit={handleSaveThreshold} className="flex items-center gap-2.5 shrink-0">
          <label htmlFor="free-delivery-input" className="sr-only">
            Free delivery minimum amount
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 font-mono text-sm text-slate-400">$</span>
            <input
              id="free-delivery-input"
              type="number"
              min="0"
              step="5"
              value={thresholdInput}
              onChange={(e) => setThresholdInput(e.target.value)}
              className="glass-input w-28 min-h-[40px] pl-7 pr-3 py-1.5 rounded-xl font-mono text-sm text-slate-100"
            />
          </div>
          <button
            type="submit"
            className="min-h-[40px] px-4 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-xs font-medium text-slate-100 transition-colors whitespace-nowrap shrink-0"
          >
            Update Rule
          </button>
        </form>
      </section>

      {/* Coupons & Offers Table */}
      <section className="glass-panel rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/[0.08]">
          <h3 className="text-base font-semibold text-slate-100">Active & Scheduled Campaigns</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.06] text-xs font-medium text-slate-400">
                <th className="py-3.5 px-6">Coupon Code</th>
                <th className="py-3.5 px-4">Campaign & Type</th>
                <th className="py-3.5 px-4">Benefit</th>
                <th className="py-3.5 px-4">Usage</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-6 text-right">Toggle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-sm">
              {coupons.map((coupon) => (
                <tr key={coupon.id} className="hover:bg-white/[0.025] transition-colors">
                  <td className="py-3.5 px-6 font-mono font-semibold text-sky-400 whitespace-nowrap">
                    {coupon.code}
                  </td>
                  <td className="py-3.5 px-4">
                    <p className="font-medium text-slate-100">{coupon.title}</p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {coupon.offerType} · Min ${coupon.minOrderAmount} · Ends {coupon.validUntil}
                    </p>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-slate-200 whitespace-nowrap">
                    {coupon.discountDisplay}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs text-slate-300 whitespace-nowrap">
                    {coupon.usageCount} / {coupon.usageLimit}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {coupon.active ? (
                      <StatusIndicator label="Active" tone="success" icon="check" />
                    ) : (
                      <StatusIndicator label="Paused" tone="neutral" icon="clock" />
                    )}
                  </td>
                  <td className="py-3.5 px-6 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onToggleCoupon(coupon.id)}
                      className="min-h-[32px] px-3 rounded-lg border border-white/10 hover:bg-white/[0.08] text-xs font-medium text-slate-200 transition-colors"
                    >
                      {coupon.active ? 'Pause' : 'Enable'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Create Coupon Modal */}
      {isCreateModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="create-coupon-title"
        >
          <div className="glass-panel w-full max-w-lg rounded-2xl p-6 relative">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
              <h3 id="create-coupon-title" className="text-lg font-semibold text-slate-100">
                Create Coupon or Offer
              </h3>
              <button
                type="button"
                onClick={onCloseCreateModal}
                aria-label="Close modal"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-100 hover:bg-white/[0.06]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cpn-code" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Coupon Code
                  </label>
                  <input
                    id="cpn-code"
                    type="text"
                    required
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="e.g. CYBER20"
                    className="glass-input w-full min-h-[40px] px-3 py-2 rounded-xl text-sm font-mono text-slate-100"
                  />
                </div>
                <div>
                  <label htmlFor="cpn-type" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Offer Type
                  </label>
                  <select
                    id="cpn-type"
                    value={offerType}
                    onChange={(e) => setOfferType(e.target.value as CouponOffer['offerType'])}
                    className="glass-input w-full min-h-[40px] px-3 py-2 rounded-xl text-sm text-slate-100"
                  >
                    <option value="Discount Coupon">Discount Coupon</option>
                    <option value="Festival Offer">Festival Offer</option>
                    <option value="Purchase Reward">Purchase Reward</option>
                    <option value="Play & Win">Play & Win</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="cpn-title" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Campaign Title
                </label>
                <input
                  id="cpn-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Winter Hardware Event"
                  className="glass-input w-full min-h-[40px] px-3 py-2 rounded-xl text-sm text-slate-100"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="cpn-discount" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Discount Value
                  </label>
                  <input
                    id="cpn-discount"
                    type="text"
                    required
                    value={discountDisplay}
                    onChange={(e) => setDiscountDisplay(e.target.value)}
                    className="glass-input w-full min-h-[40px] px-3 py-2 rounded-xl text-sm font-mono text-slate-100"
                  />
                </div>
                <div>
                  <label htmlFor="cpn-min" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Min Order ($)
                  </label>
                  <input
                    id="cpn-min"
                    type="number"
                    min="0"
                    value={minOrderAmount}
                    onChange={(e) => setMinOrderAmount(e.target.value)}
                    className="glass-input w-full min-h-[40px] px-3 py-2 rounded-xl text-sm font-mono text-slate-100"
                  />
                </div>
                <div>
                  <label htmlFor="cpn-limit" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Usage Limit
                  </label>
                  <input
                    id="cpn-limit"
                    type="number"
                    min="1"
                    value={usageLimit}
                    onChange={(e) => setUsageLimit(e.target.value)}
                    className="glass-input w-full min-h-[40px] px-3 py-2 rounded-xl text-sm font-mono text-slate-100"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="cpn-date" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Valid Until
                </label>
                <input
                  id="cpn-date"
                  type="date"
                  value={validUntil}
                  onChange={(e) => setValidUntil(e.target.value)}
                  className="glass-input w-full min-h-[40px] px-3 py-2 rounded-xl text-sm font-mono text-slate-100"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onCloseCreateModal}
                  className="min-h-[40px] px-4 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-slate-100 hover:bg-white/[0.06]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[40px] px-5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm transition-colors"
                >
                  Publish Coupon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
