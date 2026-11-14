import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Info,
  Lock,
  ShieldAlert,
  Truck,
  XCircle,
} from 'lucide-react';

interface StatusIndicatorProps {
  label: string;
  tone: 'success' | 'warning' | 'danger' | 'info' | 'neutral';
  icon?: 'check' | 'clock' | 'warning' | 'danger' | 'info' | 'lock' | 'truck' | 'cancel';
}

const TONE_CLASSES: Record<StatusIndicatorProps['tone'], string> = {
  success: 'text-emerald-400',
  warning: 'text-amber-400',
  danger: 'text-rose-400',
  info: 'text-sky-400',
  neutral: 'text-slate-400',
};

export function StatusIndicator({ label, tone, icon }: StatusIndicatorProps) {
  const colorClass = TONE_CLASSES[tone];

  const renderIcon = () => {
    const cls = 'w-3.5 h-3.5 shrink-0';
    switch (icon) {
      case 'clock':
        return <Clock className={cls} aria-hidden="true" />;
      case 'warning':
        return <AlertTriangle className={cls} aria-hidden="true" />;
      case 'danger':
        return <ShieldAlert className={cls} aria-hidden="true" />;
      case 'info':
        return <Info className={cls} aria-hidden="true" />;
      case 'lock':
        return <Lock className={cls} aria-hidden="true" />;
      case 'truck':
        return <Truck className={cls} aria-hidden="true" />;
      case 'cancel':
        return <XCircle className={cls} aria-hidden="true" />;
      case 'check':
      default:
        return <CheckCircle2 className={cls} aria-hidden="true" />;
    }
  };

  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap ${colorClass}`}>
      {renderIcon()}
      <span>{label}</span>
    </span>
  );
}
