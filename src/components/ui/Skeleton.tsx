import { cn } from '@/lib/utils';

export function SkeletonCard({ className }: { className?: string }) {
    return (
        <div className={cn('rounded-2xl border border-border bg-card p-6 animate-pulse', className)}>
            <div className="h-4 bg-muted rounded w-1/3 mb-4" />
            <div className="h-8 bg-muted rounded w-1/2 mb-2" />
            <div className="h-3 bg-muted rounded w-2/3" />
        </div>
    );
}

export function SkeletonTable({ rows = 5 }: { rows?: number }) {
    return (
        <div className="space-y-3 animate-pulse">
            <div className="h-10 bg-muted rounded-lg" />
            {Array.from({ length: rows }).map((_, i) => (
                <div key={i} className="h-14 bg-muted/50 rounded-lg" />
            ))}
        </div>
    );
}

export function SkeletonLine({ className }: { className?: string }) {
    return <div className={cn('h-4 bg-muted rounded animate-pulse', className)} />;
}
