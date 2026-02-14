import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Download, MoreHorizontal, X, ExternalLink, Clock, MapPin, User, Hash } from 'lucide-react';
import { api } from '@/services/api';
import type { Product, TimelineEvent } from '@/types';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { SkeletonTable } from '@/components/ui/Skeleton';
import { shortenAddress, formatDate, cn } from '@/lib/utils';

const timelineColors = {
    created: 'bg-blue-500',
    transferred: 'bg-amber-500',
    verified: 'bg-emerald-500',
    alert: 'bg-red-500',
};

export function MyProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [timeline, setTimeline] = useState<TimelineEvent[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const perPage = 5;

    useEffect(() => {
        api.getProducts().then((data) => { setProducts(data); setLoading(false); });
    }, []);

    const filtered = products.filter(p => {
        const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.id.toLowerCase().includes(search.toLowerCase()) || p.batchNumber.toLowerCase().includes(search.toLowerCase());
        const matchStatus = statusFilter === 'all' || p.status === statusFilter;
        return matchSearch && matchStatus;
    });

    const totalPages = Math.ceil(filtered.length / perPage);
    const paginated = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);

    const openProduct = async (product: Product) => {
        setSelectedProduct(product);
        const tl = await api.getTimeline(product.id);
        setTimeline(tl);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold">My Products</h1>
                    <p className="text-muted-foreground mt-1">{products.length} products registered</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border hover:bg-muted transition-colors text-sm shrink-0">
                    <Download className="w-4 h-4" /> Export CSV
                </button>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input value={search} onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }} placeholder="Search by name, ID, or batch..."
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm" />
                </div>
                <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-muted-foreground" />
                    {['all', 'Active', 'In Transfer', 'Suspicious', 'Completed'].map(s => (
                        <button key={s} onClick={() => { setStatusFilter(s); setCurrentPage(1); }}
                            className={cn('px-3 py-1.5 rounded-lg text-sm transition-colors', statusFilter === s ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-muted/80 text-muted-foreground')}>
                            {s === 'all' ? 'All' : s}
                        </button>
                    ))}
                </div>
            </div>

            {/* Table */}
            {loading ? <SkeletonTable /> : (
                <div className="rounded-2xl border border-border bg-card overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-border bg-muted/30">
                                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Product</th>
                                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden sm:table-cell">Batch</th>
                                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden md:table-cell">Owner</th>
                                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden lg:table-cell">Verifications</th>
                                    <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginated.map((p, i) => (
                                    <motion.tr key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
                                        className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors cursor-pointer" onClick={() => openProduct(p)}>
                                        <td className="px-4 py-4">
                                            <div>
                                                <p className="font-medium text-sm">{p.name}</p>
                                                <p className="text-xs text-muted-foreground font-mono">{p.id}</p>
                                            </div>
                                        </td>
                                        <td className="px-4 py-4 hidden sm:table-cell text-sm text-muted-foreground">{p.batchNumber}</td>
                                        <td className="px-4 py-4"><StatusBadge status={p.status} /></td>
                                        <td className="px-4 py-4 hidden md:table-cell text-sm text-muted-foreground">{shortenAddress(p.currentOwnerAddress)}</td>
                                        <td className="px-4 py-4 hidden lg:table-cell text-sm font-medium">{p.verificationCount}</td>
                                        <td className="px-4 py-4 text-right">
                                            <button className="p-1.5 rounded-lg hover:bg-muted transition-colors" onClick={(e) => { e.stopPropagation(); openProduct(p); }}>
                                                <MoreHorizontal className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {/* Pagination */}
                    <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-muted/20">
                        <p className="text-sm text-muted-foreground">Showing {(currentPage - 1) * perPage + 1}–{Math.min(currentPage * perPage, filtered.length)} of {filtered.length}</p>
                        <div className="flex gap-1">
                            {Array.from({ length: totalPages }).map((_, i) => (
                                <button key={i} onClick={() => setCurrentPage(i + 1)}
                                    className={cn('w-8 h-8 rounded-lg text-sm transition-colors', currentPage === i + 1 ? 'bg-primary text-primary-foreground' : 'hover:bg-muted')}>
                                    {i + 1}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Product Detail Drawer / Modal */}
            <AnimatePresence>
                {selectedProduct && (
                    <div className="fixed inset-0 z-50 flex justify-end">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedProduct(null)} />
                        <motion.div
                            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25 }}
                            className="relative w-full max-w-lg bg-card border-l border-border overflow-y-auto"
                        >
                            <div className="sticky top-0 bg-card/95 backdrop-blur-sm z-10 p-6 border-b border-border flex items-center justify-between">
                                <h2 className="text-lg font-semibold">{selectedProduct.name}</h2>
                                <button onClick={() => setSelectedProduct(null)} className="p-1.5 rounded-lg hover:bg-muted"><X className="w-5 h-5" /></button>
                            </div>
                            <div className="p-6 space-y-6">
                                {/* Details Grid */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-3 rounded-xl bg-muted/50">
                                        <p className="text-xs text-muted-foreground flex items-center gap-1"><Hash className="w-3 h-3" /> Product ID</p>
                                        <p className="text-sm font-mono font-semibold mt-1">{selectedProduct.id}</p>
                                    </div>
                                    <div className="p-3 rounded-xl bg-muted/50">
                                        <p className="text-xs text-muted-foreground">Status</p>
                                        <div className="mt-1"><StatusBadge status={selectedProduct.status} /></div>
                                    </div>
                                    <div className="p-3 rounded-xl bg-muted/50">
                                        <p className="text-xs text-muted-foreground flex items-center gap-1"><User className="w-3 h-3" /> Owner</p>
                                        <p className="text-sm font-medium mt-1">{selectedProduct.currentOwner}</p>
                                        <p className="text-xs text-muted-foreground font-mono">{shortenAddress(selectedProduct.currentOwnerAddress)}</p>
                                    </div>
                                    <div className="p-3 rounded-xl bg-muted/50">
                                        <p className="text-xs text-muted-foreground">Category</p>
                                        <p className="text-sm font-medium mt-1">{selectedProduct.category}</p>
                                    </div>
                                </div>

                                {/* Blockchain Details */}
                                <div>
                                    <h3 className="font-semibold mb-3">Blockchain Details</h3>
                                    <div className="space-y-3">
                                        <div className="p-3 rounded-xl bg-muted/50">
                                            <p className="text-xs text-muted-foreground">Transaction Hash</p>
                                            <p className="text-xs font-mono mt-1 flex items-center gap-1">{selectedProduct.txHash} <ExternalLink className="w-3 h-3 text-primary" /></p>
                                        </div>
                                        <div className="p-3 rounded-xl bg-muted/50">
                                            <p className="text-xs text-muted-foreground">IPFS Hash</p>
                                            <p className="text-xs font-mono mt-1">{selectedProduct.ipfsHash}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Timeline */}
                                <div>
                                    <h3 className="font-semibold mb-4">Supply Chain Timeline</h3>
                                    <div className="space-y-0 relative">
                                        <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-border" />
                                        {timeline.map((event, i) => (
                                            <motion.div key={event.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                                                className="relative pl-8 pb-6 last:pb-0">
                                                <div className={cn('absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center ring-4 ring-card', timelineColors[event.type])}>
                                                    <div className="w-2 h-2 rounded-full bg-white" />
                                                </div>
                                                <div>
                                                    <p className="font-medium text-sm">{event.title}</p>
                                                    <p className="text-xs text-muted-foreground mt-0.5">{event.description}</p>
                                                    <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                                                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {formatDate(event.timestamp)}</span>
                                                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {event.location}</span>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
