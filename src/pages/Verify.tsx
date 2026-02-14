import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, ShieldAlert, Clock, MapPin, Package, User, Hash, AlertTriangle, ExternalLink } from 'lucide-react';
import { ProdifyLogo } from '@/components/ui/ProdifyLogo';
import { api } from '@/services/api';
import type { Product, TimelineEvent } from '@/types';
import { formatDate, shortenAddress, cn } from '@/lib/utils';
import { Link } from 'react-router-dom';
import { SkeletonCard } from '@/components/ui/Skeleton';

const timelineColors = { created: 'bg-blue-500', transferred: 'bg-amber-500', verified: 'bg-emerald-500', alert: 'bg-red-500' };

export function VerifyPage() {
    const { productId } = useParams<{ productId: string }>();
    const [product, setProduct] = useState<Product | null>(null);
    const [timeline, setTimeline] = useState<TimelineEvent[]>([]);
    const [isGenuine, setIsGenuine] = useState(true);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!productId) return;
        api.verifyProduct(productId).then(res => {
            setProduct(res.product || null);
            setTimeline(res.timeline);
            setIsGenuine(res.isGenuine);
            setLoading(false);
        });
    }, [productId]);

    if (loading) return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
            <div className="w-full max-w-lg space-y-4">
                <SkeletonCard className="h-40" /><SkeletonCard className="h-60" /><SkeletonCard className="h-40" />
            </div>
        </div>
    );

    if (!product) return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
            <div className="text-center"><ShieldAlert className="w-16 h-16 text-red-500 mx-auto mb-4" /><h1 className="text-2xl font-bold mb-2">Product Not Found</h1><p className="text-muted-foreground">The product ID does not exist.</p></div>
        </div>
    );

    return (
        <div className="min-h-screen bg-background">
            <nav className="border-b border-border bg-background/80 backdrop-blur-xl">
                <div className="max-w-3xl mx-auto px-4 h-14 flex items-center">
                    <Link to="/" className="flex items-center gap-2"><ProdifyLogo className="w-8 h-8 rounded-lg" /><span className="font-bold">Prodify</span></Link>
                </div>
            </nav>

            <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
                {/* Authenticity Badge */}
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                    className={cn('rounded-2xl p-8 text-center border', isGenuine ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-red-500/5 border-red-500/20')}>
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.3 }}>
                        {isGenuine ? <ShieldCheck className="w-20 h-20 text-emerald-500 mx-auto mb-4" /> : <ShieldAlert className="w-20 h-20 text-red-500 mx-auto mb-4" />}
                    </motion.div>
                    <h1 className={cn('text-3xl font-bold mb-2', isGenuine ? 'text-emerald-500' : 'text-red-500')}>
                        {isGenuine ? 'Authentic Product' : '⚠️ Suspicious Activity Detected'}
                    </h1>
                    <p className="text-muted-foreground">{isGenuine ? 'This product has been verified on the Ethereum blockchain' : 'Multiple anomalies detected — this product may be counterfeit'}</p>
                </motion.div>

                {!isGenuine && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                        className="rounded-2xl border border-red-500/20 bg-red-500/5 p-5 flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                        <div>
                            <p className="font-semibold text-red-500">Warning: Suspicious Activity</p>
                            <p className="text-sm text-muted-foreground mt-1">This product has been scanned {product.verificationCount} times with location anomalies detected. Report this product if you believe it is counterfeit.</p>
                        </div>
                    </motion.div>
                )}

                {/* Product Details */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                    className="rounded-2xl border border-border bg-card p-6">
                    <h2 className="font-semibold mb-4">Product Details</h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="p-3 rounded-xl bg-muted/50"><p className="text-xs text-muted-foreground flex items-center gap-1"><Package className="w-3 h-3" /> Product</p><p className="text-sm font-semibold mt-1">{product.name}</p></div>
                        <div className="p-3 rounded-xl bg-muted/50"><p className="text-xs text-muted-foreground flex items-center gap-1"><Hash className="w-3 h-3" /> Batch</p><p className="text-sm font-mono font-semibold mt-1">{product.batchNumber}</p></div>
                        <div className="p-3 rounded-xl bg-muted/50"><p className="text-xs text-muted-foreground flex items-center gap-1"><User className="w-3 h-3" /> Manufacturer</p><p className="text-sm font-semibold mt-1">{product.manufacturer}</p><p className="text-xs text-muted-foreground font-mono">{shortenAddress(product.manufacturerAddress)}</p></div>
                        <div className="p-3 rounded-xl bg-muted/50"><p className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="w-3 h-3" /> Manufactured</p><p className="text-sm font-semibold mt-1">{formatDate(product.manufacturingDate)}</p></div>
                        <div className="p-3 rounded-xl bg-muted/50"><p className="text-xs text-muted-foreground">Current Owner</p><p className="text-sm font-semibold mt-1">{product.currentOwner}</p><p className="text-xs text-muted-foreground font-mono">{shortenAddress(product.currentOwnerAddress)}</p></div>
                        <div className="p-3 rounded-xl bg-muted/50"><p className="text-xs text-muted-foreground">Verifications</p><p className="text-sm font-bold mt-1">{product.verificationCount}</p></div>
                    </div>
                    <div className="mt-4 p-3 rounded-xl bg-muted/50">
                        <p className="text-xs text-muted-foreground">Transaction Hash</p>
                        <p className="text-xs font-mono mt-1 flex items-center gap-1">{product.txHash} <ExternalLink className="w-3 h-3 text-primary" /></p>
                    </div>
                </motion.div>

                {/* Supply Chain Timeline */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
                    className="rounded-2xl border border-border bg-card p-6">
                    <h2 className="font-semibold mb-6">Supply Chain Journey</h2>
                    <div className="relative">
                        <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-border" />
                        {timeline.map((event, i) => (
                            <motion.div key={event.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 + i * 0.15 }}
                                className="relative pl-8 pb-6 last:pb-0">
                                <div className={cn('absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center ring-4 ring-card', timelineColors[event.type])}>
                                    <div className="w-2 h-2 rounded-full bg-white" />
                                </div>
                                <div>
                                    <p className="font-medium text-sm">{event.title}</p>
                                    <p className="text-xs text-muted-foreground mt-0.5">{event.description}</p>
                                    <p className="text-xs text-muted-foreground mt-1 flex items-center gap-3">
                                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{formatDate(event.timestamp)}</span>
                                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{event.location}</span>
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
