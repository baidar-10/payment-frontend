import { useState } from 'react';
import { MenuIcon, CloseIcon } from './Icons';

export default function Navbar({ language, setLanguage }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="border-b border-slate-200 bg-white sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-xs font-black">INFO</span>
          </div>
          <span className="font-bold text-slate-800 text-lg tracking-tight">Checkout Payment Form</span>
        </div>

        {/* Desktop Language Selector */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={() => setLanguage('en')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              language === 'en'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            English
          </button>
          <button
            onClick={() => setLanguage('ru')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              language === 'ru'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Русский
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="sm:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
        >
          {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-t border-slate-200 bg-white px-4 py-3 flex gap-2">
          <button
            onClick={() => {
              setLanguage('en');
              setMobileMenuOpen(false);
            }}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
              language === 'en'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            English
          </button>
          <button
            onClick={() => {
              setLanguage('ru');
              setMobileMenuOpen(false);
            }}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
              language === 'ru'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Русский
          </button>
        </div>
      )}
    </header>
  );
}
