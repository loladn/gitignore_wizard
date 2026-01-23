import { useState } from 'react';
import { Upload, FolderOpen, Loader2, Copy, Download, CheckCircle, RefreshCw } from 'lucide-react';
import { analyzePythonFiles, generateRequirementsTxt } from '../utils/pythonAnalyzer';
import { useLanguage } from '../context/LanguageContext';
import { getTranslations } from '../utils/translations';

/**
 * Requirements.txt Generator Component
 * Analyzes Python files to generate requirements.txt
 */
function RequirementsGenerator() {
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [analysis, setAnalysis] = useState(null);
    const [requirementsContent, setRequirementsContent] = useState('');
    const [copied, setCopied] = useState(false);
    const { language } = useLanguage();
    const t = getTranslations(language);

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);

        const items = e.dataTransfer.items;
        if (items) {
            const item = items[0];
            if (item.kind === 'file') {
                const entry = item.webkitGetAsEntry();
                if (entry && entry.isDirectory) {
                    const message = language === 'fr'
                        ? 'Veuillez utiliser le bouton de sélection pour choisir un dossier'
                        : 'Please use the selection button to choose a folder';
                    alert(message);
                }
            }
        }
    };

    const handleFileSelect = async (e) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            await processFiles(files);
        }
    };

    const processFiles = async (files) => {
        setIsAnalyzing(true);

        // Simulate some processing time for better UX
        await new Promise(resolve => setTimeout(resolve, 500));

        try {
            // Analyze Python files
            const results = await analyzePythonFiles(files);
            setAnalysis(results);

            // Generate requirements.txt content
            const content = generateRequirementsTxt(results.externalPackages);
            setRequirementsContent(content);
        } catch (error) {
            console.error('Error analyzing files:', error);
            setAnalysis({
                totalFiles: 0,
                processedFiles: 0,
                externalPackages: [],
                errors: [{ file: 'Unknown', error: error.message }],
            });
            setRequirementsContent('# Error during analysis');
        }

        setIsAnalyzing(false);
    };

    const handleButtonClick = () => {
        document.getElementById('python-folder-input').click();
    };

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(requirementsContent);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    const handleDownload = () => {
        const blob = new Blob([requirementsContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'requirements.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handleReset = () => {
        setAnalysis(null);
        setRequirementsContent('');
        setCopied(false);
    };

    return (
        <div className="w-full">
            {!analysis ? (
                <div className="max-w-3xl mx-auto px-4 animate-slide-up">
                    <div
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        className={`
              glass rounded-2xl p-12 text-center transition-all duration-300
              ${isDragging ? 'scale-105 border-accent-500 border-2 bg-accent-500/10' : 'hover:scale-102 hover:border-primary-500/50'}
              ${isAnalyzing ? 'opacity-50 pointer-events-none' : ''}
            `}
                    >
                        <div className="space-y-6">
                            {isAnalyzing ? (
                                <>
                                    <Loader2 className="w-16 h-16 mx-auto text-primary-400 animate-spin" />
                                    <h3 className="text-xl font-semibold text-white">
                                        {t.requirements.analyzing.title}
                                    </h3>
                                    <p className="text-slate-300">
                                        {t.requirements.analyzing.subtitle}
                                    </p>
                                </>
                            ) : (
                                <>
                                    <div className="relative">
                                        <Upload className="w-16 h-16 mx-auto text-primary-400 mb-4" />
                                        {/* <FolderOpen className="w-10 h-10 absolute top-0 right-1/3 text-accent-400 animate-pulse-slow" /> */}
                                    </div>

                                    <div className="space-y-2">
                                        <h3 className="text-xl font-semibold text-white">
                                            {t.requirements.dropzone.title}
                                        </h3>
                                        <p className="text-slate-300">
                                            {t.requirements.dropzone.subtitle}
                                        </p>
                                    </div>

                                    <input
                                        id="python-folder-input"
                                        type="file"
                                        webkitdirectory=""
                                        directory=""
                                        multiple
                                        onChange={handleFileSelect}
                                        className="hidden"
                                    />

                                    <button
                                        onClick={handleButtonClick}
                                        className="
                      px-8 py-3 rounded-lg font-semibold
                      bg-gradient-to-r from-primary-600 to-accent-600
                      hover:from-primary-500 hover:to-accent-500
                      text-white transition-all duration-300
                      shadow-lg hover:shadow-accent-500/50
                      transform hover:scale-105
                    "
                                    >
                                        {t.requirements.dropzone.selectButton}
                                    </button>

                                    <p className="text-sm text-slate-400">
                                        {t.common.localAnalysis}
                                    </p>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            ) : (
                <div className="max-w-4xl mx-auto px-4 animate-slide-up">
                    <div className="glass rounded-2xl p-8">
                        {/* Analysis Summary */}
                        <div className="mb-6">
                            <h3 className="text-2xl font-bold gradient-text mb-4">
                                📦 {t.requirements.analysis.title}
                            </h3>
                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <div className="bg-slate-800/50 rounded-lg p-4">
                                    <p className="text-slate-400 text-sm">{t.requirements.analysis.pythonFiles}</p>
                                    <p className="text-2xl font-bold text-white">{analysis.processedFiles}/{analysis.totalFiles}</p>
                                </div>
                                <div className="bg-slate-800/50 rounded-lg p-4">
                                    <p className="text-slate-400 text-sm">{t.requirements.analysis.externalPackages}</p>
                                    <p className="text-2xl font-bold text-primary-400">{analysis.externalPackages.length}</p>
                                </div>
                            </div>
                        </div>

                        {/* Requirements.txt Content */}
                        <div className="mb-6">
                            <div className="flex justify-between items-center mb-3">
                                <h4 className="text-lg font-semibold text-white">requirements.txt</h4>
                                <div className="flex gap-2">
                                    <button
                                        onClick={handleCopy}
                                        className="
                      px-4 py-2 rounded-lg font-medium
                      bg-slate-700 hover:bg-slate-600
                      text-white transition-all duration-200
                      flex items-center gap-2
                    "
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
                                        className="
                      px-4 py-2 rounded-lg font-medium
                      bg-gradient-to-r from-primary-600 to-accent-600
                      hover:from-primary-500 hover:to-accent-500
                      text-white transition-all duration-200
                      flex items-center gap-2
                    "
                                    >
                                        <Download className="w-4 h-4" />
                                        Télécharger
                                    </button>
                                </div>
                            </div>
                            <div className="code-block max-h-96 overflow-y-auto">
                                <pre className="text-sm">
                                    <code>{requirementsContent}</code>
                                </pre>
                            </div>
                        </div>

                        {/* Errors */}
                        {analysis.errors && analysis.errors.length > 0 && (
                            <div className="mb-6 bg-red-950/30 border border-red-500/30 rounded-lg p-4">
                                <h4 className="text-red-400 font-semibold mb-2">⚠️ {t.requirements.analysis.errors}</h4>
                                <ul className="text-sm text-red-300 space-y-1">
                                    {analysis.errors.map((error, idx) => (
                                        <li key={idx}>
                                            {error.file}: {error.error}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Reset Button */}
                        <div className="mt-4 flex justify-center">
                            <button
                                onClick={handleReset}
                                className="px-6 py-2 rounded-lg border border-slate-500 hover:border-slate-400 text-slate-300 hover:text-white font-medium transition-all duration-300 flex items-center gap-2"
                            >
                                <RefreshCw className="w-4 h-4" />
                                {t.common.newProject}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default RequirementsGenerator;
