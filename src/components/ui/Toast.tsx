import { motion, AnimatePresence } from 'framer-motion';
import { useNotificationStore } from '@/stores/notificationStore';
import { X, CheckCircle, AlertTriangle, Info, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

const icons = {
    info: Info,
    success: CheckCircle,
    warning: AlertTriangle,
    error: XCircle,
};

const colors = {
    info: 'border-blue-500/30 bg-blue-500/10 text-blue-400',
    success: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400',
    warning: 'border-amber-500/30 bg-amber-500/10 text-amber-400',
    error: 'border-red-500/30 bg-red-500/10 text-red-400',
};

export function ToastContainer() {
    const { toasts, removeToast } = useNotificationStore();

    return (
        <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 max-w-sm">
            <AnimatePresence mode="popLayout">
                {toasts.map((toast) => {
                    const Icon = icons[toast.type];
                    return (
                        <motion.div
                            key={toast.id}
                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, x: 100, scale: 0.95 }}
                            className={cn(
                                'flex items-start gap-3 p-4 rounded-xl border backdrop-blur-xl shadow-2xl',
                                colors[toast.type]
                            )}
                        >
                            <Icon className="w-5 h-5 mt-0.5 shrink-0" />
                            <div className="flex-1 min-w-0">
                                <p className="font-semibold text-sm">{toast.title}</p>
                                <p className="text-xs opacity-80 mt-0.5">{toast.message}</p>
                            </div>
                            <button onClick={() => removeToast(toast.id)} className="shrink-0 opacity-60 hover:opacity-100">
                                <X className="w-4 h-4" />
                            </button>
                        </motion.div>
                    );
                })}
            </AnimatePresence>
        </div>
    );
}
