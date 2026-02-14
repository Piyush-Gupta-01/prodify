import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Command, ArrowRight, Package, BarChart3, Send, Shield, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const commands = [
    { id: '1', label: 'Overview', icon: BarChart3, path: '/dashboard' },
    { id: '2', label: 'Register Product', icon: Package, path: '/dashboard/register' },
    { id: '3', label: 'My Products', icon: Package, path: '/dashboard/products' },
    { id: '4', label: 'Transfers', icon: Send, path: '/dashboard/transfers' },
    { id: '5', label: 'Analytics', icon: BarChart3, path: '/dashboard/analytics' },
    { id: '6', label: 'Counterfeit Detection', icon: Shield, path: '/dashboard/counterfeit' },
    { id: '7', label: 'Settings', icon: Settings, path: '/dashboard/settings' },
];

export function CommandPalette() {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState('');
    const navigate = useNavigate();

    const filtered = commands.filter(c =>
        c.label.toLowerCase().includes(query.toLowerCase())
    );

    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            e.preventDefault();
            setIsOpen(o => !o);
        }
        if (e.key === 'Escape') setIsOpen(false);
    }, []);

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleKeyDown]);

    const select = (path: string) => {
        navigate(path);
        setIsOpen(false);
        setQuery('');
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border bg-muted/50 hover:bg-muted text-muted-foreground text-sm transition-colors"
            >
                <Search className="w-4 h-4" />
                <span>Search...</span>
                <kbd className="ml-2 flex items-center gap-0.5 text-xs bg-background px-1.5 py-0.5 rounded border border-border">
                    <Command className="w-3 h-3" />K
                </kbd>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <div className="fixed inset-0 z-[60] flex items-start justify-center pt-[15vh]">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                            onClick={() => setIsOpen(false)}
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: -20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: -20 }}
                            className="relative w-full max-w-lg rounded-2xl border border-border bg-card shadow-2xl overflow-hidden"
                        >
                            <div className="flex items-center gap-3 px-4 border-b border-border">
                                <Search className="w-5 h-5 text-muted-foreground" />
                                <input
                                    autoFocus
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Type a command or search..."
                                    className="flex-1 py-4 text-sm bg-transparent outline-none placeholder:text-muted-foreground"
                                />
                            </div>
                            <div className="max-h-64 overflow-y-auto p-2">
                                {filtered.map((cmd) => (
                                    <button
                                        key={cmd.id}
                                        onClick={() => select(cmd.path)}
                                        className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg hover:bg-muted text-sm transition-colors group"
                                    >
                                        <cmd.icon className="w-4 h-4 text-muted-foreground" />
                                        <span className="flex-1 text-left">{cmd.label}</span>
                                        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground" />
                                    </button>
                                ))}
                                {filtered.length === 0 && (
                                    <p className="text-center text-sm text-muted-foreground py-6">No results found</p>
                                )}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}
