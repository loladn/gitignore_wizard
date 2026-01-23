import { useState } from 'react';
import { Upload, FolderOpen, Loader2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getTranslations } from '../utils/translations';

export default function DropZone({ onFilesSelected, isAnalyzing }) {
    const [isDragging, setIsDragging] = useState(false);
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
            // Check if it's a directory
            const item = items[0];
            if (item.kind === 'file') {
                const entry = item.webkitGetAsEntry();
                if (entry && entry.isDirectory) {
                    // For drag and drop, we need to use DataTransferItemList
                    const message = language === 'fr'
                        ? 'Veuillez utiliser le bouton de sélection pour choisir un dossier'
                        : 'Please use the selection button to choose a folder';
                    alert(message);
                }
            }
        }
    };

    const handleFileSelect = (e) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            onFilesSelected(files);
        }
    };

    const handleButtonClick = () => {
        document.getElementById('folder-input').click();
    };

    return (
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
                                {t.gitignore.analyzing.title}
                            </h3>
                            <p className="text-slate-300">
                                {t.gitignore.analyzing.subtitle}
                            </p>
                        </>
                    ) : (
                        <>
                            <div className="relative">
                                <Upload className="w-16 h-16 mx-auto text-primary-400 mb-4" />
                            </div>

                            <div className="space-y-2">
                                <h3 className="text-xl font-semibold text-white">
                                    {t.gitignore.dropzone.title}
                                </h3>
                                <p className="text-slate-300">
                                    {t.gitignore.dropzone.subtitle}
                                </p>
                            </div>

                            <input
                                id="folder-input"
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
                                {t.gitignore.dropzone.selectButton}
                            </button>

                            <p className="text-sm text-slate-400">
                                {t.common.localAnalysis}
                            </p>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
