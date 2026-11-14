import { useMemo, useState } from 'react';
import { Search, Users as UsersIcon } from 'lucide-react';
import { UserAccount, UserRole } from '../../types/admin';
import { StatusIndicator } from '../StatusIndicator';

interface UsersViewProps {
  users: UserAccount[];
  onChangeRole: (userId: string, role: UserRole) => void;
  onToggleUserStatus: (userId: string) => void;
  onRevokeSessions: (userId: string) => void;
}

const ROLE_FILTERS: Array<'All' | UserRole> = ['All', 'Customer', 'Moderator', 'Admin'];

export function UsersView({
  users,
  onChangeRole,
  onToggleUserStatus,
  onRevokeSessions,
}: UsersViewProps) {
  const [roleFilter, setRoleFilter] = useState<'All' | UserRole>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return users.filter((user) => {
      const matchesRole = roleFilter === 'All' || user.role === roleFilter;
      const matchesSearch =
        !q ||
        user.name.toLowerCase().includes(q) ||
        user.email.toLowerCase().includes(q) ||
        user.id.toLowerCase().includes(q);
      return matchesRole && matchesSearch;
    });
  }, [users, roleFilter, searchQuery]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-50">
            User Accounts & Role Access
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Manage registrations, role-based access permissions, password policies, and active sessions.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-900/80 border border-white/[0.08] overflow-x-auto">
          {ROLE_FILTERS.map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => setRoleFilter(role)}
              className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                roleFilter === role
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-400/25'
                  : 'text-slate-400 hover:text-slate-100 border border-transparent'
              }`}
            >
              {role}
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
          placeholder="Search user name, email, or account ID..."
          aria-label="Search users"
          className="glass-input w-full min-h-[42px] pl-10 pr-4 py-2 rounded-xl text-sm text-slate-100 placeholder:text-slate-500"
        />
      </div>

      <section className="glass-panel rounded-2xl overflow-hidden">
        {filteredUsers.length === 0 ? (
          <div className="p-12 text-center">
            <UsersIcon className="w-10 h-10 text-slate-500 mx-auto mb-3" aria-hidden="true" />
            <p className="text-sm font-medium text-slate-200">No users match this query</p>
            <p className="text-xs text-slate-400 mt-1">Adjust your search or role filter.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.06] text-xs font-medium text-slate-400">
                  <th className="py-3.5 px-6">User Profile</th>
                  <th className="py-3.5 px-4">Role Access</th>
                  <th className="py-3.5 px-4">Password & Sessions</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Total Spent</th>
                  <th className="py-3.5 px-6 text-right">Controls</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-white/[0.025] transition-colors">
                    <td className="py-3.5 px-6">
                      <p className="font-medium text-slate-100">{user.name}</p>
                      <p className="text-xs text-slate-400">
                        {user.email} · <span className="font-mono">{user.id}</span>
                      </p>
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        aria-label={`Role for ${user.name}`}
                        value={user.role}
                        onChange={(e) => onChangeRole(user.id, e.target.value as UserRole)}
                        className="glass-input min-h-[34px] px-2.5 py-1 rounded-lg text-xs text-slate-100"
                      >
                        <option value="Customer">Customer</option>
                        <option value="Moderator">Moderator</option>
                        <option value="Admin">Admin</option>
                      </select>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <p className="text-xs text-slate-200">{user.passwordPolicy}</p>
                      <p className="font-mono text-[11px] text-slate-400 mt-0.5">
                        {user.activeSessions} active session{user.activeSessions === 1 ? '' : 's'}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {user.status === 'Active' && (
                        <StatusIndicator label="Active" tone="success" icon="check" />
                      )}
                      {user.status === 'Locked' && (
                        <StatusIndicator label="Locked" tone="warning" icon="lock" />
                      )}
                      {user.status === 'Suspended' && (
                        <StatusIndicator label="Suspended" tone="danger" icon="cancel" />
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-slate-100 whitespace-nowrap">
                      ${user.totalSpent.toFixed(2)}
                    </td>
                    <td className="py-3.5 px-6 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        {user.activeSessions > 0 && (
                          <button
                            type="button"
                            onClick={() => onRevokeSessions(user.id)}
                            className="min-h-[32px] px-2.5 rounded-lg border border-white/10 hover:bg-white/[0.08] text-xs font-medium text-slate-300 transition-colors"
                          >
                            Revoke Sessions
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onToggleUserStatus(user.id)}
                          className="min-h-[32px] px-2.5 rounded-lg border border-white/10 hover:bg-white/[0.08] text-xs font-medium text-slate-200 transition-colors"
                        >
                          {user.status === 'Active' ? 'Suspend' : 'Activate'}
                        </button>
                      </div>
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
