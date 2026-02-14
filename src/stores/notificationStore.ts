import { create } from 'zustand';
import type { Notification } from '@/types';

interface NotificationState {
    notifications: Notification[];
    toasts: { id: string; title: string; message: string; type: 'info' | 'success' | 'warning' | 'error' }[];
    addNotification: (n: Omit<Notification, 'id' | 'read' | 'timestamp'>) => void;
    markRead: (id: string) => void;
    addToast: (toast: Omit<NotificationState['toasts'][0], 'id'>) => void;
    removeToast: (id: string) => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
    notifications: [
        { id: 'n1', title: 'New Verification', message: 'Product PROD-A1B2C3 verified in Mumbai', type: 'info', read: false, timestamp: '2026-02-14T10:30:00Z' },
        { id: 'n2', title: 'Transfer Complete', message: 'Batch #2024-001 delivered to RetailMax', type: 'success', read: false, timestamp: '2026-02-14T09:15:00Z' },
        { id: 'n3', title: 'Suspicious Activity', message: 'Multiple scans detected for PROD-X9Y8Z7', type: 'warning', read: false, timestamp: '2026-02-14T08:00:00Z' },
        { id: 'n4', title: 'New Product Registered', message: 'EcoVolt Battery successfully registered', type: 'success', read: true, timestamp: '2026-02-13T16:45:00Z' },
    ],
    toasts: [],

    addNotification: (n) => set((s) => ({
        notifications: [{ ...n, id: `n${Date.now()}`, read: false, timestamp: new Date().toISOString() }, ...s.notifications],
    })),

    markRead: (id) => set((s) => ({
        notifications: s.notifications.map(n => n.id === id ? { ...n, read: true } : n),
    })),

    addToast: (toast) => {
        const id = `t${Date.now()}`;
        set((s) => ({ toasts: [...s.toasts, { ...toast, id }] }));
        setTimeout(() => set((s) => ({ toasts: s.toasts.filter(t => t.id !== id) })), 4000);
    },

    removeToast: (id) => set((s) => ({ toasts: s.toasts.filter(t => t.id !== id) })),
}));
