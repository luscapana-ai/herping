import React from 'react';
import { ViewState } from '../types';
import { Camera, Search, Shield, Home, BookOpen, ShoppingBag } from 'lucide-react';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  const navItems = [
    { view: ViewState.HOME, icon: Home, label: 'Home' },
    { view: ViewState.IDENTIFY, icon: Camera, label: 'ID' },
    { view: ViewState.ENCYCLOPEDIA, icon: BookOpen, label: 'Wiki' },
    { view: ViewState.MARKETPLACE, icon: ShoppingBag, label: 'Shop' },
    { view: ViewState.RESEARCH, icon: Search, label: 'Chat' },
    { view: ViewState.SAFETY, icon: Shield, label: 'Safety' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-slate-900/90 backdrop-blur-md border-t border-slate-700 z-50 md:top-0 md:bottom-auto md:border-t-0 md:border-b">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex justify-between md:justify-center md:gap-8 h-16 items-center">
          {navItems.map((item) => (
            <button
              key={item.view}
              onClick={() => setView(item.view)}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors min-w-[3rem] ${
                currentView === item.view
                  ? 'text-emerald-400'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <item.icon size={20} />
              <span className="text-[10px] md:text-xs font-medium uppercase tracking-wide">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;