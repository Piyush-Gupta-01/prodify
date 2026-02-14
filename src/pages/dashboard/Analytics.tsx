import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Globe, Package } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { monthlyRegistrations, verificationTrends, geoDistribution } from '@/mockData';
import { SkeletonCard } from '@/components/ui/Skeleton';

const COLORS = ['#8b5cf6', '#06b6d4', '#f59e0b', '#ef4444', '#10b981'];

const categoryData = [
    { name: 'Electronics', products: 245, verifications: 3200 },
    { name: 'Pharma', products: 189, verifications: 4100 },
    { name: 'Fashion', products: 156, verifications: 2800 },
    { name: 'Cosmetics', products: 134, verifications: 1900 },
    { name: 'Safety', products: 98, verifications: 1200 },
    { name: 'Energy', products: 25, verifications: 650 },
];

export function AnalyticsPage() {
    const [loading, setLoading] = useState(true);
    useEffect(() => { const t = setTimeout(() => setLoading(false), 600); return () => clearTimeout(t); }, []);

    if (loading) return (
        <div className="space-y-6"><div><h1 className="text-2xl font-bold">Analytics</h1></div>
            <div className="grid lg:grid-cols-2 gap-6">{Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} className="h-80" />)}</div>
        </div>
    );

    return (
        <div className="space-y-6">
            <div><h1 className="text-2xl font-bold">Analytics</h1><p className="text-muted-foreground mt-1">Product and verification analytics</p></div>

            <div className="grid lg:grid-cols-2 gap-6">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-border bg-card p-6">
                    <h3 className="font-semibold mb-1 flex items-center gap-2"><TrendingUp className="w-4 h-4 text-primary" /> Registration Growth</h3>
                    <p className="text-sm text-muted-foreground mb-4">Monthly product registrations</p>
                    <ResponsiveContainer width="100%" height={280}>
                        <AreaChart data={monthlyRegistrations}>
                            <defs><linearGradient id="grad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} /><stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} /></linearGradient></defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                            <XAxis dataKey="name" tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }} />
                            <YAxis tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }} />
                            <Tooltip contentStyle={{ backgroundColor: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: '12px' }} />
                            <Area type="monotone" dataKey="value" stroke="#8b5cf6" strokeWidth={2} fill="url(#grad)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-2xl border border-border bg-card p-6">
                    <h3 className="font-semibold mb-1 flex items-center gap-2"><BarChart3 className="w-4 h-4 text-primary" /> Verification Trends</h3>
                    <p className="text-sm text-muted-foreground mb-4">Genuine vs suspicious scans</p>
                    <ResponsiveContainer width="100%" height={280}>
                        <BarChart data={verificationTrends}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                            <XAxis dataKey="name" tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }} />
                            <YAxis tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }} />
                            <Tooltip contentStyle={{ backgroundColor: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: '12px' }} />
                            <Legend /><Bar dataKey="genuine" fill="#10b981" radius={[4, 4, 0, 0]} /><Bar dataKey="suspicious" fill="#ef4444" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="rounded-2xl border border-border bg-card p-6">
                    <h3 className="font-semibold mb-1 flex items-center gap-2"><Globe className="w-4 h-4 text-primary" /> Geographic Distribution</h3>
                    <p className="text-sm text-muted-foreground mb-4">Verifications by region</p>
                    <ResponsiveContainer width="100%" height={280}>
                        <PieChart><Pie data={geoDistribution} cx="50%" cy="50%" outerRadius={100} innerRadius={60} paddingAngle={4} dataKey="value" label={({ name, percent = 0 }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                            {geoDistribution.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                        </Pie><Tooltip contentStyle={{ backgroundColor: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: '12px' }} /></PieChart>
                    </ResponsiveContainer>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="rounded-2xl border border-border bg-card p-6">
                    <h3 className="font-semibold mb-1 flex items-center gap-2"><Package className="w-4 h-4 text-primary" /> By Category</h3>
                    <p className="text-sm text-muted-foreground mb-4">Products per category</p>
                    <ResponsiveContainer width="100%" height={280}>
                        <BarChart data={categoryData} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                            <XAxis type="number" tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }} />
                            <YAxis type="category" dataKey="name" tick={{ fill: 'var(--color-muted-foreground)', fontSize: 11 }} width={80} />
                            <Tooltip contentStyle={{ backgroundColor: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: '12px' }} />
                            <Bar dataKey="products" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>
            </div>
        </div>
    );
}
