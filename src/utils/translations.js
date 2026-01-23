export const translations = {
    fr: {
        // Common
        common: {
            copy: 'Copier',
            download: 'Télécharger',
            copied: 'Copié!',
            newProject: 'Nouveau projet',
            localAnalysis: 'Analyse 100% locale',
        },

        // Tabs
        tabs: {
            gitignore: 'GitIgnore generator',
            requirements: 'Requirements generator',
        },

        // GitIgnore Wizard
        gitignore: {
            dropzone: {
                title: 'Déposez votre dossier ici',
                subtitle: 'ou cliquez pour sélectionner',
                selectButton: 'Sélectionner un dossier',
            },
            analyzing: {
                title: 'Analyse en cours...',
                subtitle: 'Analyse de votre projet',
            },
        },

        // Requirements Generator
        requirements: {
            dropzone: {
                title: 'Déposez votre dossier ici',
                subtitle: 'ou cliquez pour sélectionner',
                selectButton: 'Sélectionner un dossier',
            },
            analyzing: {
                title: 'Analyse en cours...',
                subtitle: 'Analyse des fichiers Python',
            },
            analysis: {
                title: 'Requirements Analysis',
                pythonFiles: 'Python Files',
                externalPackages: 'External Packages',
                errors: 'Errors',
            },
        },

        // Results Display
        results: {
            detectedTechnologies: 'Technologies détectées',
            totalFiles: 'Total de fichiers',
            extensions: 'Extensions',
            generatedFile: 'Fichier .gitignore généré',
        },
    },

    en: {
        // Common
        common: {
            copy: 'Copy',
            download: 'Download',
            copied: 'Copied!',
            newProject: 'New Project',
            localAnalysis: '100% local analysis',
        },

        // Tabs
        tabs: {
            gitignore: 'GitIgnore generator',
            requirements: 'Requirements generator',
        },

        // GitIgnore Wizard
        gitignore: {
            dropzone: {
                title: 'Drop your folder here',
                subtitle: 'or click to select',
                selectButton: 'Select Folder',
            },
            analyzing: {
                title: 'Analyzing...',
                subtitle: 'Analyzing your project',
            },
        },

        // Requirements Generator
        requirements: {
            dropzone: {
                title: 'Drop your folder here',
                subtitle: 'or click to select',
                selectButton: 'Select Folder',
            },
            analyzing: {
                title: 'Analyzing...',
                subtitle: 'Analyzing Python files',
            },
            analysis: {
                title: 'Requirements Analysis',
                pythonFiles: 'Python Files',
                externalPackages: 'External Packages',
                errors: 'Errors',
            },
        },

        // Results Display
        results: {
            detectedTechnologies: 'Detected Technologies',
            totalFiles: 'Total files',
            extensions: 'Extensions',
            generatedFile: 'Generated .gitignore file',
        },
    },
};

export const getTranslations = (language) => {
    return translations[language] || translations.fr;
};
