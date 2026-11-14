import React, { useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, ShieldCheck, ShoppingBag, Trash2, X } from 'lucide-react';
import { SecurityOffering } from '../../data/securityStoreData';

export interface CartItem {
  offering: SecurityOffering;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onCompleteOrder: (payload: {
    customerName: string;
    customerEmail: string;
    organization: string;
    couponCode: string | null;
    discountAmount: number;
    subtotal: number;
    total: number;
    itemsSummary: string;
    itemsCount: number;
  }) => string;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCompleteOrder,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoMessage, setPromoMessage] = useState<string | null>(null);
  const [ethicalAccepted, setEthicalAccepted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.offering.price * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const discountRate = appliedPromo === 'CYBER10' ? 0.1 : 0;
  const discountAmount = Math.round(subtotal * discountRate * 100) / 100;
  const total = Math.max(0, subtotal - discountAmount);

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (code === 'CYBER10') {
      setAppliedPromo('CYBER10');
      setPromoMessage('10% enterprise discount applied.');
    } else {
      setAppliedPromo(null);
      setPromoMessage('Code not recognized. Try CYBER10 for 10% enterprise discount.');
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!customerName.trim() || !customerEmail.includes('@') || !organization.trim()) {
      setFormError('Please enter your full name, valid work email, and organization.');
      return;
    }

    if (!ethicalAccepted) {
      setFormError(
        'You must confirm the Authorized & Ethical Use agreement before purchasing security tools.'
      );
      return;
    }

    const itemsSummary = items
      .map((i) => `${i.offering.name}${i.quantity > 1 ? ` (x${i.quantity})` : ''}`)
      .join(', ');

    const orderId = onCompleteOrder({
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      organization: organization.trim(),
      couponCode: appliedPromo,
      discountAmount,
      subtotal,
      total,
      itemsSummary,
      itemsCount: totalCount,
    });

    setConfirmedOrderId(orderId);
  };

  const handleResetReceipt = () => {
    setConfirmedOrderId(null);
    setEthicalAccepted(false);
    setAppliedPromo(null);
    setPromoInput('');
    setPromoMessage(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart and license checkout"
    >
      <div className="glass-sidebar w-full max-w-md h-full flex flex-col">
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-blue-400" aria-hidden="true" />
            <h2 className="text-base font-semibold text-slate-50">
              Procurement Cart ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.08]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Confirmed Receipt State */}
        {confirmedOrderId ? (
          <div className="flex-1 p-6 flex flex-col justify-center items-center text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-xs text-emerald-400">{confirmedOrderId}</p>
              <h3 className="text-xl font-semibold text-slate-50 mt-1">
                Order Confirmed
              </h3>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                License provisioning and onboarding instructions have been queued for{' '}
                <span className="text-white font-medium">{customerEmail}</span> ({organization}).
              </p>
            </div>
            <div className="w-full rounded-xl bg-slate-900/75 border border-white/[0.08] p-4 text-left text-xs space-y-1.5">
              <p className="text-slate-400">Compliance Status</p>
              <p className="text-emerald-400 font-medium">
                Authorized & Ethical Use Attestation Recorded
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetReceipt}
              className="w-full min-h-[44px] rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors"
            >
              Return to Storefront
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex-1 p-8 flex flex-col items-center justify-center text-center">
            <ShoppingBag className="w-10 h-10 text-slate-500 mb-3" aria-hidden="true" />
            <p className="text-sm font-medium text-slate-200">Your procurement cart is empty</p>
            <p className="text-xs text-slate-400 mt-1 max-w-xs">
              Select defensive software licenses, hardware FIDO2 keys, or authorized security audits to proceed.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 min-h-[40px] px-4 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-xs font-medium text-slate-100 transition-colors"
            >
              Browse Security Tools
            </button>
          </div>
        ) : (
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col min-h-0">
            {/* Cart Items & Checkout Form */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <ul className="divide-y divide-white/[0.08]">
                {items.map(({ offering, quantity }) => (
                  <li key={offering.id} className="py-3.5 first:pt-0 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-100 truncate">{offering.name}</p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {offering.deliveryFormat} · <span className="font-mono">${offering.price}</span>
                      </p>
                      <div className="mt-2.5 inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(offering.id, -1)}
                          aria-label={`Decrease quantity for ${offering.name}`}
                          className="w-7 h-7 rounded-lg border border-white/10 hover:bg-white/[0.08] flex items-center justify-center text-slate-300"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="font-mono text-xs text-slate-100 w-6 text-center">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(offering.id, 1)}
                          aria-label={`Increase quantity for ${offering.name}`}
                          className="w-7 h-7 rounded-lg border border-white/10 hover:bg-white/[0.08] flex items-center justify-center text-slate-300"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    <div className="text-right shrink-0 space-y-2">
                      <p className="font-mono text-sm font-semibold text-slate-100">
                        ${(offering.price * quantity).toLocaleString()}
                      </p>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(offering.id)}
                        aria-label={`Remove ${offering.name}`}
                        className="text-slate-500 hover:text-rose-400 transition-colors p-1"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Promo Code */}
              <div className="pt-4 border-t border-white/[0.08]">
                <label htmlFor="promo-code" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Enterprise Promo Code (Optional)
                </label>
                <div className="flex gap-2">
                  <input
                    id="promo-code"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="e.g. CYBER10"
                    className="glass-input flex-1 min-h-[38px] px-3 py-1.5 rounded-xl font-mono text-xs text-slate-100"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="min-h-[38px] px-3.5 rounded-xl border border-white/15 hover:bg-white/[0.08] text-xs font-medium text-slate-200 transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {promoMessage && (
                  <p className={`text-xs mt-1.5 ${appliedPromo ? 'text-emerald-400' : 'text-slate-400'}`}>
                    {promoMessage}
                  </p>
                )}
              </div>

              {/* Purchaser Verification Details */}
              <div className="pt-4 border-t border-white/[0.08] space-y-3">
                <p className="text-xs font-semibold text-slate-200">Authorized Purchaser Details</p>
                <div>
                  <label htmlFor="chk-name" className="block text-xs text-slate-400 mb-1">
                    Full Name
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="glass-input w-full min-h-[38px] px-3 py-1.5 rounded-xl text-sm text-slate-100"
                  />
                </div>
                <div>
                  <label htmlFor="chk-email" className="block text-xs text-slate-400 mb-1">
                    Corporate Email
                  </label>
                  <input
                    id="chk-email"
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="alex.morgan@company.com"
                    className="glass-input w-full min-h-[38px] px-3 py-1.5 rounded-xl text-sm text-slate-100"
                  />
                </div>
                <div>
                  <label htmlFor="chk-org" className="block text-xs text-slate-400 mb-1">
                    Organization Name
                  </label>
                  <input
                    id="chk-org"
                    type="text"
                    required
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Meridian Systems Inc."
                    className="glass-input w-full min-h-[38px] px-3 py-1.5 rounded-xl text-sm text-slate-100"
                  />
                </div>
              </div>

              {/* Mandatory Ethical & Legal Use Attestation */}
              <label className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-900/80 border border-white/[0.08] cursor-pointer">
                <input
                  type="checkbox"
                  checked={ethicalAccepted}
                  onChange={(e) => setEthicalAccepted(e.target.checked)}
                  className="mt-0.5 rounded border-slate-600 bg-slate-950 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-xs text-slate-300 leading-relaxed">
                  I confirm all purchased CyberCart tools and services will be used strictly for{' '}
                  <strong className="text-slate-100 font-medium">
                    authorized, legal security testing and defensive operations
                  </strong>{' '}
                  on systems owned or explicitly authorized in writing.
                </span>
              </label>

              {formError && (
                <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-xl px-3 py-2.5">
                  {formError}
                </p>
              )}
            </div>

            {/* Totals & Submit */}
            <div className="p-6 border-t border-white/[0.08] bg-slate-950/60 space-y-4 shrink-0">
              <div className="space-y-1.5 text-xs font-mono">
                <div className="flex justify-between text-slate-400">
                  <span>Subtotal</span>
                  <span>${subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount ({appliedPromo})</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-400">
                  <span>Delivery / Provisioning</span>
                  <span className="text-emerald-400">Free</span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-white pt-2 border-t border-white/[0.08]">
                  <span>Total</span>
                  <span>${total.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full min-h-[44px] rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Complete Authorized Order</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
