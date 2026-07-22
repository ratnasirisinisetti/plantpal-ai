import React from 'react';
import { Leaf, History, Cpu } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab }) {
  return (
    <nav class="sticky top-0 z-50 w-full glass-nav transition-all duration-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            class="flex items-center space-x-2 cursor-pointer group"
            onClick={() => setActiveTab('home')}
          >
            <div class="bg-gradient-to-tr from-emerald-500 to-lime-400 p-2 rounded-xl text-forest-950 transition-transform duration-300 group-hover:rotate-12 shadow-lg shadow-emerald-500/25">
              <Leaf className="w-5 h-5" />
            </div>
            <span class="font-display font-bold text-xl tracking-tight bg-gradient-to-r from-emerald-400 to-lime-300 bg-clip-text text-transparent">
              PlantPal<span class="text-white opacity-90 font-light">AI</span>
            </span>
          </div>

          {/* Navigation Links */}
          <div class="flex items-center space-x-1 sm:space-x-4">
            <button
              onClick={() => setActiveTab('home')}
              class={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === 'home'
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => setActiveTab('analyze')}
              class={`px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-all duration-200 ${
                activeTab === 'analyze'
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <Cpu className="w-4 h-4" />
              Analyze Plant
            </button>
            <button
              onClick={() => setActiveTab('history')}
              class={`px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-all duration-200 ${
                activeTab === 'history'
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <History className="w-4 h-4" />
              Scan History
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
