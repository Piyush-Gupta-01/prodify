import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScanLine, Search, CheckCircle, AlertTriangle, Package, MapPin, Clock, ArrowRight, ExternalLink, Loader2 } from 'lucide-react';
import { api } from '@/services/api';
import type { Product } from '@/types';
import { mockTimeline } from '@/mockData';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { formatDate, shortenAddress, cn } from '@/lib/utils';

export function ScanTrackPage() {
    const [query, setQuery] = useState('');
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;
        setLoading(true);
        setSearched(true);
        try {
            const products = await api.getProducts();
            const found = products.find(
                p => p.id.toLowerCase() === query.trim().toLowerCase() ||
                    p.name.toLowerCase().includes(query.trim().toLowerCase())
            );
            setProduct(found || null);
        } catch {
            setProduct(null);
        } finally {
            setLoading(false);
        }
    };

    const timeline = product ? mockTimeline[product.id] || [] : [];
    const isGenuine = product?.status !== 'Suspicious';

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold">Scan & Track</h1>
                <p className="text-muted-foreground mt-1">Enter a product ID or name to verify authenticity and view its journey</p>
            </div>

            {/* Search Bar */}
            <motion.form
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={handleSearch}
                className="flex gap-3"
            >
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        placeholder="Enter product ID (e.g. PROD-A1B2C3) or product name..."
                        className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    />
                </div>
                <button
                    type="submit"
                    disabled={loading || !query.trim()}
                    className="px-6 py-3.5 rounded-2xl bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center gap-2"
                >
                    {loading ? (
                        <><Loader2 className="w-4 h-4 animate-spin" /> Scanning...</>
                    ) : (
                        <><ScanLine className="w-4 h-4" /> Verify</>
                    )}
                </button>
            </motion.form>

            {/* Quick Access */}
            {!searched && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                    className="rounded-2xl border border-border bg-card p-6">
                    <h3 className="font-semibold mb-4">Try These Products</h3>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {['PROD-A1B2C3', 'PROD-D4E5F6', 'PROD-G7H8I9', 'PROD-X9Y8Z7'].map(id => (
                            <button
                                key={id}
                                onClick={() => { setQuery(id); }}
                                className="flex items-center gap-3 px-4 py-3 rounded-xl border border-border hover:border-primary/30 hover:bg-muted/50 transition-all text-left"
                            >
                                <Package className="w-4 h-4 text-primary shrink-0" />
                                <span className="text-sm font-mono">{id}</span>
                                <ArrowRight className="w-4 h-4 text-muted-foreground ml-auto" />
                            </button>
                        ))}
                    </div>
                </motion.div>
            )}

            <AnimatePresence mode="wait">
                {loading && (
                    <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="flex flex-col items-center justify-center py-16">
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                            className="w-12 h-12 rounded-full border-3 border-primary/20 border-t-primary mb-4"
                        />
                        <p className="text-muted-foreground text-sm">Verifying product on blockchain...</p>
                    </motion.div>
                )}

                {!loading && searched && !product && (
                    <motion.div key="not-found" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        className="rounded-2xl border border-border bg-card p-12 text-center">
                        <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold mb-2">Product Not Found</h3>
                        <p className="text-muted-foreground text-sm">No product matches "{query}". Please check the ID and try again.</p>
                    </motion.div>
                )}

                {!loading && product && (
                    <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        className="space-y-6">
                        {/* Verification Status Banner */}
                        <div className={cn(
                            'rounded-2xl p-6 border flex items-center gap-4',
                            isGenuine
                                ? 'bg-emerald-500/5 border-emerald-500/20'
                                : 'bg-red-500/5 border-red-500/20'
                        )}>
                            <div className={cn(
                                'w-14 h-14 rounded-2xl flex items-center justify-center shrink-0',
                                isGenuine ? 'bg-emerald-500/10' : 'bg-red-500/10'
                            )}>
                                {isGenuine
                                    ? <CheckCircle className="w-7 h-7 text-emerald-500" />
                                    : <AlertTriangle className="w-7 h-7 text-red-500" />
                                }
                            </div>
                            <div>
                                <h3 className={cn('text-lg font-bold', isGenuine ? 'text-emerald-500' : 'text-red-500')}>
                                    {isGenuine ? 'Authentic Product ✓' : '⚠ Suspicious Product'}
                                </h3>
                                <p className="text-sm text-muted-foreground mt-0.5">
                                    {isGenuine
                                        ? 'This product has been verified on the blockchain and is authentic.'
                                        : 'This product has been flagged as potentially counterfeit. Exercise caution.'
                                    }
                                </p>
                            </div>
                        </div>

                        {/* Product Details */}
                        <div className="rounded-2xl border border-border bg-card p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-semibold text-lg">{product.name}</h3>
                                <StatusBadge status={product.status} />
                            </div>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                                <div>
                                    <p className="text-muted-foreground">Product ID</p>
                                    <p className="font-mono font-semibold mt-0.5">{product.id}</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground">Batch Number</p>
                                    <p className="font-mono font-semibold mt-0.5">{product.batchNumber}</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground">Category</p>
                                    <p className="font-semibold mt-0.5">{product.category}</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground">Manufacturer</p>
                                    <p className="font-semibold mt-0.5">{product.manufacturer}</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground">Manufacturing Date</p>
                                    <p className="font-semibold mt-0.5">{formatDate(product.manufacturingDate)}</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground">Verifications</p>
                                    <p className="font-semibold mt-0.5">{product.verificationCount} scans</p>
                                </div>
                                <div className="sm:col-span-2 lg:col-span-3">
                                    <p className="text-muted-foreground">Blockchain Transaction</p>
                                    <p className="font-mono text-xs mt-0.5 flex items-center gap-1">
                                        {shortenAddress(product.txHash)}
                                        <ExternalLink className="w-3 h-3 text-primary" />
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Supply Chain Timeline */}
                        {timeline.length > 0 && (
                            <div className="rounded-2xl border border-border bg-card p-6">
                                <h3 className="font-semibold mb-6">Supply Chain Journey</h3>
                                <div className="space-y-0">
                                    {timeline.map((event, i) => (
                                        <div key={event.id} className="flex gap-4">
                                            <div className="flex flex-col items-center">
                                                <div className={cn(
                                                    'w-3 h-3 rounded-full shrink-0 mt-1.5',
                                                    event.type === 'created' ? 'bg-blue-500' :
                                                        event.type === 'transferred' ? 'bg-amber-500' :
                                                            event.type === 'verified' ? 'bg-emerald-500' : 'bg-red-500'
                                                )} />
                                                {i < timeline.length - 1 && (
                                                    <div className="w-px flex-1 bg-border min-h-[40px]" />
                                                )}
                                            </div>
                                            <div className="pb-6">
                                                <p className="font-semibold text-sm">{event.title}</p>
                                                <p className="text-xs text-muted-foreground mt-0.5">{event.description}</p>
                                                <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground">
                                                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {event.location}</span>
                                                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {formatDate(event.timestamp)}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
