import { useLanguage } from '../context/LanguageContext';

/**
 * Language Toggle Component
 * Displays French and English flags for language switching
 */
function LanguageToggle() {
    const { language, toggleLanguage } = useLanguage();

    return (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-1.5 glass rounded-full p-1.5 shadow-lg">
            <button
                onClick={() => toggleLanguage()}
                className={`
                    text-lg transition-all duration-300 transform rounded-full p-1
                    ${language === 'fr'
                        ? 'scale-105 opacity-100 drop-shadow-lg'
                        : 'scale-95 opacity-50 hover:opacity-75 grayscale hover:grayscale-0'
                    }
                `}
                title="Français"
                aria-label="Switch to French"
            >
                🇫🇷
            </button>

            <div className="w-px h-4 bg-slate-600/50"></div>

            <button
                onClick={() => toggleLanguage()}
                className={`
                    text-lg transition-all duration-300 transform rounded-full p-1
                    ${language === 'en'
                        ? 'scale-105 opacity-100 drop-shadow-lg'
                        : 'scale-95 opacity-50 hover:opacity-75 grayscale hover:grayscale-0'
                    }
                `}
                title="English"
                aria-label="Switch to English"
            >
                🇬🇧
            </button>
        </div>
    );
}

export default LanguageToggle;
