import { FileCode, Sparkles } from 'lucide-react';

export default function Header() {
    return (
        <header className="text-center py-8 px-4 animate-fade-in">
            <div className="flex items-center justify-center gap-3 mb-4">
                <FileCode className="w-12 h-12 text-accent-400" />
                <h1 className="text-5xl font-bold gradient-text">
                    GitIgnore Wizard
                </h1>
                <Sparkles className="w-8 h-8 text-primary-400 animate-pulse-slow" />
            </div>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
                Générez automatiquement des fichiers .gitignore adaptés à votre projet
            </p>
            <p className="text-sm text-slate-400 mt-2">
                Generate .gitignore files automatically based on your project
            </p>
        </header>
    );
}
