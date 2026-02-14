import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Calendar, DollarSign, Hash, FileText, Upload, CheckCircle, Loader2, ExternalLink, Download, QrCode } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { useNotificationStore } from '@/stores/notificationStore';
import { api } from '@/services/api';
import { cn } from '@/lib/utils';

type Step = 'form' | 'signing' | 'pending' | 'confirmed';

export function RegisterProductPage() {
    const [step, setStep] = useState<Step>('form');
    const [form, setForm] = useState({
        name: '', batchNumber: '', manufacturingDate: '', category: '', price: '', description: '',
    });
    const [result, setResult] = useState<{ productId: string; txHash: string; ipfsHash: string } | null>(null);
    const addToast = useNotificationStore((s) => s.addToast);

    const categories = ['Electronics', 'Pharma', 'Fashion', 'Cosmetics', 'Safety', 'Food & Beverage', 'Chemicals', 'Energy'];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Step 1: MetaMask signature simulation
        setStep('signing');
        await new Promise(r => setTimeout(r, 2000));

        // Step 2: Pending transaction
        setStep('pending');
        const res = await api.registerProduct({
            name: form.name,
            batchNumber: form.batchNumber,
            manufacturingDate: form.manufacturingDate,
            category: form.category,
            price: parseFloat(form.price),
            description: form.description,
        });

        setResult({ productId: res.product.id, txHash: res.txHash, ipfsHash: res.ipfsHash });
        setStep('confirmed');
        addToast({ title: 'Product Registered!', message: `${form.name} registered on Sepolia`, type: 'success' });
    };

    const resetForm = () => {
        setStep('form');
        setForm({ name: '', batchNumber: '', manufacturingDate: '', category: '', price: '', description: '' });
        setResult(null);
    };

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div>
                <h1 className="text-2xl font-bold">Register Product</h1>
                <p className="text-muted-foreground mt-1">Add a new product to the blockchain</p>
            </div>

            <AnimatePresence mode="wait">
                {step === 'form' && (
                    <motion.div key="form" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                        className="rounded-2xl border border-border bg-card p-6 sm:p-8">
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2">Product Name *</label>
                                    <div className="relative">
                                        <Package className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                        <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="EcoVolt Battery Pro"
                                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2">Batch Number *</label>
                                    <div className="relative">
                                        <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                        <input required value={form.batchNumber} onChange={(e) => setForm({ ...form, batchNumber: e.target.value })} placeholder="BAT-2024-001"
                                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm" />
                                    </div>
                                </div>
                            </div>
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2">Manufacturing Date *</label>
                                    <div className="relative">
                                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                        <input required type="date" value={form.manufacturingDate} onChange={(e) => setForm({ ...form, manufacturingDate: e.target.value })}
                                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2">Category *</label>
                                    <select required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                                        className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm">
                                        <option value="">Select category</option>
                                        {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2">Price (USD) *</label>
                                    <div className="relative">
                                        <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                        <input required type="number" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="299.99"
                                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2">Upload Images</label>
                                    <label className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-border bg-background cursor-pointer hover:bg-muted transition-colors text-sm text-muted-foreground">
                                        <Upload className="w-4 h-4" /> Choose files
                                        <input type="file" multiple className="hidden" />
                                    </label>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">Description</label>
                                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Product description..."
                                    rows={3} className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm resize-none" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">Upload Certificates</label>
                                <label className="flex items-center gap-2 px-4 py-6 rounded-xl border border-dashed border-border bg-background cursor-pointer hover:bg-muted transition-colors text-center justify-center text-sm text-muted-foreground">
                                    <FileText className="w-4 h-4" /> Drag & drop certificates or click to browse
                                    <input type="file" multiple className="hidden" />
                                </label>
                            </div>
                            <button type="submit"
                                className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
                                Register on Blockchain <ExternalLink className="w-4 h-4" />
                            </button>
                        </form>
                    </motion.div>
                )}

                {step === 'signing' && (
                    <motion.div key="signing" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                        className="rounded-2xl border border-border bg-card p-12 text-center">
                        <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                            <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
                                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='white'%3E%3Cpath d='M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5'/%3E%3C/svg%3E" alt="" className="w-10 h-10" />
                            </motion.div>
                        </div>
                        <h2 className="text-xl font-bold mb-2">MetaMask Signature Request</h2>
                        <p className="text-muted-foreground">Please confirm the signature in your wallet...</p>
                        <motion.div className="mt-6 flex justify-center">
                            <Loader2 className="w-6 h-6 animate-spin text-primary" />
                        </motion.div>
                    </motion.div>
                )}

                {step === 'pending' && (
                    <motion.div key="pending" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                        className="rounded-2xl border border-border bg-card p-12 text-center">
                        <div className="w-20 h-20 mx-auto mb-6 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
                        <h2 className="text-xl font-bold mb-2">Transaction Pending</h2>
                        <p className="text-muted-foreground">Waiting for confirmation on Sepolia Testnet...</p>
                        <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                            <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                            Mining transaction...
                        </div>
                    </motion.div>
                )}

                {step === 'confirmed' && result && (
                    <motion.div key="confirmed" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                        className="rounded-2xl border border-border bg-card overflow-hidden">
                        <div className="bg-gradient-to-r from-emerald-500/10 to-green-500/10 p-8 text-center border-b border-border">
                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }}>
                                <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                            </motion.div>
                            <h2 className="text-2xl font-bold mb-2">Transaction Confirmed!</h2>
                            <p className="text-muted-foreground">Product registered on Sepolia Testnet</p>
                        </div>
                        <div className="p-8 space-y-6">
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div className="p-4 rounded-xl bg-muted/50">
                                    <p className="text-xs text-muted-foreground mb-1">Product ID</p>
                                    <p className="text-sm font-mono font-semibold">{result.productId}</p>
                                </div>
                                <div className="p-4 rounded-xl bg-muted/50">
                                    <p className="text-xs text-muted-foreground mb-1">Transaction Hash</p>
                                    <p className="text-sm font-mono truncate">{result.txHash}</p>
                                </div>
                                <div className="p-4 rounded-xl bg-muted/50 sm:col-span-2">
                                    <p className="text-xs text-muted-foreground mb-1">IPFS Hash</p>
                                    <p className="text-sm font-mono truncate">{result.ipfsHash}</p>
                                </div>
                            </div>
                            <div className="flex flex-col items-center gap-4">
                                <div className="p-4 bg-white rounded-2xl">
                                    <QRCodeSVG value={`https://prodify.io/verify/${result.productId}`} size={180} level="H" />
                                </div>
                                <div className="flex gap-3">
                                    <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border hover:bg-muted transition-colors text-sm">
                                        <Download className="w-4 h-4" /> Download QR
                                    </button>
                                    <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border hover:bg-muted transition-colors text-sm">
                                        <QrCode className="w-4 h-4" /> Print Label
                                    </button>
                                </div>
                            </div>
                            <button onClick={resetForm}
                                className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors">
                                Register Another Product
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
