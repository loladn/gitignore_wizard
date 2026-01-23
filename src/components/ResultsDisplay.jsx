import { useState } from 'react';
import { Copy, Download, CheckCircle, RefreshCw, Code2 } from 'lucide-react';
import Prism from 'prismjs';
import 'prismjs/themes/prism-tomorrow.css';
import { useLanguage } from '../context/LanguageContext';
import { getTranslations } from '../utils/translations';

export default function ResultsDisplay({ analysis, gitignoreContent, onReset }) {
    const [copied, setCopied] = useState(false);
    const { language } = useLanguage();
    const t = getTranslations(language);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(gitignoreContent);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    const handleDownload = () => {
        const blob = new Blob([gitignoreContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = '.gitignore';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="max-w-5xl mx-auto px-4 mt-8 animate-slide-up">
            {/* Analysis Summary */}
            <div className="glass rounded-2xl p-6 mb-6">
                <div className="flex items-center gap-2 mb-4">
                    <Code2 className="w-6 h-6 text-primary-400" />
                    <h3 className="text-xl font-bold text-white">
                        {t.results.detectedTechnologies}
                    </h3>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                    {analysis.detected.map((tech, index) => (
                        <span
                            key={index}
                            className="px-4 py-2 rounded-lg bg-gradient-to-r from-primary-600/30 to-accent-600/30 text-white border border-primary-500/50 font-medium animate-fade-in"
                            style={{ animationDelay: `${index * 0.05}s` }}
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                <div className="text-sm text-slate-300 space-y-1">
                    <p>{t.results.totalFiles}: <span className="font-bold text-primary-300">{analysis.totalFiles}</span></p>
                    <p>{t.results.extensions}: <span className="font-mono text-accent-300">{analysis.extensions.slice(0, 10).join(', ')}{analysis.extensions.length > 10 ? '...' : ''}</span></p>
                </div>
            </div>

            {/* Generated .gitignore */}
            <div className="glass rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <CheckCircle className="w-6 h-6 text-green-400" />
                        {t.results.generatedFile}
                    </h3>
                    <div className="flex gap-2">
                        <button
                            onClick={handleCopy}
                            className="px-4 py-2 rounded-lg bg-primary-600 hover:bg-primary-500 text-white font-medium transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-primary-500/50"
                        >
                            {copied ? (
                                <>
                                    <CheckCircle className="w-4 h-4" />
                                    {t.common.copied}
                                </>
                            ) : (
                                <>
                                    <Copy className="w-4 h-4" />
                                    {t.common.copy}
                                </>
                            )}
                        </button>
                        <button
                            onClick={handleDownload}
                            className="px-4 py-2 rounded-lg bg-accent-600 hover:bg-accent-500 text-white font-medium transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-accent-500/50"
                        >
                            <Download className="w-4 h-4" />
                            {t.common.download}
                        </button>
                    </div>
                </div>

                <div className="code-block max-h-96 overflow-y-auto">
                    <pre className="text-sm">
                        <code className="language-gitconfig">
                            {gitignoreContent}
                        </code>
                    </pre>
                </div>

                <div className="mt-4 flex justify-center">
                    <button
                        onClick={onReset}
                        className="px-6 py-2 rounded-lg border border-slate-500 hover:border-slate-400 text-slate-300 hover:text-white font-medium transition-all duration-300 flex items-center gap-2"
                    >
                        <RefreshCw className="w-4 h-4" />
                        {t.common.newProject}
                    </button>
                </div>
            </div>
        </div>
    );
}
