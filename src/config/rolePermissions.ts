import type { UserRole } from '@/types';
import {
    LayoutDashboard, PackagePlus, Package, ArrowLeftRight, BarChart3,
    Shield, Settings, ScanLine,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface NavItem {
    label: string;
    icon: LucideIcon;
    path: string;
    roles: UserRole[];
}

export const allNavItems: NavItem[] = [
    { label: 'Overview', icon: LayoutDashboard, path: '/dashboard', roles: ['manufacturer', 'distributor', 'retailer', 'consumer'] },
    { label: 'Register Product', icon: PackagePlus, path: '/dashboard/register', roles: ['manufacturer'] },
    { label: 'My Products', icon: Package, path: '/dashboard/products', roles: ['manufacturer', 'distributor', 'retailer'] },
    { label: 'Transfers', icon: ArrowLeftRight, path: '/dashboard/transfers', roles: ['manufacturer', 'distributor', 'retailer'] },
    { label: 'Analytics', icon: BarChart3, path: '/dashboard/analytics', roles: ['manufacturer', 'distributor'] },
    { label: 'Counterfeit Detection', icon: Shield, path: '/dashboard/counterfeit', roles: ['manufacturer'] },
    { label: 'Scan & Track', icon: ScanLine, path: '/dashboard/scan', roles: ['consumer'] },
    { label: 'Settings', icon: Settings, path: '/dashboard/settings', roles: ['manufacturer', 'distributor', 'retailer', 'consumer'] },
];

export function getNavItemsForRole(role: UserRole | null): NavItem[] {
    if (!role) return [];
    return allNavItems.filter(item => item.roles.includes(role));
}

/** Check if a given dashboard path is accessible by the role */
export function isRouteAllowed(path: string, role: UserRole | null): boolean {
    if (!role) return false;
    // Settings and overview are always allowed
    if (path === '/dashboard' || path === '/dashboard/settings') return true;
    return allNavItems.some(item => item.path === path && item.roles.includes(role));
}
