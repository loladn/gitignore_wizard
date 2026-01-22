import { Wrench, Sparkles } from 'lucide-react';

export default function Header() {
    return (
        <header className="text-center py-8 px-4 animate-fade-in">
            <div className="flex items-center justify-center gap-3 mb-4">
                {/* <Wrench className="w-12 h-12 text-accent-400" /> */}
                <h1 className="text-5xl font-bold gradient-text">
                    Dev Toolkit
                </h1>
                {/* <Sparkles className="w-8 h-8 text-primary-400 animate-pulse-slow" /> */}
            </div>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
                Outils essentiels pour développeurs • Essential tools for developers
            </p>
            <p className="text-sm text-slate-400 mt-2">
                .gitignore generator & requirements.txt analyzer
            </p>
        </header>
    );
}
