import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import DropZone from './components/DropZone';
import ResultsDisplay from './components/ResultsDisplay';
import { analyzeFiles } from './utils/fileAnalyzer';
import { generateGitignore } from './utils/gitignoreTemplates';

function App() {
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
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pb-12">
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
      </main>

      <footer className="text-center py-6 text-slate-400 text-sm">
        <p>
          Made with 💜 by GitIgnore Wizard • Open Source
        </p>
        <p className="mt-1">
          #react #tooling #git #developer-experience
        </p>
      </footer>
    </div>
  );
}

export default App;
