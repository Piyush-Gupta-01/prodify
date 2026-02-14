import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Sun, Moon, Wallet, Menu, X, LogOut, ChevronDown, Wifi, Building2, ArrowRightLeft } from 'lucide-react';
import { ProdifyLogo } from '@/components/ui/ProdifyLogo';
import { useThemeStore } from '@/stores/themeStore';
import { useWalletStore } from '@/stores/walletStore';
import { useAuthStore } from '@/stores/authStore';
import { useNotificationStore } from '@/stores/notificationStore';
import { CommandPalette } from '@/components/ui/CommandPalette';
import { shortenAddress, cn } from '@/lib/utils';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { getNavItemsForRole } from '@/config/rolePermissions';

export function Header() {
    const { theme, toggleTheme } = useThemeStore();
    const { address, isConnected, isConnecting, connect, disconnect, network } = useWalletStore();
    const { user, logout, selectedRole, activeCompany, companies } = useAuthStore();
    const { notifications } = useNotificationStore();
    const mobileNavItems = getNavItemsForRole(selectedRole);
    const [showNotifs, setShowNotifs] = useState(false);
    const [showProfile, setShowProfile] = useState(false);
    const [showCompanySwitcher, setShowCompanySwitcher] = useState(false);
    const [mobileMenu, setMobileMenu] = useState(false);
    const navigate = useNavigate();
    const unreadCount = notifications.filter(n => !n.read).length;

    const handleSwitchCompany = () => {
        setShowCompanySwitcher(false);
        setShowProfile(false);
        navigate('/select-company');
    };

    return (
        <>
            <header className="sticky top-0 z-40 h-16 border-b border-border bg-background/80 backdrop-blur-xl">
                <div className="flex items-center justify-between h-full px-4 lg:px-6">
                    {/* Mobile menu button + logo */}
                    <div className="flex items-center gap-3">
                        <button onClick={() => setMobileMenu(true)} className="lg:hidden p-2 rounded-lg hover:bg-muted">
                            <Menu className="w-5 h-5" />
                        </button>
                        <Link to="/dashboard" className="lg:hidden flex items-center gap-2">
                            <ProdifyLogo className="w-8 h-8 rounded-lg" />
                            <span className="font-bold">Prodify</span>
                        </Link>

                        {/* Active Company Badge */}
                        {activeCompany && (
                            <div className="hidden md:flex items-center gap-2 ml-2">
                                <div className="h-5 w-px bg-border" />
                                <button
                                    onClick={() => { setShowCompanySwitcher(!showCompanySwitcher); setShowProfile(false); setShowNotifs(false); }}
                                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-muted transition-colors text-sm"
                                >
                                    <Building2 className="w-4 h-4 text-primary" />
                                    <span className="font-medium max-w-[150px] truncate">{activeCompany.name}</span>
                                    <span className="text-xs font-mono text-muted-foreground bg-muted px-1.5 py-0.5 rounded">{activeCompany.code}</span>
                                    {companies.length > 1 && <ChevronDown className="w-3 h-3 text-muted-foreground" />}
                                </button>

                                {/* Company Switcher Dropdown */}
                                <AnimatePresence>
                                    {showCompanySwitcher && companies.length > 1 && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            className="absolute left-4 lg:left-[280px] top-14 w-64 rounded-2xl border border-border bg-card shadow-2xl overflow-hidden z-50"
                                        >
                                            <div className="p-2 border-b border-border">
                                                <p className="text-xs font-medium text-muted-foreground px-2 py-1">Switch Company</p>
                                            </div>
                                            <div className="p-1">
                                                {companies.map(c => (
                                                    <button
                                                        key={c.id}
                                                        onClick={handleSwitchCompany}
                                                        className={cn(
                                                            'flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm transition-colors',
                                                            c.id === activeCompany.id ? 'bg-primary/10 text-primary' : 'hover:bg-muted'
                                                        )}
                                                    >
                                                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-chart-1 flex items-center justify-center text-white text-xs font-bold shrink-0">
                                                            {c.name.charAt(0)}
                                                        </div>
                                                        <div className="text-left min-w-0">
                                                            <p className="font-medium truncate">{c.name}</p>
                                                            <p className="text-xs text-muted-foreground font-mono">{c.code}</p>
                                                        </div>
                                                        {c.id === activeCompany.id && (
                                                            <div className="w-2 h-2 rounded-full bg-primary ml-auto shrink-0" />
                                                        )}
                                                    </button>
                                                ))}
                                            </div>
                                            <div className="p-1 border-t border-border">
                                                <button onClick={handleSwitchCompany}
                                                    className="flex items-center gap-2 w-full px-3 py-2 rounded-lg hover:bg-muted transition-colors text-sm text-muted-foreground">
                                                    <ArrowRightLeft className="w-4 h-4" />
                                                    View All Companies
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        )}
                    </div>

                    {/* Command Palette */}
                    <div className="flex-1 max-w-md mx-4 hidden md:block">
                        <CommandPalette />
                    </div>

                    {/* Right side */}
                    <div className="flex items-center gap-2">
                        {/* Network indicator */}
                        {isConnected && (
                            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-500">
                                <Wifi className="w-3 h-3" />
                                {network}
                            </div>
                        )}

                        {/* Wallet button */}
                        {isConnected ? (
                            <button
                                onClick={disconnect}
                                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-primary/10 border border-primary/20 text-sm font-medium text-primary hover:bg-primary/20 transition-colors"
                            >
                                <Wallet className="w-4 h-4" />
                                <span className="hidden sm:inline">{shortenAddress(address!)}</span>
                            </button>
                        ) : (
                            <button
                                onClick={connect}
                                disabled={isConnecting}
                                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
                            >
                                <Wallet className="w-4 h-4" />
                                {isConnecting ? (
                                    <span className="flex items-center gap-2">
                                        <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full" />
                                        Connecting...
                                    </span>
                                ) : 'Connect Wallet'}
                            </button>
                        )}

                        {/* Theme toggle */}
                        <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-muted transition-colors">
                            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>

                        {/* Notifications */}
                        <div className="relative">
                            <button onClick={() => { setShowNotifs(!showNotifs); setShowProfile(false); setShowCompanySwitcher(false); }} className="relative p-2 rounded-lg hover:bg-muted transition-colors">
                                <Bell className="w-5 h-5" />
                                {unreadCount > 0 && (
                                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                                        {unreadCount}
                                    </span>
                                )}
                            </button>
                            <AnimatePresence>
                                {showNotifs && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        className="absolute right-0 top-12 w-80 rounded-2xl border border-border bg-card shadow-2xl overflow-hidden"
                                    >
                                        <div className="p-3 border-b border-border font-semibold text-sm">Notifications</div>
                                        <div className="max-h-72 overflow-y-auto">
                                            {notifications.map((n) => (
                                                <div key={n.id} className={cn('px-3 py-3 border-b border-border last:border-0 hover:bg-muted/50 transition-colors', !n.read && 'bg-primary/5')}>
                                                    <div className="flex items-center gap-2">
                                                        <div className={cn('w-2 h-2 rounded-full shrink-0', {
                                                            'bg-blue-500': n.type === 'info',
                                                            'bg-emerald-500': n.type === 'success',
                                                            'bg-amber-500': n.type === 'warning',
                                                            'bg-red-500': n.type === 'error',
                                                        })} />
                                                        <span className="text-sm font-medium">{n.title}</span>
                                                    </div>
                                                    <p className="text-xs text-muted-foreground mt-1 ml-4">{n.message}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Profile dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => { setShowProfile(!showProfile); setShowNotifs(false); setShowCompanySwitcher(false); }}
                                className="flex items-center gap-2 pl-2 pr-1 py-1 rounded-xl hover:bg-muted transition-colors"
                            >
                                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-chart-4 flex items-center justify-center text-white text-sm font-bold">
                                    {user?.name?.charAt(0) || 'U'}
                                </div>
                                <ChevronDown className="w-4 h-4 text-muted-foreground hidden sm:block" />
                            </button>
                            <AnimatePresence>
                                {showProfile && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        className="absolute right-0 top-12 w-64 rounded-2xl border border-border bg-card shadow-2xl overflow-hidden"
                                    >
                                        <div className="p-3 border-b border-border">
                                            <p className="font-semibold text-sm">{user?.name}</p>
                                            <p className="text-xs text-muted-foreground">{user?.email}</p>
                                            {selectedRole && (
                                                <span className="inline-block mt-1 text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary capitalize">{selectedRole}</span>
                                            )}
                                            {activeCompany && (
                                                <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                                                    <Building2 className="w-3 h-3" />
                                                    {activeCompany.name}
                                                </p>
                                            )}
                                        </div>
                                        <div className="p-1">
                                            {companies.length > 1 && (
                                                <button onClick={handleSwitchCompany}
                                                    className="flex items-center gap-2 w-full px-3 py-2 rounded-lg hover:bg-muted transition-colors text-sm">
                                                    <ArrowRightLeft className="w-4 h-4" />
                                                    Switch Company
                                                </button>
                                            )}
                                            <button onClick={() => { logout(); navigate('/login'); setShowProfile(false); }}
                                                className="flex items-center gap-2 w-full px-3 py-2 rounded-lg hover:bg-muted transition-colors text-sm text-red-400">
                                                <LogOut className="w-4 h-4" />
                                                Sign Out
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile navigation drawer */}
            <AnimatePresence>
                {mobileMenu && (
                    <div className="lg:hidden fixed inset-0 z-50">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/60" onClick={() => setMobileMenu(false)} />
                        <motion.div
                            initial={{ x: -280 }}
                            animate={{ x: 0 }}
                            exit={{ x: -280 }}
                            transition={{ type: 'spring', damping: 25 }}
                            className="absolute left-0 top-0 bottom-0 w-72 bg-card border-r border-border p-4"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-2">
                                    <ProdifyLogo className="w-9 h-9 rounded-xl" />
                                    <span className="font-bold text-lg">Prodify</span>
                                </div>
                                <button onClick={() => setMobileMenu(false)} className="p-1 rounded-lg hover:bg-muted"><X className="w-5 h-5" /></button>
                            </div>

                            {/* Active company in mobile */}
                            {activeCompany && (
                                <div className="mb-4 p-3 rounded-xl bg-muted/50 border border-border">
                                    <p className="text-xs text-muted-foreground mb-1">Active Company</p>
                                    <p className="text-sm font-semibold">{activeCompany.name}</p>
                                    <p className="text-xs font-mono text-muted-foreground">{activeCompany.code}</p>
                                </div>
                            )}

                            <nav className="space-y-1">
                                {mobileNavItems.map((item) => (
                                    <NavLink key={item.path} to={item.path} onClick={() => setMobileMenu(false)}
                                        className={({ isActive }) => cn('flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors', isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground')}>
                                        <item.icon className="w-4 h-4" />
                                        {item.label}
                                    </NavLink>
                                ))}
                            </nav>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}
