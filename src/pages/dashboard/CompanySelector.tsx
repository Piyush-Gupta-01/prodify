import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Building2, ArrowRight, Crown, Sparkles, Zap, Shield } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { cn } from '@/lib/utils';

const planIcons = { starter: Zap, professional: Sparkles, enterprise: Crown };
const planColors = {
    starter: 'from-blue-500 to-cyan-500',
    professional: 'from-violet-500 to-purple-500',
    enterprise: 'from-amber-500 to-orange-500',
};

export function CompanySelectorPage() {
    const { companies, memberships, selectCompany, activeCompany } = useAuthStore();
    const navigate = useNavigate();

    // If already has active company or only 1 company, skip
    useEffect(() => {
        if (activeCompany) {
            navigate('/dashboard', { replace: true });
        }
    }, [activeCompany, navigate]);

    const handleSelect = (companyId: string) => {
        selectCompany(companyId);
        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-background relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-primary)_0%,_transparent_50%)] opacity-10" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--color-chart-1)_0%,_transparent_50%)] opacity-10" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-2xl relative"
            >
                <div className="text-center mb-10">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-chart-1 flex items-center justify-center mx-auto mb-6">
                        <Building2 className="w-7 h-7 text-white" />
                    </div>
                    <h1 className="text-2xl font-bold mb-2">Select a Company</h1>
                    <p className="text-muted-foreground">You're a member of multiple organizations. Choose one to continue.</p>
                </div>

                <div className="grid gap-4">
                    {companies.map((company, i) => {
                        const membership = memberships.find(m => m.companyId === company.id);
                        const PlanIcon = planIcons[company.plan];
                        return (
                            <motion.button
                                key={company.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                onClick={() => handleSelect(company.id)}
                                className="flex items-center gap-5 p-6 rounded-2xl border border-border bg-card/80 backdrop-blur-xl hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 text-left group"
                            >
                                {/* Company Avatar */}
                                <div className={cn(
                                    'w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center shrink-0 text-white text-xl font-bold',
                                    planColors[company.plan]
                                )}>
                                    {company.name.charAt(0)}
                                </div>

                                {/* Info */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="font-semibold text-lg truncate">{company.name}</h3>
                                        <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary capitalize shrink-0">
                                            <PlanIcon className="w-3 h-3" />
                                            {company.plan}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                        <span className="font-mono text-xs bg-muted px-2 py-0.5 rounded-md">{company.code}</span>
                                        <span>{company.industry}</span>
                                        <span className="capitalize flex items-center gap-1">
                                            <Shield className="w-3 h-3" />
                                            Your role: <span className="font-medium text-foreground">{membership?.role}</span>
                                        </span>
                                    </div>
                                </div>

                                {/* Arrow */}
                                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0" />
                            </motion.button>
                        );
                    })}
                </div>
            </motion.div>
        </div>
    );
}
