import React, { useEffect } from 'react';
import { ShieldCheck, ShieldAlert, Droplets, Sun, Sprout, CheckCircle2, ChevronRight, Sparkles, ArrowLeft } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function AnalysisResult({ result, onReset }) {
  // Trigger a subtle confetti effect on successful healthy diagnosis
  useEffect(() => {
    if (result && result.isHealthy) {
      // Confetti burst
      const duration = 2 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 25, spread: 360, ticks: 50, zIndex: 100 };

      const randomInRange = (min, max) => Math.random() * (max - min) + min;

      const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 20 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [result]);

  if (!result) return null;

  const {
    plantName,
    isHealthy,
    healthStatus,
    diagnoses,
    wateringSchedule,
    sunlightRequirements,
    fertilizerSuggestions,
    careTips,
    imageUrl,
  } = result;

  return (
    <div class="w-full max-w-4xl mx-auto space-y-8 animate-slide-up">
      
      {/* Header action link */}
      <div class="flex items-center justify-between">
        <button
          onClick={onReset}
          class="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-emerald-400 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          Back to Analyzer
        </button>
        <span class="text-xs text-slate-500 font-mono">
          Scanned: {new Date(result.timestamp || Date.now()).toLocaleDateString()}
        </span>
      </div>

      {/* Main Showcase Panel */}
      <div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Image container */}
        <div class="md:col-span-5 relative rounded-2xl overflow-hidden border border-emerald-500/10 shadow-2xl aspect-square bg-slate-900">
          <img
            src={imageUrl}
            alt={plantName}
            class="w-full h-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-forest-950 via-transparent to-transparent opacity-60"></div>
          
          {/* Float Badge */}
          <div class="absolute bottom-4 left-4 right-4">
            <span class="text-xs font-semibold px-2.5 py-1 rounded bg-black/60 text-slate-300 font-mono border border-white/5 backdrop-blur-sm">
              SPECIMEN ID: #{result.id ? result.id.substring(0, 8) : 'TEMP'}
            </span>
          </div>
        </div>

        {/* Right Side: Primary Info Card */}
        <div class="md:col-span-7 space-y-6">
          <div>
            <h2 class="text-2xl sm:text-3xl font-display font-extrabold text-white">
              {plantName}
            </h2>
            <div class="mt-3 flex items-center">
              {isHealthy ? (
                <div class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-sm font-semibold">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Healthy Condition
                </div>
              ) : (
                <div class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 text-sm font-semibold">
                  <ShieldAlert className="w-4 h-4 text-rose-400" />
                  Requires Attention
                </div>
              )}
            </div>
          </div>

          <div class="glass-card-green p-5 rounded-2xl">
            <h3 class="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">AI Health Summary</h3>
            <p class="text-slate-200 text-sm leading-relaxed font-light">
              {healthStatus}
            </p>
          </div>
        </div>
      </div>

      {/* Diagnoses Panel (only show if issues found or custom list) */}
      {!isHealthy && diagnoses && diagnoses.length > 0 && (
        <div class="space-y-4">
          <h3 class="text-lg font-bold text-white flex items-center gap-2">
            <ShieldAlert className="text-rose-400 w-5 h-5" />
            Detected Pathologies & Stress Factors
          </h3>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            {diagnoses.map((diag, index) => {
              const severityColor = 
                diag.severity?.toLowerCase() === 'high' 
                  ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' 
                  : diag.severity?.toLowerCase() === 'medium'
                    ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                    : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';

              return (
                <div 
                  key={index} 
                  class="glass border-rose-500/10 p-5 rounded-2xl relative overflow-hidden group hover:border-rose-500/20 transition-all"
                >
                  <div class="flex items-center justify-between mb-3">
                    <h4 class="font-bold text-slate-100 text-sm sm:text-base">
                      {diag.name}
                    </h4>
                    <span class={`text-xs font-semibold px-2.5 py-1 rounded-full border ${severityColor}`}>
                      {diag.severity} Severity
                    </span>
                  </div>
                  <p class="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    {diag.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Vital Stats Grid */}
      <div class="space-y-4">
        <h3 class="text-lg font-bold text-white flex items-center gap-2">
          <Sprout className="text-emerald-400 w-5 h-5" />
          Optimal Care Plan
        </h3>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Watering Schedule */}
          <div class="glass-card-green p-5 rounded-2xl flex flex-col justify-between space-y-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/20 text-blue-400 flex items-center justify-center">
                <Droplets className="w-5 h-5" />
              </div>
              <span class="font-bold text-slate-300 text-sm uppercase tracking-wide">Watering Schedule</span>
            </div>
            <p class="text-xs sm:text-sm text-slate-200 leading-relaxed font-light">
              {wateringSchedule}
            </p>
          </div>

          {/* Sunlight */}
          <div class="glass-card-green p-5 rounded-2xl flex flex-col justify-between space-y-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/20 text-amber-400 flex items-center justify-center">
                <Sun className="w-5 h-5" />
              </div>
              <span class="font-bold text-slate-300 text-sm uppercase tracking-wide">Sunlight Intake</span>
            </div>
            <p class="text-xs sm:text-sm text-slate-200 leading-relaxed font-light">
              {sunlightRequirements}
            </p>
          </div>

          {/* Fertilizer */}
          <div class="glass-card-green p-5 rounded-2xl flex flex-col justify-between space-y-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <span class="font-bold text-slate-300 text-sm uppercase tracking-wide">Fertilizer Suggestions</span>
            </div>
            <p class="text-xs sm:text-sm text-slate-200 leading-relaxed font-light">
              {fertilizerSuggestions}
            </p>
          </div>

        </div>
      </div>

      {/* Pro Care Tips */}
      {careTips && careTips.length > 0 && (
        <div class="glass-card-green p-6 rounded-2xl space-y-4">
          <h3 class="text-base font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <CheckCircle2 className="text-emerald-400 w-5 h-5" />
            Essential Care Guidelines
          </h3>
          
          <ul class="space-y-3.5">
            {careTips.map((tip, index) => (
              <li key={index} class="flex items-start gap-3">
                <ChevronRight className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span class="text-xs sm:text-sm text-slate-200 font-light leading-relaxed">
                  {tip}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Reset analysis button */}
      <div class="pt-4 flex justify-center">
        <button
          onClick={onReset}
          class="px-8 py-3.5 rounded-xl font-bold bg-white/5 border border-white/10 hover:bg-white/10 hover:border-emerald-500/30 text-slate-200 hover:text-white transition-all shadow"
        >
          Scan Another Plant
        </button>
      </div>

    </div>
  );
}
