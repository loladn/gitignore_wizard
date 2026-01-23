import { useState } from 'react';
import DropZone from './DropZone';
import ResultsDisplay from './ResultsDisplay';
import { analyzeFiles } from '../utils/fileAnalyzer';
import { generateGitignore } from '../utils/gitignoreTemplates';

/**
 * GitIgnore Wizard Component
 * Handles the entire .gitignore generation workflow
 */
function GitIgnoreWizard() {
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analysis, setAnalysis] = useState(null);
    const [gitignoreContent, setGitignoreContent] = useState('');

    const handleFilesSelected = async (files) => {
        setIsAnalyzing(true);

        // Simulate some processing time for better UX
        await new Promise(resolve => setTimeout(resolve, 800));

        // Analyze files
        const results = analyzeFiles(files);
        setAnalysis(results);

        // Generate .gitignore
        const content = generateGitignore(results.detected);
        setGitignoreContent(content);

        setIsAnalyzing(false);
    };

    const handleReset = () => {
        setAnalysis(null);
        setGitignoreContent('');
    };

    return (
        <div className="w-full">
            {!analysis ? (
                <DropZone
                    onFilesSelected={handleFilesSelected}
                    isAnalyzing={isAnalyzing}
                />
            ) : (
                <ResultsDisplay
                    analysis={analysis}
                    gitignoreContent={gitignoreContent}
                    onReset={handleReset}
                />
            )}
        </div>
    );
}

export default GitIgnoreWizard;
