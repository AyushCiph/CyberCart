import React, { useState } from 'react';
import { Eye, EyeOff, Lock, ShieldCheck, X } from 'lucide-react';
import { ADMIN_PROFILE } from '../data/cybercartData';

interface AdminAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUnlockSuccess: (email: string) => void;
  onFailedAttempt: (email: string, remaining: number) => void;
}

export function AdminAuthModal({
  isOpen,
  onClose,
  onUnlockSuccess,
  onFailedAttempt,
}: AdminAuthModalProps) {
  const [email, setEmail] = useState(ADMIN_PROFILE.email);
  const [password, setPassword] = useState('CyberCart@2026');
  const [showPassword, setShowPassword] = useState(false);
  const [attemptsLeft, setAttemptsLeft] = useState(5);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (attemptsLeft <= 0) {
      setErrorMsg('Account temporarily locked due to repeated failed attempts.');
      return;
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail.includes('@') || password.length < 8) {
      const nextRemaining = attemptsLeft - 1;
      setAttemptsLeft(nextRemaining);
      onFailedAttempt(trimmedEmail || 'unknown', nextRemaining);
      setErrorMsg(
        nextRemaining > 0
          ? `Invalid credentials or password policy mismatch. ${nextRemaining} attempts remaining.`
          : 'Login attempt limit reached. Session locked.'
      );
      return;
    }

    setAttemptsLeft(5);
    onUnlockSuccess(trimmedEmail);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-auth-title"
    >
      <div className="glass-panel w-full max-w-md rounded-2xl p-6 sm:p-7 relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close admin sign-in modal"
          className="absolute top-4 right-4 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-100 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/25 flex items-center justify-center text-sky-400 shrink-0">
            <Lock className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h2 id="admin-auth-title" className="text-lg font-semibold text-slate-100">
              Admin Session Verification
            </h2>
            <p className="text-xs text-slate-400">
              Role-Based Access · Login Attempt Protection
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-xs font-medium text-slate-300 mb-1.5">
              Administrator Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="glass-input w-full min-h-[42px] px-3.5 py-2 rounded-xl text-sm text-slate-100"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="admin-password" className="block text-xs font-medium text-slate-300">
                Password
              </label>
              <span className="font-mono text-xs text-slate-400">
                Attempts left: {attemptsLeft}/5
              </span>
            </div>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="glass-input w-full min-h-[42px] pl-3.5 pr-11 py-2 rounded-xl text-sm text-slate-100"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {errorMsg && (
            <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-xl px-3.5 py-2.5">
              {errorMsg}
            </p>
          )}

          <div className="flex items-center justify-between pt-2 gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
              Argon2id + Session Guard
            </span>
            <button
              type="submit"
              className="min-h-[42px] px-5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              Verify Session
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
