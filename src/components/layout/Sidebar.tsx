import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ProdifyLogo } from '@/components/ui/ProdifyLogo';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { getNavItemsForRole } from '@/config/rolePermissions';

export function Sidebar() {
    const [collapsed, setCollapsed] = useState(false);
    const location = useLocation();
    const role = useAuthStore((s) => s.selectedRole);
    const activeCompany = useAuthStore((s) => s.activeCompany);
    const navItems = getNavItemsForRole(role);

    return (
        <motion.aside
            animate={{ width: collapsed ? 72 : 260 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="hidden lg:flex flex-col h-screen sticky top-0 border-r border-border bg-sidebar"
        >
            {/* Logo */}
            <div className="flex items-center gap-3 px-4 h-16 border-b border-border shrink-0">
                <ProdifyLogo className="w-9 h-9 rounded-xl shrink-0" />
                <AnimatePresence>
                    {!collapsed && (
                        <motion.span
                            initial={{ opacity: 0, width: 0 }}
                            animate={{ opacity: 1, width: 'auto' }}
                            exit={{ opacity: 0, width: 0 }}
                            className="font-bold text-lg whitespace-nowrap overflow-hidden"
                        >
                            Prodify
                        </motion.span>
                    )}
                </AnimatePresence>
            </div>

            {/* Company context */}
            {activeCompany && (
                <div className={cn(
                    'border-b border-border shrink-0 transition-all',
                    collapsed ? 'px-2 py-3' : 'px-4 py-3'
                )}>
                    {collapsed ? (
                        <div className="w-full flex items-center justify-center">
                            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-xs font-bold">
                                {activeCompany.name.charAt(0)}
                            </div>
                        </div>
                    ) : (
                        <div>
                            <p className="text-xs text-muted-foreground mb-0.5">Company</p>
                            <p className="text-sm font-semibold truncate">{activeCompany.name}</p>
                            <p className="text-xs font-mono text-muted-foreground">{activeCompany.code}</p>
                        </div>
                    )}
                </div>
            )}

            {/* Navigation */}
            <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path ||
                        (item.path !== '/dashboard' && location.pathname.startsWith(item.path));
                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={cn(
                                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative',
                                isActive
                                    ? 'text-primary bg-primary/10'
                                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                            )}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="sidebar-active"
                                    className="absolute inset-0 rounded-xl bg-primary/10 border border-primary/20"
                                    transition={{ type: 'spring', duration: 0.5 }}
                                />
                            )}
                            <item.icon className={cn('w-5 h-5 shrink-0 relative z-10', isActive && 'text-primary')} />
                            <AnimatePresence>
                                {!collapsed && (
                                    <motion.span
                                        initial={{ opacity: 0, width: 0 }}
                                        animate={{ opacity: 1, width: 'auto' }}
                                        exit={{ opacity: 0, width: 0 }}
                                        className="whitespace-nowrap overflow-hidden relative z-10"
                                    >
                                        {item.label}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </NavLink>
                    );
                })}
            </nav>

            {/* Collapse toggle */}
            <button
                onClick={() => setCollapsed(!collapsed)}
                className="flex items-center justify-center h-12 border-t border-border text-muted-foreground hover:text-foreground transition-colors"
            >
                {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>
        </motion.aside>
    );
}
