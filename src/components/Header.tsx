import { Laptop, Search, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  currentPage: 'buy' | 'sell';
  onNavigate: (page: 'buy' | 'sell') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export default function Header({ currentPage, onNavigate, searchQuery, onSearchChange }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => onNavigate('buy')}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-700 transition-colors">
              <Laptop className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">
              Varinka<span className="text-blue-600">Techs</span>
            </span>
          </button>

          {/* Search bar — desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by brand, model, specs..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>
          </div>

          {/* Nav — desktop */}
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => onNavigate('buy')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentPage === 'buy'
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              Browse Laptops
            </button>
            <button
              onClick={() => onNavigate('sell')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentPage === 'sell'
                  ? 'bg-blue-600 text-white'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              Sell Your Laptop
            </button>
          </nav>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile search + nav */}
        {menuOpen && (
          <div className="md:hidden pb-4 space-y-3 border-t border-gray-100 pt-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search laptops..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex flex-col gap-1">
              <button
                onClick={() => { onNavigate('buy'); setMenuOpen(false); }}
                className={`px-4 py-2.5 rounded-lg text-sm font-medium text-left transition-colors ${
                  currentPage === 'buy' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                Browse Laptops
              </button>
              <button
                onClick={() => { onNavigate('sell'); setMenuOpen(false); }}
                className="px-4 py-2.5 rounded-lg text-sm font-medium text-left bg-blue-600 text-white"
              >
                Sell Your Laptop
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
