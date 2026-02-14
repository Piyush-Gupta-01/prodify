import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { ProdifyLogo } from '@/components/ui/ProdifyLogo';
import { useAuthStore } from '@/stores/authStore';

export function LoginPage() {
    const [email, setEmail] = useState('alex@prodify.io');
    const [password, setPassword] = useState('password123');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const login = useAuthStore((s) => s.login);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        await login(email, password);

        // After login, check how many companies the user belongs to
        const { companies, activeCompany } = useAuthStore.getState();
        setLoading(false);

        if (companies.length > 1 && !activeCompany) {
            navigate('/select-company');
        } else {
            navigate('/dashboard');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 bg-background relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--color-primary)_0%,_transparent_50%)] opacity-10" />
            <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md relative"
            >
                <div className="text-center mb-8">
                    <Link to="/" className="inline-flex items-center gap-2 mb-6">
                        <ProdifyLogo className="w-10 h-10 rounded-xl" />
                        <span className="text-2xl font-bold">Prodify</span>
                    </Link>
                    <h1 className="text-2xl font-bold mb-2">Welcome back</h1>
                    <p className="text-muted-foreground">Sign in to your account</p>
                </div>

                <div className="rounded-2xl border border-border bg-card/80 backdrop-blur-xl p-8 shadow-xl">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium mb-2">Email</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm transition-colors" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-border bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm transition-colors" />
                                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>

                        {/* Demo accounts hint */}
                        <div className="rounded-xl bg-muted/50 border border-border p-3">
                            <p className="text-xs font-medium text-muted-foreground mb-1.5">Demo Accounts</p>
                            <div className="space-y-1">
                                {[
                                    { email: 'alex@prodify.io', note: '2 companies' },
                                    { email: 'sarah@distri.co', note: 'Distributor' },
                                    { email: 'james@retail.com', note: 'Retailer' },
                                    { email: 'emily@consumer.io', note: 'Consumer' },
                                ].map((demo) => (
                                    <button
                                        key={demo.email}
                                        type="button"
                                        onClick={() => setEmail(demo.email)}
                                        className="flex items-center justify-between w-full text-xs px-2 py-1 rounded-lg hover:bg-muted transition-colors"
                                    >
                                        <span className="font-mono text-primary">{demo.email}</span>
                                        <span className="text-muted-foreground">{demo.note}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button type="submit" disabled={loading}
                            className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-50">
                            {loading ? (
                                <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
                            ) : (
                                <>Sign In <ArrowRight className="w-4 h-4" /></>
                            )}
                        </button>
                    </form>
                </div>

                <p className="text-center text-sm text-muted-foreground mt-6">
                    Don't have an account?{' '}
                    <Link to="/signup" className="text-primary font-medium hover:underline">Sign up</Link>
                </p>
            </motion.div>
        </div>
    );
}
