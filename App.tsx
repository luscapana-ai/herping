import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Identifier from './components/Identifier';
import ResearchAssistant from './components/ResearchAssistant';
import SafetyGuide from './components/SafetyGuide';
import Encyclopedia from './components/Encyclopedia';
import Marketplace from './components/Marketplace';
import { ViewState } from './types';

const App: React.FC = () => {
  const [currentView, setView] = useState<ViewState>(ViewState.HOME);

  const renderView = () => {
    switch (currentView) {
      case ViewState.HOME:
        return <Hero setView={setView} />;
      case ViewState.IDENTIFY:
        return <Identifier />;
      case ViewState.ENCYCLOPEDIA:
        return <Encyclopedia />;
      case ViewState.MARKETPLACE:
        return <Marketplace />;
      case ViewState.RESEARCH:
        return <ResearchAssistant />;
      case ViewState.SAFETY:
        return <SafetyGuide />;
      default:
        return <Hero setView={setView} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 selection:bg-emerald-500/30">
      {renderView()}
      {/* Show Navbar on all pages, but style it differently or hide on hero if needed. 
          For consistency, we keep it visible but maybe transparent on Hero?
          The Navbar component handles fixed positioning. */}
      {currentView !== ViewState.HOME && (
         <Navbar currentView={currentView} setView={setView} />
      )}
      {/* Optional: Add a back-to-home button on Hero if needed, but Navbar serves this purpose 
          However, usually Landing pages don't have the main app nav until you enter. 
          Let's add the Navbar to Hero as well for easier navigation.
      */}
      {currentView === ViewState.HOME && (
         <div className="fixed top-0 left-0 w-full p-6 flex justify-between items-center z-50">
             <div className="text-xl font-bold text-white tracking-widest uppercase">HerpScope</div>
             {/* Simple nav for home */}
         </div>
      )}
    </div>
  );
};

export default App;