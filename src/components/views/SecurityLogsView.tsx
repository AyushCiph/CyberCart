import { useMemo, useState } from 'react';
import { Search, ShieldCheck } from 'lucide-react';
import { LogSeverity, SecurityLog } from '../../types/admin';
import { StatusIndicator } from '../StatusIndicator';

interface SecurityLogsViewProps {
  logs: SecurityLog[];
  onResolveLog: (id: string) => void;
}

const SEVERITY_FILTERS: Array<'All' | LogSeverity> = ['All', 'Critical', 'Warning', 'Info'];

export function SecurityLogsView({ logs, onResolveLog }: SecurityLogsViewProps) {
  const [severityFilter, setSeverityFilter] = useState<'All' | LogSeverity>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return logs.filter((log) => {
      const matchesSeverity = severityFilter === 'All' || log.severity === severityFilter;
      const matchesQuery =
        !q ||
        log.actor.toLowerCase().includes(q) ||
        log.ipAddress.toLowerCase().includes(q) ||
        log.category.toLowerCase().includes(q) ||
        log.detail.toLowerCase().includes(q);
      return matchesSeverity && matchesQuery;
    });
  }, [logs, severityFilter, searchQuery]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-50">
            Security Posture & Audit Logs
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Monitor password hashing audits, input validation blocks, session rotations, and login lockouts.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-900/80 border border-white/[0.08] overflow-x-auto">
          {SEVERITY_FILTERS.map((sev) => (
            <button
              key={sev}
              type="button"
              onClick={() => setSeverityFilter(sev)}
              className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                severityFilter === sev
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-400/25'
                  : 'text-slate-400 hover:text-slate-100 border border-transparent'
              }`}
            >
              {sev}
            </button>
          ))}
        </div>
      </div>

      {/* Security Safeguards Summary */}
      <section aria-label="Active Security Controls" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {[
          { label: 'Password Hashing', value: 'Argon2id' },
          { label: 'Input Validation', value: 'Strict Schema' },
          { label: 'Session Management', value: 'HTTP-Only JWT' },
          { label: 'Role-Based Access', value: '3-Tier RBAC' },
          { label: 'Login Protection', value: '5-Attempt Lock' },
        ].map((ctrl) => (
          <div key={ctrl.label} className="glass-panel rounded-xl px-4 py-3.5">
            <p className="text-xs text-slate-400">{ctrl.label}</p>
            <p className="font-mono text-sm font-semibold text-slate-100 mt-1">{ctrl.value}</p>
          </div>
        ))}
      </section>

      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search actor, IP address, or security category..."
          aria-label="Search security logs"
          className="glass-input w-full min-h-[42px] pl-10 pr-4 py-2 rounded-xl text-sm text-slate-100 placeholder:text-slate-500"
        />
      </div>

      <section className="glass-panel rounded-2xl overflow-hidden">
        {filteredLogs.length === 0 ? (
          <div className="p-12 text-center">
            <ShieldCheck className="w-10 h-10 text-slate-500 mx-auto mb-3" aria-hidden="true" />
            <p className="text-sm font-medium text-slate-200">No security logs match this filter</p>
            <p className="text-xs text-slate-400 mt-1">Clear filters to inspect all recorded security events.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.06] text-xs font-medium text-slate-400">
                  <th className="py-3.5 px-6">Timestamp & ID</th>
                  <th className="py-3.5 px-4">Control Category</th>
                  <th className="py-3.5 px-4">Actor & Source IP</th>
                  <th className="py-3.5 px-4">Event Detail</th>
                  <th className="py-3.5 px-4">Severity</th>
                  <th className="py-3.5 px-6 text-right">Resolution</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-white/[0.025] transition-colors">
                    <td className="py-3.5 px-6 font-mono text-xs text-slate-300 whitespace-nowrap">
                      {log.id}
                      <p className="text-[11px] text-slate-500 mt-0.5">{log.timestamp}</p>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-200 whitespace-nowrap">
                      {log.category}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <p className="text-slate-200">{log.actor}</p>
                      <p className="font-mono text-xs text-slate-400 mt-0.5">{log.ipAddress}</p>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-300 max-w-sm">
                      {log.detail}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {log.severity === 'Critical' && (
                        <StatusIndicator label="Critical" tone="danger" icon="danger" />
                      )}
                      {log.severity === 'Warning' && (
                        <StatusIndicator label="Warning" tone="warning" icon="warning" />
                      )}
                      {log.severity === 'Info' && (
                        <StatusIndicator label="Info" tone="info" icon="info" />
                      )}
                    </td>
                    <td className="py-3.5 px-6 text-right whitespace-nowrap">
                      {log.resolved ? (
                        <span className="text-xs text-slate-500">Resolved</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onResolveLog(log.id)}
                          className="min-h-[32px] px-3 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/25 text-xs font-medium text-sky-300 transition-colors"
                        >
                          Acknowledge
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
