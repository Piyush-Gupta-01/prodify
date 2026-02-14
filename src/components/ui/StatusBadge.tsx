import { cn } from '@/lib/utils';
import type { ProductStatus, AlertSeverity } from '@/types';

const statusStyles: Record<string, string> = {
    Active: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    'In Transfer': 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    Suspicious: 'bg-red-500/10 text-red-500 border-red-500/20',
    Completed: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    pending: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    confirmed: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    rejected: 'bg-red-500/10 text-red-500 border-red-500/20',
};

const severityStyles: Record<AlertSeverity, string> = {
    low: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    medium: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    high: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    critical: 'bg-red-500/10 text-red-400 border-red-500/20',
};

export function StatusBadge({ status, className }: { status: ProductStatus | string; className?: string }) {
    return (
        <span className={cn(
            'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
            statusStyles[status] || 'bg-muted text-muted-foreground',
            className
        )}>
            <span className={cn('w-1.5 h-1.5 rounded-full mr-1.5', {
                'bg-emerald-500': status === 'Active' || status === 'confirmed',
                'bg-amber-500': status === 'In Transfer' || status === 'pending',
                'bg-red-500': status === 'Suspicious' || status === 'rejected',
                'bg-blue-500': status === 'Completed',
            })} />
            {status}
        </span>
    );
}

export function SeverityBadge({ severity, className }: { severity: AlertSeverity; className?: string }) {
    return (
        <span className={cn(
            'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border uppercase tracking-wide',
            severityStyles[severity],
            className
        )}>
            {severity}
        </span>
    );
}
