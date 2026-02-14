import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Package, ShieldCheck, ArrowLeftRight, ScanLine, TrendingUp, TrendingDown, Truck, ShoppingBag, RotateCcw, CheckCircle, AlertTriangle } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { monthlyRegistrations, verificationTrends, geoDistribution } from '@/mockData';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { useAuthStore } from '@/stores/authStore';
import { cn } from '@/lib/utils';
import type { UserRole } from '@/types';
import type { LucideIcon } from 'lucide-react';

interface StatItem {
    label: string;
    value: number;
    change: number;
    icon: LucideIcon;
    color: string;
}

const statsByRole: Record<UserRole, StatItem[]> = {
    manufacturer: [
        { label: 'Total Products', value: 847, change: +12.5, icon: Package, color: 'from-violet-500 to-purple-600' },
        { label: 'Active Products', value: 623, change: +8.2, icon: ShieldCheck, color: 'from-emerald-500 to-green-600' },
        { label: 'In Transfer', value: 156, change: -3.1, icon: ArrowLeftRight, color: 'from-amber-500 to-orange-600' },
        { label: 'Verifications', value: 12847, change: +23.6, icon: ScanLine, color: 'from-blue-500 to-cyan-600' },
    ],
    distributor: [
        { label: 'Products in Custody', value: 312, change: +5.4, icon: Package, color: 'from-violet-500 to-purple-600' },
        { label: 'In Transit', value: 89, change: +12.1, icon: Truck, color: 'from-amber-500 to-orange-600' },
        { label: 'Delivered', value: 1247, change: +18.3, icon: CheckCircle, color: 'from-emerald-500 to-green-600' },
        { label: 'Verifications', value: 5632, change: +15.7, icon: ScanLine, color: 'from-blue-500 to-cyan-600' },
    ],
    retailer: [
        { label: 'Products in Stock', value: 184, change: +3.2, icon: Package, color: 'from-violet-500 to-purple-600' },
        { label: 'Sold This Month', value: 67, change: +9.8, icon: ShoppingBag, color: 'from-emerald-500 to-green-600' },
        { label: 'Verifications', value: 2341, change: +21.4, icon: ScanLine, color: 'from-blue-500 to-cyan-600' },
        { label: 'Returns', value: 3, change: -45.0, icon: RotateCcw, color: 'from-amber-500 to-orange-600' },
    ],
    consumer: [
        { label: 'Products Verified', value: 12, change: +50.0, icon: CheckCircle, color: 'from-emerald-500 to-green-600' },
        { label: 'Total Scans', value: 28, change: +33.3, icon: ScanLine, color: 'from-blue-500 to-cyan-600' },
        { label: 'Genuine', value: 11, change: 0, icon: ShieldCheck, color: 'from-violet-500 to-purple-600' },
        { label: 'Suspicious', value: 1, change: 0, icon: AlertTriangle, color: 'from-red-500 to-rose-600' },
    ],
};

const subtitleByRole: Record<UserRole, string> = {
    manufacturer: 'Monitor your product authentication ecosystem',
    distributor: 'Track your supply chain operations',
    retailer: 'Monitor your retail inventory and verifications',
    consumer: 'Your product verification activity',
};

const COLORS = ['#8b5cf6', '#06b6d4', '#f59e0b', '#ef4444', '#10b981'];

function AnimatedCounter({ value, duration = 1.5 }: { value: number; duration?: number }) {
    const [count, setCount] = useState(0);
    useEffect(() => {
        let start = 0;
        const step = value / (duration * 60);
        const timer = setInterval(() => {
            start += step;
            if (start >= value) { setCount(value); clearInterval(timer); }
            else setCount(Math.round(start));
        }, 1000 / 60);
        return () => clearInterval(timer);
    }, [value, duration]);
    return <>{count.toLocaleString()}</>;
}

export function OverviewPage() {
    const [loading, setLoading] = useState(true);
    const role = useAuthStore((s) => s.selectedRole) || 'manufacturer';
    const stats = statsByRole[role];
    const subtitle = subtitleByRole[role];

    useEffect(() => {
        const t = setTimeout(() => setLoading(false), 800);
        return () => clearTimeout(t);
    }, []);

    if (loading) {
        return (
            <div className="space-y-6">
                <div><h1 className="text-2xl font-bold">Overview</h1></div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}</div>
                <div className="grid lg:grid-cols-2 gap-6">{Array.from({ length: 2 }).map((_, i) => <SkeletonCard key={i} className="h-80" />)}</div>
            </div>
        );
    }

    // Charts visibility by role
    const showRegistrationChart = role === 'manufacturer' || role === 'distributor';
    const showVerificationChart = role !== 'consumer';
    const showGeoChart = role === 'manufacturer' || role === 'distributor';

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold">Overview</h1>
                <p className="text-muted-foreground mt-1">{subtitle}</p>
            </div>

            {/* Stats Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="rounded-2xl border border-border bg-card p-6 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className={cn('w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center', stat.color)}>
                                <stat.icon className="w-5 h-5 text-white" />
                            </div>
                            {stat.change !== 0 && (
                                <div className={cn('flex items-center gap-1 text-sm font-medium', stat.change > 0 ? 'text-emerald-500' : 'text-red-500')}>
                                    {stat.change > 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                                    {Math.abs(stat.change)}%
                                </div>
                            )}
                        </div>
                        <p className="text-2xl font-bold"><AnimatedCounter value={stat.value} /></p>
                        <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                    </motion.div>
                ))}
            </div>

            {/* Charts */}
            {(showRegistrationChart || showVerificationChart) && (
                <div className="grid lg:grid-cols-2 gap-6">
                    {/* Monthly Registrations */}
                    {showRegistrationChart && (
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                            className="rounded-2xl border border-border bg-card p-6">
                            <h3 className="font-semibold mb-1">Monthly Registrations</h3>
                            <p className="text-sm text-muted-foreground mb-4">Products registered per month</p>
                            <ResponsiveContainer width="100%" height={280}>
                                <AreaChart data={monthlyRegistrations}>
                                    <defs>
                                        <linearGradient id="colorReg" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                                    <XAxis dataKey="name" tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }} />
                                    <YAxis tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }} />
                                    <Tooltip contentStyle={{ backgroundColor: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: '12px' }} />
                                    <Area type="monotone" dataKey="value" stroke="#8b5cf6" strokeWidth={2} fill="url(#colorReg)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </motion.div>
                    )}

                    {/* Verification Trends */}
                    {showVerificationChart && (
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                            className="rounded-2xl border border-border bg-card p-6">
                            <h3 className="font-semibold mb-1">Verification Trends</h3>
                            <p className="text-sm text-muted-foreground mb-4">Genuine vs suspicious verifications</p>
                            <ResponsiveContainer width="100%" height={280}>
                                <BarChart data={verificationTrends}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                                    <XAxis dataKey="name" tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }} />
                                    <YAxis tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }} />
                                    <Tooltip contentStyle={{ backgroundColor: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: '12px' }} />
                                    <Legend />
                                    <Bar dataKey="genuine" fill="#10b981" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="suspicious" fill="#ef4444" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </motion.div>
                    )}
                </div>
            )}

            {/* Geographic Distribution */}
            {showGeoChart && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
                    className="rounded-2xl border border-border bg-card p-6">
                    <h3 className="font-semibold mb-1">Geographic Distribution</h3>
                    <p className="text-sm text-muted-foreground mb-4">Verification locations worldwide</p>
                    <div className="flex flex-col lg:flex-row items-center gap-8">
                        <ResponsiveContainer width="100%" height={280}>
                            <PieChart>
                                <Pie data={geoDistribution} cx="50%" cy="50%" outerRadius={100} innerRadius={60} paddingAngle={4} dataKey="value" label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}>
                                    {geoDistribution.map((_, i) => (
                                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: '12px' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>
            )}

            {/* Consumer: simple tip card */}
            {role === 'consumer' && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                    className="rounded-2xl border border-primary/20 bg-primary/5 p-6">
                    <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                            <ScanLine className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                            <h3 className="font-semibold mb-1">Verify a Product</h3>
                            <p className="text-sm text-muted-foreground">
                                Head to <span className="font-medium text-primary">Scan & Track</span> from the sidebar to verify product authenticity by entering a product ID or scanning a QR code.
                            </p>
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
