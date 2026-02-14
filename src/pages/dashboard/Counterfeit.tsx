import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, AlertTriangle, MapPin, Clock, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, LineChart, Line } from 'recharts';
import { api } from '@/services/api';
import type { CounterfeitAlert } from '@/types';
import { SeverityBadge } from '@/components/ui/StatusBadge';
import { formatDate, cn } from '@/lib/utils';

const scanData = [
    { name: 'Mon', genuine: 89, suspicious: 4 }, { name: 'Tue', genuine: 95, suspicious: 7 },
    { name: 'Wed', genuine: 112, suspicious: 3 }, { name: 'Thu', genuine: 78, suspicious: 12 },
    { name: 'Fri', genuine: 134, suspicious: 5 }, { name: 'Sat', genuine: 56, suspicious: 2 },
    { name: 'Sun', genuine: 42, suspicious: 1 },
];

const riskTrend = [
    { name: 'W1', score: 12 }, { name: 'W2', score: 18 }, { name: 'W3', score: 25 },
    { name: 'W4', score: 15 }, { name: 'W5', score: 32 }, { name: 'W6', score: 28 },
    { name: 'W7', score: 42 },
];

export function CounterfeitPage() {
    const [alerts, setAlerts] = useState<CounterfeitAlert[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => { api.getAlerts().then(a => { setAlerts(a); setLoading(false); }); }, []);

    const stats = [
        { label: 'Suspicious Scans', value: 34, icon: AlertTriangle, color: 'text-amber-500 bg-amber-500/10' },
        { label: 'Location Mismatches', value: 12, icon: MapPin, color: 'text-red-500 bg-red-500/10' },
        { label: 'Multiple Scan Anomalies', value: 8, icon: Shield, color: 'text-orange-500 bg-orange-500/10' },
        { label: 'Avg Risk Score', value: 45, icon: TrendingUp, color: 'text-purple-500 bg-purple-500/10' },
    ];

    return (
        <div className="space-y-6">
            <div><h1 className="text-2xl font-bold">Counterfeit Detection</h1><p className="text-muted-foreground mt-1">Monitor suspicious activities and potential counterfeits</p></div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((s, i) => (
                    <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                        className="rounded-2xl border border-border bg-card p-5">
                        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center mb-3', s.color)}><s.icon className="w-5 h-5" /></div>
                        <p className="text-2xl font-bold">{s.value}</p>
                        <p className="text-sm text-muted-foreground">{s.label}</p>
                    </motion.div>
                ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="rounded-2xl border border-border bg-card p-6">
                    <h3 className="font-semibold mb-4">Daily Scan Analysis</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={scanData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                            <XAxis dataKey="name" tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }} />
                            <YAxis tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }} />
                            <Tooltip contentStyle={{ backgroundColor: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: '12px' }} />
                            <Legend /><Bar dataKey="genuine" fill="#10b981" radius={[4, 4, 0, 0]} /><Bar dataKey="suspicious" fill="#ef4444" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="rounded-2xl border border-border bg-card p-6">
                    <h3 className="font-semibold mb-4">Risk Score Trend</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={riskTrend}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                            <XAxis dataKey="name" tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }} />
                            <YAxis tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }} />
                            <Tooltip contentStyle={{ backgroundColor: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: '12px' }} />
                            <Line type="monotone" dataKey="score" stroke="#ef4444" strokeWidth={2} dot={{ fill: '#ef4444', r: 4 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </motion.div>
            </div>

            <div className="rounded-2xl border border-border bg-card overflow-hidden">
                <div className="p-5 border-b border-border"><h3 className="font-semibold">Recent Alerts</h3></div>
                <div className="divide-y divide-border">
                    {loading ? <div className="p-8 text-center text-muted-foreground">Loading...</div> :
                        alerts.map((a, i) => (
                            <motion.div key={a.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.1 }}
                                className="p-5 hover:bg-muted/30 transition-colors">
                                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <p className="font-semibold text-sm">{a.productName}</p>
                                            <SeverityBadge severity={a.severity} />
                                        </div>
                                        <p className="text-sm text-muted-foreground">{a.description}</p>
                                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                                            <span className="flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> {a.type}</span>
                                            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {a.location}</span>
                                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {formatDate(a.timestamp)}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="text-right"><p className="text-xs text-muted-foreground">Risk Score</p>
                                            <p className={cn('text-lg font-bold', a.riskScore >= 70 ? 'text-red-500' : a.riskScore >= 40 ? 'text-amber-500' : 'text-emerald-500')}>{a.riskScore}</p>
                                        </div>
                                        <div className="w-16 h-2 rounded-full bg-muted overflow-hidden">
                                            <div className={cn('h-full rounded-full', a.riskScore >= 70 ? 'bg-red-500' : a.riskScore >= 40 ? 'bg-amber-500' : 'bg-emerald-500')} style={{ width: `${a.riskScore}%` }} />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                </div>
            </div>
        </div>
    );
}
