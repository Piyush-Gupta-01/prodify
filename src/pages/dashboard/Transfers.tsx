import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, MapPin, FileText, CheckCircle, Loader2, ArrowRight, Package, Wallet } from 'lucide-react';
import { api } from '@/services/api';
import type { Product, Transfer, UserRole } from '@/types';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useNotificationStore } from '@/stores/notificationStore';
import { formatDate, cn } from '@/lib/utils';

export function TransfersPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [transfers, setTransfers] = useState<Transfer[]>([]);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState<'initiate' | 'incoming'>('initiate');
    const [form, setForm] = useState({ productId: '', recipientAddress: '', recipientRole: 'distributor' as UserRole, location: '', notes: '' });
    const [txStep, setTxStep] = useState<'idle' | 'signing' | 'pending' | 'confirmed'>('idle');
    const addToast = useNotificationStore((s) => s.addToast);

    useEffect(() => {
        Promise.all([api.getProducts(), api.getTransfers()]).then(([p, t]) => { setProducts(p); setTransfers(t); setLoading(false); });
    }, []);

    const handleTransfer = async (e: React.FormEvent) => {
        e.preventDefault();
        const product = products.find(p => p.id === form.productId);
        if (!product) return;
        setTxStep('signing');
        await new Promise(r => setTimeout(r, 1500));
        setTxStep('pending');
        const transfer = await api.initiateTransfer({
            productId: form.productId, productName: product.name,
            fromAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18', fromName: 'TechManufact Inc.', fromRole: 'manufacturer',
            toAddress: form.recipientAddress, toName: 'Recipient', toRole: form.recipientRole, location: form.location, notes: form.notes,
        });
        setTransfers(prev => [transfer, ...prev]);
        setTxStep('confirmed');
        addToast({ title: 'Transfer Initiated!', message: `${product.name} transfer pending`, type: 'success' });
        setTimeout(() => { setTxStep('idle'); setForm({ productId: '', recipientAddress: '', recipientRole: 'distributor', location: '', notes: '' }); }, 3000);
    };

    const confirmReceipt = async (id: string) => {
        const c = await api.confirmTransfer(id);
        setTransfers(prev => prev.map(t => t.id === id ? c : t));
        addToast({ title: 'Confirmed!', message: 'Product received', type: 'success' });
    };

    return (
        <div className="space-y-6">
            <div><h1 className="text-2xl font-bold">Transfers</h1><p className="text-muted-foreground mt-1">Manage supply chain transfers</p></div>
            <div className="flex gap-1 p-1 rounded-xl bg-muted w-fit">
                {(['initiate', 'incoming'] as const).map(t => (
                    <button key={t} onClick={() => setTab(t)} className={cn('px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize', tab === t ? 'bg-card shadow-sm' : 'text-muted-foreground')}>
                        {t === 'initiate' ? 'Initiate Transfer' : 'Incoming Transfers'}
                    </button>
                ))}
            </div>
            <AnimatePresence mode="wait">
                {tab === 'initiate' && (
                    <motion.div key="init" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        {txStep === 'idle' ? (
                            <div className="rounded-2xl border border-border bg-card p-6 max-w-2xl">
                                <h2 className="text-lg font-semibold mb-6 flex items-center gap-2"><Send className="w-5 h-5 text-primary" /> Initiate Transfer</h2>
                                <form onSubmit={handleTransfer} className="space-y-5">
                                    <div><label className="block text-sm font-medium mb-2">Select Product *</label>
                                        <select required value={form.productId} onChange={e => setForm({ ...form, productId: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:border-primary outline-none text-sm">
                                            <option value="">Choose a product</option>
                                            {products.filter(p => p.status === 'Active').map(p => <option key={p.id} value={p.id}>{p.name} ({p.id})</option>)}
                                        </select>
                                    </div>
                                    <div><label className="block text-sm font-medium mb-2">Recipient Address *</label>
                                        <div className="relative"><Wallet className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                            <input required value={form.recipientAddress} onChange={e => setForm({ ...form, recipientAddress: e.target.value })} placeholder="0x..." className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background outline-none text-sm font-mono" />
                                        </div>
                                    </div>
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div><label className="block text-sm font-medium mb-2">Role *</label>
                                            <select value={form.recipientRole} onChange={e => setForm({ ...form, recipientRole: e.target.value as UserRole })} className="w-full px-4 py-2.5 rounded-xl border border-border bg-background outline-none text-sm">
                                                <option value="distributor">Distributor</option><option value="retailer">Retailer</option><option value="consumer">Consumer</option>
                                            </select>
                                        </div>
                                        <div><label className="block text-sm font-medium mb-2">Location</label>
                                            <div className="relative"><MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                                <input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="City, Country" className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background outline-none text-sm" />
                                            </div>
                                        </div>
                                    </div>
                                    <div><label className="block text-sm font-medium mb-2">Notes</label>
                                        <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} rows={2} placeholder="Additional notes..." className="w-full px-4 py-2.5 rounded-xl border border-border bg-background outline-none text-sm resize-none" />
                                    </div>
                                    <button type="submit" className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
                                        Initiate Transfer <ArrowRight className="w-4 h-4" />
                                    </button>
                                </form>
                            </div>
                        ) : (
                            <div className="rounded-2xl border border-border bg-card p-12 text-center max-w-2xl">
                                {txStep === 'signing' && <><Loader2 className="w-12 h-12 animate-spin text-amber-500 mx-auto mb-4" /><h2 className="text-lg font-bold">Awaiting Approval</h2></>}
                                {txStep === 'pending' && <><div className="w-16 h-16 mx-auto mb-4 rounded-full border-4 border-primary/20 border-t-primary animate-spin" /><h2 className="text-lg font-bold">Pending...</h2></>}
                                {txStep === 'confirmed' && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}><CheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-4" /><h2 className="text-lg font-bold">Transfer Initiated!</h2></motion.div>}
                            </div>
                        )}
                    </motion.div>
                )}
                {tab === 'incoming' && (
                    <motion.div key="in" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                        {transfers.map((t, i) => (
                            <motion.div key={t.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                                className="rounded-2xl border border-border bg-card p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                                <div className="flex-1"><div className="flex items-center gap-2 mb-1"><p className="font-semibold text-sm">{t.productName}</p><StatusBadge status={t.status} /></div>
                                    <p className="text-xs text-muted-foreground">From: {t.fromName} → {t.toName}</p>
                                    <p className="text-xs text-muted-foreground mt-1"><MapPin className="w-3 h-3 inline" /> {t.location} • {formatDate(t.timestamp)}</p>
                                </div>
                                {t.status === 'pending' && <button onClick={() => confirmReceipt(t.id)} className="px-4 py-2 rounded-xl bg-emerald-500 text-white text-sm font-medium hover:bg-emerald-600 transition-colors flex items-center gap-2 shrink-0"><CheckCircle className="w-4 h-4" /> Confirm</button>}
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
