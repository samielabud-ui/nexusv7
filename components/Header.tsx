
import React from 'react';

interface HeaderProps {
  currentView: 'inicio' | 'questoes' | 'pbl' | 'premium';
  onNavigate: (view: 'inicio' | 'questoes' | 'pbl' | 'premium') => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, onNavigate }) => {
  return (
    <header className="border-b border-neutral-800 bg-[#0a0a0a]/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-[1800px] mx-auto px-8 h-16 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => onNavigate('inicio')}
        >
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-lg text-white">N</div>
          <span className="text-xl font-bold tracking-tight text-white">NexusBQ</span>
        </div>
        <nav className="flex items-center gap-8 text-sm font-medium">
          <button 
            onClick={() => onNavigate('inicio')}
            className={`transition-colors py-2 px-1 border-b-2 ${currentView === 'inicio' ? 'text-white border-blue-600' : 'text-neutral-400 border-transparent hover:text-white'}`}
          >
            Início
          </button>
          <button 
            onClick={() => onNavigate('pbl')}
            className={`transition-colors py-2 px-1 border-b-2 ${currentView === 'pbl' ? 'text-white border-blue-600' : 'text-neutral-400 border-transparent hover:text-white'}`}
          >
            PBL
          </button>
          <button 
            onClick={() => onNavigate('questoes')}
            className={`transition-colors py-2 px-1 border-b-2 ${currentView === 'questoes' ? 'text-white border-blue-600' : 'text-neutral-400 border-transparent hover:text-white'}`}
          >
            Questões
          </button>
          <button 
            onClick={() => onNavigate('premium')}
            className={`transition-colors py-2 px-1 border-b-2 ${currentView === 'premium' ? 'text-blue-500 border-blue-500' : 'text-neutral-400 border-transparent hover:text-blue-500/50'}`}
          >
            <span className="flex items-center gap-1">
              Premium
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
            </span>
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
