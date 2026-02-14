import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ProdifyLogo } from '@/components/ui/ProdifyLogo';
import {
    Shield, Package, Truck, Scan, ChevronRight, CheckCircle,
    Factory, Pill, Shirt, Cpu, Zap, ArrowRight, Globe, Lock, BarChart3,
    Sun, Moon, Github
} from 'lucide-react';
import { useThemeStore } from '@/stores/themeStore';

const fadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
};

const stagger = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
};

const features = [
    { icon: Package, title: 'Product Registration', desc: 'Register products on the Ethereum blockchain with immutable records, IPFS storage, and unique QR codes.' },
    { icon: Truck, title: 'Supply Chain Tracking', desc: 'Track every handoff from manufacturer to consumer with real-time location updates and chain-of-custody proof.' },
    { icon: Scan, title: 'Consumer Verification', desc: 'Instant QR code verification lets consumers confirm product authenticity from their smartphone.' },
    { icon: Shield, title: 'Counterfeit Detection', desc: 'AI-powered anomaly detection identifies suspicious scan patterns, location mismatches, and potential counterfeits.' },
];

const steps = [
    { step: '01', title: 'Register', desc: 'Manufacturer registers product on the blockchain, generating a unique digital certificate and QR code.', icon: Package },
    { step: '02', title: 'Track', desc: 'Each supply chain transfer is recorded as a blockchain transaction, creating an immutable audit trail.', icon: Truck },
    { step: '03', title: 'Verify', desc: 'Consumers scan the QR code to instantly verify authenticity and view the complete product journey.', icon: Scan },
];

const industries = [
    { icon: Pill, name: 'Pharmaceuticals', desc: 'Drug authentication & cold chain tracking' },
    { icon: Cpu, name: 'Electronics', desc: 'Component traceability & warranty verification' },
    { icon: Shirt, name: 'Fashion & Luxury', desc: 'Brand protection & provenance certificates' },
    { icon: Factory, name: 'Manufacturing', desc: 'Parts tracking & quality assurance' },
    { icon: Zap, name: 'Energy', desc: 'Solar panel & battery certification' },
    { icon: Globe, name: 'Agriculture', desc: 'Farm-to-table supply chain transparency' },
];

const pricing = [
    {
        name: 'Starter', price: '$49', period: '/mo', desc: 'For small manufacturers getting started',
        features: ['Up to 100 products', '5 team members', 'Basic analytics', 'Email support', 'QR code generation'],
        cta: 'Start Free Trial', highlight: false,
    },
    {
        name: 'Professional', price: '$199', period: '/mo', desc: 'For growing businesses needing more power',
        features: ['Up to 5,000 products', '25 team members', 'Advanced analytics', 'Priority support', 'API access', 'White-label options', 'Counterfeit detection'],
        cta: 'Get Started', highlight: true,
    },
    {
        name: 'Enterprise', price: 'Custom', period: '', desc: 'For large organizations with custom needs',
        features: ['Unlimited products', 'Unlimited team members', 'Custom integrations', 'Dedicated account manager', 'On-premise deployment', 'SLA guarantee', 'Custom smart contracts'],
        cta: 'Contact Sales', highlight: false,
    },
];

export function LandingPage() {
    const { theme, toggleTheme } = useThemeStore();

    return (
        <div className="min-h-screen bg-background">
            {/* Navbar */}
            <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2">
                        <ProdifyLogo className="w-9 h-9 rounded-xl" />
                        <span className="text-xl font-bold">Prodify</span>
                    </Link>
                    <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
                        <a href="#features" className="hover:text-foreground transition-colors">Features</a>
                        <a href="#how-it-works" className="hover:text-foreground transition-colors">How It Works</a>
                        <a href="#industries" className="hover:text-foreground transition-colors">Industries</a>
                        <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
                    </div>
                    <div className="flex items-center gap-3">
                        <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-muted transition-colors">
                            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>
                        <Link to="/login" className="text-sm font-medium hover:text-primary transition-colors">Log in</Link>
                        <Link to="/signup" className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
                            Get Started
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <section className="relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-primary)_0%,_transparent_50%)] opacity-10" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--color-chart-1)_0%,_transparent_50%)] opacity-10" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-28 relative">
                    <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center max-w-4xl mx-auto">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm mb-8">
                            <Lock className="w-4 h-4" />
                            Powered by Ethereum Blockchain
                            <ChevronRight className="w-4 h-4" />
                        </div>
                        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
                            Authenticate Products.{' '}
                            <span className="gradient-text">Eliminate Counterfeits.</span>
                        </h1>
                        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
                            Blockchain-powered supply chain tracking that gives manufacturers, distributors, and consumers complete transparency and trust.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link to="/signup" className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 text-lg">
                                Start Building <ArrowRight className="w-5 h-5" />
                            </Link>
                            <Link to="/verify/PROD-A1B2C3" className="w-full sm:w-auto px-8 py-3.5 rounded-xl border border-border bg-card hover:bg-muted font-medium transition-colors flex items-center justify-center gap-2 text-lg">
                                Try Verification <Scan className="w-5 h-5" />
                            </Link>
                        </div>

                        {/* Stats row */}
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.6 }} className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto">
                            {[
                                { label: 'Products Tracked', val: '50K+' },
                                { label: 'Verifications', val: '2.1M' },
                                { label: 'Active Companies', val: '340+' },
                                { label: 'Countries', val: '28' },
                            ].map((s) => (
                                <div key={s.label} className="text-center">
                                    <p className="text-2xl sm:text-3xl font-bold gradient-text">{s.val}</p>
                                    <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Features */}
            <section id="features" className="py-24 px-4 sm:px-6">
                <div className="max-w-7xl mx-auto">
                    <motion.div {...fadeUp} className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything You Need</h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">End-to-end product authentication and supply chain tracking powered by blockchain technology.</p>
                    </motion.div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((f, i) => (
                            <motion.div key={f.title} {...stagger} transition={{ delay: i * 0.1, duration: 0.5 }}
                                className="group p-6 rounded-2xl border border-border bg-card hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                                    <f.icon className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section id="how-it-works" className="py-24 px-4 sm:px-6 bg-muted/30">
                <div className="max-w-7xl mx-auto">
                    <motion.div {...fadeUp} className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold mb-4">How It Works</h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Three simple steps to authenticate and track your products on the blockchain.</p>
                    </motion.div>
                    <div className="grid lg:grid-cols-3 gap-8">
                        {steps.map((s, i) => (
                            <motion.div key={s.step} {...stagger} transition={{ delay: i * 0.15, duration: 0.5 }}
                                className="relative p-8 rounded-2xl border border-border bg-card">
                                <span className="text-6xl font-black text-primary/10 absolute top-4 right-6">{s.step}</span>
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-chart-1 flex items-center justify-center mb-6">
                                    <s.icon className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Industries */}
            <section id="industries" className="py-24 px-4 sm:px-6">
                <div className="max-w-7xl mx-auto">
                    <motion.div {...fadeUp} className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Built for Every Industry</h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">From pharmaceuticals to fashion, Prodify adapts to your industry's unique authentication needs.</p>
                    </motion.div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {industries.map((ind, i) => (
                            <motion.div key={ind.name} {...stagger} transition={{ delay: i * 0.08, duration: 0.5 }}
                                className="flex items-start gap-4 p-6 rounded-2xl border border-border bg-card hover:border-primary/30 transition-colors group">
                                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                                    <ind.icon className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-semibold mb-1">{ind.name}</h3>
                                    <p className="text-sm text-muted-foreground">{ind.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing */}
            <section id="pricing" className="py-24 px-4 sm:px-6 bg-muted/30">
                <div className="max-w-7xl mx-auto">
                    <motion.div {...fadeUp} className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Start free, grow as you scale. No hidden fees.</p>
                    </motion.div>
                    <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {pricing.map((plan, i) => (
                            <motion.div key={plan.name} {...stagger} transition={{ delay: i * 0.1, duration: 0.5 }}
                                className={`relative p-8 rounded-2xl border bg-card ${plan.highlight ? 'border-primary shadow-xl shadow-primary/10 scale-105' : 'border-border'}`}>
                                {plan.highlight && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                                        Most Popular
                                    </div>
                                )}
                                <h3 className="text-xl font-semibold mb-1">{plan.name}</h3>
                                <p className="text-sm text-muted-foreground mb-4">{plan.desc}</p>
                                <div className="mb-6">
                                    <span className="text-4xl font-bold">{plan.price}</span>
                                    <span className="text-muted-foreground">{plan.period}</span>
                                </div>
                                <ul className="space-y-3 mb-8">
                                    {plan.features.map((f) => (
                                        <li key={f} className="flex items-center gap-2 text-sm">
                                            <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                                <Link to="/signup"
                                    className={`block w-full py-3 rounded-xl font-medium text-center transition-colors ${plan.highlight ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'border border-border hover:bg-muted'}`}>
                                    {plan.cta}
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 px-4 sm:px-6">
                <motion.div {...fadeUp} className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Protect Your Products?</h2>
                    <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">Join hundreds of manufacturers who trust Prodify to authenticate and track their products.</p>
                    <Link to="/signup" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-medium text-lg hover:bg-primary/90 transition-colors">
                        Get Started Free <ArrowRight className="w-5 h-5" />
                    </Link>
                </motion.div>
            </section>

            {/* Team Section */}
            <section className="py-24 px-4 sm:px-6 relative">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-primary)_0%,_transparent_60%)] opacity-5" />
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16 relative"
                >
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                        ✨ The Team
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">Meet the Builders</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">The passionate people behind Prodify who are making product authentication accessible, transparent, and trustworthy.</p>
                </motion.div>
                <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
                    {[
                        {
                            name: 'Om Gupta',
                            role: 'Frontend Developer',
                            gradient: 'from-violet-500 to-purple-600',
                            // Replace with: '/team/om.jpg'
                            img: '/team/omimage.jpeg',
                            desc: 'Architected the entire frontend experience — from pixel-perfect components to seamless state management and role-based access control.',
                        },
                        {
                            name: 'Aditi Agnihotri',
                            role: 'UI/UX & Documentation',
                            gradient: 'from-pink-500 to-rose-600',
                            // Replace with: '/team/aditi.jpg'
                            img: '/team/aditiimage.jpeg',
                            desc: 'Designed the visual identity, crafted intuitive user flows, and authored comprehensive documentation ensuring clarity at every step.',
                        },
                        {
                            name: 'Piyush Gupta',
                            role: 'Backend Developer — Java',
                            gradient: 'from-amber-500 to-orange-600',
                            // Replace with: '/team/piyush.jpg'
                            img: '/team/piyushphoto.jpeg',
                            desc: 'Engineered the robust backend infrastructure, RESTful APIs, and business logic powering the platform\'s authentication and supply chain engine.',
                        },
                        {
                            name: 'Aryan Singh',
                            role: 'Blockchain Developer',
                            gradient: 'from-blue-500 to-cyan-600',
                            // Replace with: '/team/aryan.jpg'
                            img: '/team/aryanphoto.jpeg',
                            desc: 'Built the smart contracts and blockchain integration layer, ensuring every product verification is immutable, transparent, and tamper-proof.',
                        },
                    ].map((member, i) => (
                        <motion.div
                            key={member.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            whileHover={{ y: -6 }}
                            className="rounded-2xl border border-border bg-card/60 backdrop-blur-xl p-6 text-center group hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
                        >
                            {/* Profile Photo */}
                            <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${member.gradient} p-0.5 mx-auto mb-4 shadow-lg group-hover:scale-105 transition-transform`}>
                                <img
                                    src={member.img}
                                    alt={member.name}
                                    className="w-full h-full rounded-full object-cover" style={{ objectPosition: 'center 35%' }}
                                />
                            </div>
                            {/* Name */}
                            <h3 className="font-bold text-lg mb-1">{member.name}</h3>
                            {/* Role badge */}
                            <span className="inline-block text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium mb-3">
                                {member.role}
                            </span>
                            {/* Description */}
                            <p className="text-sm text-muted-foreground leading-relaxed">{member.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-border py-12 px-4 sm:px-6">
                <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <ProdifyLogo className="w-8 h-8 rounded-lg" />
                            <span className="font-bold text-lg">Prodify</span>
                        </div>
                        <p className="text-sm text-muted-foreground">Blockchain-powered product authentication and supply chain transparency.</p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-3">Product</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><a href="#features" className="hover:text-foreground transition-colors">Features</a></li>
                            <li><a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a></li>
                            <li><a href="#" className="hover:text-foreground transition-colors">API Docs</a></li>
                            <li><a href="#" className="hover:text-foreground transition-colors">Changelog</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-3">Company</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                            <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
                            <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-3">Legal</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-foreground transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-foreground transition-colors">Cookie Policy</a></li>
                        </ul>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-muted-foreground">© 2026 Prodify. All rights reserved.</p>
                    <div className="flex items-center gap-4">
                        <a href="#" className="text-muted-foreground hover:text-foreground transition-colors"><Github className="w-5 h-5" /></a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
