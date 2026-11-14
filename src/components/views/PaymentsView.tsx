import { PaymentMethodConfig, PaymentTransaction } from '../../types/admin';
import { StatusIndicator } from '../StatusIndicator';

interface PaymentsViewProps {
  methods: PaymentMethodConfig[];
  transactions: PaymentTransaction[];
  onToggleMethod: (id: string) => void;
}

export function PaymentsView({
  methods,
  transactions,
  onToggleMethod,
}: PaymentsViewProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-50">
          Payments & Transaction History
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Configure supported checkout payment methods and audit confirmed or refunded transactions.
        </p>
      </div>

      {/* Payment Selection Configuration */}
      <section aria-label="Payment Methods" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {methods.map((method) => (
          <div key={method.id} className="glass-panel rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-slate-100">{method.name}</h3>
                {method.enabled ? (
                  <StatusIndicator label="Enabled" tone="success" icon="check" />
                ) : (
                  <StatusIndicator label="Disabled" tone="neutral" icon="cancel" />
                )}
              </div>
              <p className="text-xs text-slate-400 mt-1">{method.provider}</p>
              <div className="mt-4 space-y-1.5 text-xs">
                <p className="text-slate-300">
                  Fee: <span className="font-mono text-slate-100">{method.processingFee}</span>
                </p>
                <p className="text-slate-300">
                  Settlement: <span className="text-slate-100">{method.settlementTime}</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onToggleMethod(method.id)}
              className="min-h-[36px] w-full rounded-xl border border-white/10 hover:bg-white/[0.08] text-xs font-medium text-slate-200 transition-colors"
            >
              {method.enabled ? 'Disable Method' : 'Enable Method'}
            </button>
          </div>
        ))}
      </section>

      {/* Transaction Ledger */}
      <section className="glass-panel rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/[0.08]">
          <h3 className="text-base font-semibold text-slate-100">Transaction History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.06] text-xs font-medium text-slate-400">
                <th className="py-3.5 px-6">Transaction ID</th>
                <th className="py-3.5 px-4">Order / Customer</th>
                <th className="py-3.5 px-4">Method</th>
                <th className="py-3.5 px-4">Gateway Ref</th>
                <th className="py-3.5 px-4">Confirmation</th>
                <th className="py-3.5 px-6 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-sm">
              {transactions.map((txn) => (
                <tr key={txn.id} className="hover:bg-white/[0.025] transition-colors">
                  <td className="py-3.5 px-6 font-mono text-slate-200 whitespace-nowrap">
                    {txn.id}
                    <p className="text-[11px] text-slate-500 mt-0.5">{txn.timestamp}</p>
                  </td>
                  <td className="py-3.5 px-4">
                    <p className="font-medium text-slate-100">{txn.customerName}</p>
                    <p className="font-mono text-xs text-sky-400 mt-0.5">{txn.orderId}</p>
                  </td>
                  <td className="py-3.5 px-4 text-slate-300 whitespace-nowrap">{txn.method}</td>
                  <td className="py-3.5 px-4 font-mono text-xs text-slate-400 whitespace-nowrap">
                    {txn.reference}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {txn.status === 'Confirmed' && (
                      <StatusIndicator label="Confirmed" tone="success" icon="check" />
                    )}
                    {txn.status === 'Pending' && (
                      <StatusIndicator label="Pending" tone="warning" icon="clock" />
                    )}
                    {txn.status === 'Refunded' && (
                      <StatusIndicator label="Refunded" tone="info" icon="info" />
                    )}
                    {txn.status === 'Failed' && (
                      <StatusIndicator label="Failed" tone="danger" icon="cancel" />
                    )}
                  </td>
                  <td className="py-3.5 px-6 text-right font-mono text-slate-100 whitespace-nowrap">
                    ${txn.amount.toFixed(2)}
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
