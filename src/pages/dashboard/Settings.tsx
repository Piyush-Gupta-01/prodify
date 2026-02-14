import { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, Palette, Moon, Sun, Save } from 'lucide-react';
import { ProdifyLogo } from '@/components/ui/ProdifyLogo';
import { useThemeStore } from '@/stores/themeStore';
import { useNotificationStore } from '@/stores/notificationStore';
import { cn } from '@/lib/utils';

const colors = ['#8b5cf6', '#3b82f6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#f97316'];

export function SettingsPage() {
    const { theme, toggleTheme } = useThemeStore();
    const addToast = useNotificationStore((s) => s.addToast);
    const [primaryColor, setPrimaryColor] = useState('#8b5cf6');
    const [logoPreview, setLogoPreview] = useState<string | null>(null);
    const [defaultTheme, setDefaultTheme] = useState<'light' | 'dark'>('dark');

    const handleLogo = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) { const url = URL.createObjectURL(file); setLogoPreview(url); }
    };

    const save = () => { addToast({ title: 'Settings Saved', message: 'White-label settings updated', type: 'success' }); };

    return (
        <div className="space-y-6 max-w-3xl">
            <div><h1 className="text-2xl font-bold">Settings</h1><p className="text-muted-foreground mt-1">White-label customization panel</p></div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-border bg-card p-6 space-y-6">
                <h2 className="text-lg font-semibold flex items-center gap-2"><Upload className="w-5 h-5 text-primary" /> Logo Upload</h2>
                <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-2xl bg-muted border-2 border-dashed border-border flex items-center justify-center overflow-hidden">
                        {logoPreview ? <img src={logoPreview} alt="Logo" className="w-full h-full object-cover" /> : <ProdifyLogo className="w-8 h-8" />}
                    </div>
                    <div>
                        <label className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium cursor-pointer hover:bg-primary/90 transition-colors">
                            Choose File <input type="file" accept="image/*" onChange={handleLogo} className="hidden" />
                        </label>
                        <p className="text-xs text-muted-foreground mt-2">PNG, SVG or JPG. Max 2MB.</p>
                    </div>
                </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-2xl border border-border bg-card p-6 space-y-6">
                <h2 className="text-lg font-semibold flex items-center gap-2"><Palette className="w-5 h-5 text-primary" /> Brand Color</h2>
                <div className="flex flex-wrap gap-3">
                    {colors.map(c => (
                        <button key={c} onClick={() => setPrimaryColor(c)}
                            className={cn('w-10 h-10 rounded-xl transition-all', primaryColor === c ? 'ring-2 ring-offset-2 ring-offset-background scale-110' : 'hover:scale-105')}
                            style={{ backgroundColor: c, '--tw-ring-color': c } as React.CSSProperties} />
                    ))}
                </div>
                <div className="flex items-center gap-3">
                    <input type="color" value={primaryColor} onChange={e => setPrimaryColor(e.target.value)} className="w-10 h-10 rounded-lg cursor-pointer" />
                    <input value={primaryColor} onChange={e => setPrimaryColor(e.target.value)} className="px-3 py-2 rounded-xl border border-border bg-background text-sm font-mono w-28" />
                </div>
                <div className="p-4 rounded-xl border border-border">
                    <p className="text-sm font-medium mb-2">Preview</p>
                    <div className="flex gap-3">
                        <button className="px-4 py-2 rounded-xl text-white text-sm font-medium" style={{ backgroundColor: primaryColor }}>Primary Button</button>
                        <button className="px-4 py-2 rounded-xl text-sm font-medium border" style={{ borderColor: primaryColor, color: primaryColor }}>Outline Button</button>
                    </div>
                </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="rounded-2xl border border-border bg-card p-6 space-y-6">
                <h2 className="text-lg font-semibold">Theme Default</h2>
                <div className="flex gap-3">
                    {(['light', 'dark'] as const).map(t => (
                        <button key={t} onClick={() => setDefaultTheme(t)}
                            className={cn('flex items-center gap-2 px-4 py-3 rounded-xl border transition-colors capitalize', defaultTheme === t ? 'border-primary bg-primary/10 text-primary' : 'border-border hover:bg-muted text-muted-foreground')}>
                            {t === 'light' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />} {t} Mode
                        </button>
                    ))}
                </div>
            </motion.div>

            <button onClick={save} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors">
                <Save className="w-4 h-4" /> Save Settings
            </button>
        </div>
    );
}
