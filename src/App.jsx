import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import GitIgnoreWizard from './components/GitIgnoreWizard';
import RequirementsGenerator from './components/RequirementsGenerator';
import LanguageToggle from './components/LanguageToggle';
import { LanguageProvider } from './context/LanguageContext';

function App() {
  const [activeTab, setActiveTab] = useState('gitignore');

  const tabs = [
    { id: 'gitignore', label: 'GitIgnore generator', icon: '📄' },
    { id: 'requirements', label: 'Requirements generator', icon: '🐍' },
  ];

  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col">
        <LanguageToggle />
        <Header />

        {/* Tab Navigation */}
        <div className="border-b border-slate-700/50 bg-slate-900/30 backdrop-blur-sm sticky top-0 z-10">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex gap-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                  px-6 py-4 font-semibold text-sm transition-all duration-300
                  relative group
                  ${activeTab === tab.id
                      ? 'text-white'
                      : 'text-slate-400 hover:text-white'
                    }
                `}
                >
                  <span className="flex items-center gap-2">
                    <span>{tab.icon}</span>
                    <span>{tab.label}</span>
                  </span>
                  {activeTab === tab.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500 animate-slide-in" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <main className="flex-1 pb-12 pt-8">
          {activeTab === 'gitignore' && <GitIgnoreWizard />}
          {activeTab === 'requirements' && <RequirementsGenerator />}
        </main>

        <footer className="text-center py-6 text-slate-400 text-sm">
          <p>
            Vibecoded with 💜 by loladn
          </p>
          <p className="mt-1">
            #react #tooling #git #python #developer-experience
          </p>
        </footer>
      </div>
    </LanguageProvider>
  );
}

export default App;


