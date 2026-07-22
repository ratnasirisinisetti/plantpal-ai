import React from 'react';
import { Sparkles, BrainCircuit, Droplets, Sun, Flame, Zap, ShieldCheck } from 'lucide-react';

export default function HeroSection({ setActiveTab }) {
  return (
    <div class="relative overflow-hidden pt-12 pb-24 lg:pt-16 lg:pb-32">
      {/* Background ambient glowing circles */}
      <div class="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none animate-glow"></div>
      <div class="absolute bottom-10 right-10 w-80 h-80 bg-lime-500/5 rounded-full blur-[80px] pointer-events-none"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <div class="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold uppercase tracking-wider animate-pulse-slow">
              <Sparkles className="w-3.5 h-3.5" />
              Next-Gen Horticulture AI
            </div>
            
            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white leading-tight">
              Keep Your Plants Thriving with{' '}
              <span class="bg-gradient-to-r from-emerald-400 to-lime-300 bg-clip-text text-transparent">
                PlantPal AI
              </span>
            </h1>
            
            <p class="text-base sm:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
              Instantly identify house and garden plants, diagnose leaf spot, decay, or deficiencies, and receive custom watering schedules, sunlight advice, and recovery guidelines.
            </p>

            <div class="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => setActiveTab('analyze')}
                class="px-8 py-4 rounded-xl text-forest-950 font-semibold bg-gradient-to-r from-emerald-400 to-lime-300 hover:from-emerald-300 hover:to-lime-200 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 group"
              >
                Start Plant Analysis
                <Zap className="w-5 h-5 fill-forest-950 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <button
                onClick={() => setActiveTab('history')}
                class="px-8 py-4 rounded-xl text-slate-200 font-semibold bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                View History
              </button>
            </div>

            {/* Quick Stats Grid */}
            <div class="grid grid-cols-3 gap-6 pt-6 border-t border-slate-800/80">
              <div>
                <p class="text-2xl sm:text-3xl font-display font-extrabold text-emerald-400">99.4%</p>
                <p class="text-xs sm:text-sm text-slate-400">Diagnosis Accuracy</p>
              </div>
              <div>
                <p class="text-2xl sm:text-3xl font-display font-extrabold text-emerald-400">10k+</p>
                <p class="text-xs sm:text-sm text-slate-400">Plant Species Recognized</p>
              </div>
              <div>
                <p class="text-2xl sm:text-3xl font-display font-extrabold text-emerald-400">&lt; 3s</p>
                <p class="text-xs sm:text-sm text-slate-400">Response Speed</p>
              </div>
            </div>
          </div>

          {/* Graphical Presentation Grid / Decorative Interface mockup */}
          <div class="lg:col-span-5 relative mt-6 lg:mt-0">
            <div class="relative w-full max-w-md mx-auto aspect-square rounded-3xl overflow-hidden shadow-2xl border border-white/5 glass p-6 flex flex-col justify-between">
              
              {/* Header */}
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <div class="w-3 h-3 rounded-full bg-emerald-500 animate-ping"></div>
                  <span class="text-xs font-semibold text-emerald-400 uppercase tracking-wider">AI Scanner Online</span>
                </div>
                <div class="text-[10px] text-slate-500 font-mono">0x20F88</div>
              </div>

              {/* Center Decorative Circle */}
              <div class="relative flex items-center justify-center my-6">
                <div class="absolute inset-0 bg-emerald-500/10 rounded-full blur-xl scale-95 pointer-events-none"></div>
                <div class="w-48 h-48 rounded-full border-2 border-emerald-500/20 flex items-center justify-center p-3 animate-spin-[20s]">
                  <div class="w-full h-full rounded-full border border-dashed border-lime-400/40 flex items-center justify-center">
                    <BrainCircuit className="w-12 h-12 text-emerald-400 animate-pulse-slow" />
                  </div>
                </div>
                {/* Scanner line animation overlay */}
                <div class="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-lime-400 to-transparent animate-bounce-slow"></div>
              </div>

              {/* Footer specs card */}
              <div class="space-y-3">
                <div class="bg-forest-900/40 border border-emerald-500/10 p-3.5 rounded-2xl flex items-center gap-3">
                  <Droplets className="text-blue-400 w-5 h-5" />
                  <div>
                    <h4 class="text-xs font-bold text-slate-200">Adaptive Watering Schedules</h4>
                    <p class="text-[10px] text-slate-400">Custom frequencies based on genus specifications</p>
                  </div>
                </div>
                
                <div class="bg-forest-900/40 border border-emerald-500/10 p-3.5 rounded-2xl flex items-center gap-3">
                  <Sun className="text-amber-400 w-5 h-5" />
                  <div>
                    <h4 class="text-xs font-bold text-slate-200">Sunlight Lux Calibration</h4>
                    <p class="text-[10px] text-slate-400">Direct, indirect, shadow preference thresholds</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Feature Cards Section */}
        <div class="mt-24 sm:mt-32">
          <div class="text-center max-w-xl mx-auto space-y-4">
            <h2 class="text-3xl font-display font-bold text-white">How PlantPal AI Works</h2>
            <p class="text-sm text-slate-400">Three simple steps to rescue and sustain your botanical companions.</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            
            {/* Card 1 */}
            <div class="glass-card-green p-6 rounded-2xl transition-all duration-300 flex flex-col justify-between h-full group hover:-translate-y-1">
              <div>
                <div class="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-6 font-bold text-lg group-hover:bg-emerald-500 group-hover:text-forest-950 transition-colors duration-300">
                  1
                </div>
                <h3 class="text-lg font-bold text-white mb-2">Snap & Upload</h3>
                <p class="text-sm text-slate-400 font-light leading-relaxed">
                  Take a photo of your plant or drop in a file. Make sure leaf stems or diagnostic patterns are visible.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div class="glass-card-green p-6 rounded-2xl transition-all duration-300 flex flex-col justify-between h-full group hover:-translate-y-1">
              <div>
                <div class="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-6 font-bold text-lg group-hover:bg-emerald-500 group-hover:text-forest-950 transition-colors duration-300">
                  2
                </div>
                <h3 class="text-lg font-bold text-white mb-2">Gemini Analysis</h3>
                <p class="text-sm text-slate-400 font-light leading-relaxed">
                  Our advanced multi-modal Gemini Vision AI scans the image to identify species taxonomy and identify stress patterns.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div class="glass-card-green p-6 rounded-2xl transition-all duration-300 flex flex-col justify-between h-full group hover:-translate-y-1">
              <div>
                <div class="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-6 font-bold text-lg group-hover:bg-emerald-500 group-hover:text-forest-950 transition-colors duration-300">
                  3
                </div>
                <h3 class="text-lg font-bold text-white mb-2">Prescription & Care</h3>
                <p class="text-sm text-slate-400 font-light leading-relaxed">
                  Get details on plant disease remediation, light parameters, soil nutrients, watering intervals, and tips.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
