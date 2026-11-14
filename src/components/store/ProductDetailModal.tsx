import { useEffect } from 'react';
import { Check, ShieldCheck, X } from 'lucide-react';
import { SecurityOffering } from '../../data/securityStoreData';

interface ProductDetailModalProps {
  offering: SecurityOffering | null;
  onClose: () => void;
  onAddToCart: (offering: SecurityOffering) => void;
}

export function ProductDetailModal({
  offering,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && offering) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [offering, onClose]);

  if (!offering) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
    >
      <div className="navy-card w-full max-w-3xl rounded-2xl overflow-hidden max-h-[92vh] flex flex-col">
        <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <p className="font-mono text-xs text-blue-400">
              {offering.sku} · {offering.category} · {offering.deliveryFormat}
            </p>
            <h2 id="pdp-modal-title" className="text-lg font-semibold text-slate-50 truncate mt-0.5">
              {offering.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-900 border border-white/[0.08]">
              <img
                src={offering.image}
                alt={offering.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="rounded-xl bg-slate-900/70 border border-white/[0.08] p-4 space-y-2">
              <p className="text-xs font-medium text-slate-300 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>Compliance & Verification Standards</span>
              </p>
              <p className="text-xs text-slate-400">
                {offering.complianceStandards.join(' · ')}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div>
                <p className="text-sm text-slate-300 leading-relaxed">{offering.shortDescription}</p>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-slate-200 mb-2">Included Capabilities</h3>
                <ul className="space-y-2">
                  {offering.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-white/[0.08]">
                <h3 className="text-xs font-semibold text-slate-200 mb-2.5">Technical Specifications</h3>
                <dl className="space-y-2 text-xs">
                  {offering.specs.map((spec) => (
                    <div key={spec.label} className="flex justify-between gap-4">
                      <dt className="text-slate-400">{spec.label}</dt>
                      <dd className="text-slate-100 text-right font-medium">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-slate-400">Standard License Price</p>
                <p className="text-2xl font-semibold font-mono text-white">
                  ${offering.price.toLocaleString()}
                  <span className="text-xs font-sans font-normal text-slate-400 ml-1">
                    {offering.billingCycle}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onAddToCart(offering);
                  onClose();
                }}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                Buy License
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
