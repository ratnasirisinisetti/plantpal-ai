import React, { useState, useRef, useEffect } from 'react';
import { UploadCloud, Image as ImageIcon, X, Loader2, Sparkles, RefreshCw } from 'lucide-react';

export default function ImageUploader({ onAnalysisSuccess, onError }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [isDragActive, setIsDragActive] = useState(false);
  const [progressText, setProgressText] = useState('Initializing AI Model...');
  
  const fileInputRef = useRef(null);

  const progressPhrases = [
    'Uploading plant sample...',
    'Analyzing leaf structure & coloration...',
    'Comparing with botanical databases...',
    'Scanning for cellular spot damage & pests...',
    'Consulting Gemini AI experts...',
    'Structuring watering & fertilizer schedule...',
    'Generating plant preservation tips...',
    'Finalizing diagnosis report...'
  ];

  // Rotate loading text for enhanced UX
  useEffect(() => {
    let intervalId;
    if (loading) {
      let phaseIndex = 0;
      setProgressText(progressPhrases[0]);
      intervalId = setInterval(() => {
        phaseIndex = (phaseIndex + 1) % progressPhrases.length;
        setProgressText(progressPhrases[phaseIndex]);
      }, 2500);
    }
    return () => clearInterval(intervalId);
  }, [loading]);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      validateAndSetFile(droppedFile);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      validateAndSetFile(selectedFile);
    }
  };

  const validateAndSetFile = (selectedFile) => {
    if (!selectedFile.type.startsWith('image/')) {
      onError('Please upload a valid image file (JPEG, PNG, WEBP).');
      return;
    }
    setFile(selectedFile);
    
    // Create local object URL for preview
    const objectUrl = URL.createObjectURL(selectedFile);
    setPreview(objectUrl);
  };

  const clearSelection = () => {
    setFile(null);
    setPreview('');
    setIsDragActive(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setLoading(true);
    onError(null); // Clear errors
    
    try {
      const { analyzePlant } = await import('../utils/api');
      const result = await analyzePlant(file);
      onAnalysisSuccess(result);
    } catch (err) {
      console.error(err);
      onError(err.message || 'An error occurred during plant analysis. Check server connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div class="w-full max-w-2xl mx-auto space-y-6">
      
      {/* Upload Box Container */}
      <div 
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        class={`relative w-full rounded-2xl border-2 border-dashed transition-all duration-300 overflow-hidden ${
          isDragActive 
            ? 'border-emerald-400 bg-emerald-500/5 shadow-inner' 
            : preview 
              ? 'border-emerald-500/30 bg-forest-900/10'
              : 'border-slate-800 bg-forest-950 hover:border-emerald-500/20'
        }`}
      >
        
        {/* If file is selected, show preview with scanning animations */}
        {preview ? (
          <div class="relative w-full aspect-video md:aspect-[21/9] min-h-[300px] flex items-center justify-center bg-black/40">
            <img 
              src={preview} 
              alt="Plant Preview" 
              class="w-full h-full object-contain"
            />
            
            {/* Ambient scanning light */}
            {loading && (
              <>
                <div class="absolute top-0 bottom-0 left-0 right-0 bg-gradient-to-b from-transparent via-emerald-500/15 to-transparent animate-pulse pointer-events-none"></div>
                <div class="absolute left-0 right-0 h-1 bg-emerald-400 shadow-[0_0_15px_#10b981] animate-bounce-slow pointer-events-none"></div>
              </>
            )}

            {/* Clear Selection Button */}
            {!loading && (
              <button
                onClick={clearSelection}
                class="absolute top-4 right-4 p-2 rounded-xl bg-slate-900/80 hover:bg-slate-950 text-slate-300 hover:text-white border border-white/5 shadow-lg transition-transform hover:scale-105 active:scale-95"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        ) : (
          /* Empty Drag and Drop State */
          <div 
            onClick={() => fileInputRef.current?.click()}
            class="flex flex-col items-center justify-center p-12 text-center cursor-pointer min-h-[300px] group transition-all"
          >
            <div class="w-16 h-16 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 text-emerald-400 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-emerald-500/10 group-hover:border-emerald-500/30 transition-all duration-300 shadow-md">
              <UploadCloud className="w-8 h-8" />
            </div>
            
            <h3 class="text-lg font-bold text-slate-200 group-hover:text-white transition-colors">
              Upload Plant Specimen
            </h3>
            
            <p class="text-sm text-slate-400 font-light mt-2 max-w-sm">
              Drag and drop your JPEG, PNG, or WEBP image here, or <span class="text-emerald-400 font-medium group-hover:underline">browse files</span>.
            </p>
            
            <p class="text-xs text-slate-500 font-mono mt-6">
              Max file size: 5MB
            </p>
          </div>
        )}

        <input 
          ref={fileInputRef}
          type="file" 
          accept="image/jpeg,image/png,image/webp" 
          onChange={handleChange}
          disabled={loading}
          class="hidden"
        />
      </div>

      {/* Action triggers and loader indicator */}
      {preview && (
        <div class="flex flex-col items-center justify-center space-y-4">
          
          {loading ? (
            /* Loading State details */
            <div class="w-full glass-card-green p-4 rounded-xl flex items-center gap-4 animate-pulse-slow">
              <Loader2 className="w-6 h-6 text-emerald-400 animate-spin flex-shrink-0" />
              <div>
                <h4 class="text-sm font-semibold text-slate-200">Processing Plant Diagnostics...</h4>
                <p class="text-xs text-emerald-400 font-medium mt-0.5">{progressText}</p>
              </div>
            </div>
          ) : (
            /* Analysis Action buttons */
            <div class="flex flex-col sm:flex-row gap-3 w-full">
              <button
                onClick={handleAnalyze}
                class="flex-1 px-6 py-3.5 rounded-xl font-semibold text-forest-950 bg-gradient-to-r from-emerald-400 to-lime-300 hover:from-emerald-300 hover:to-lime-200 transition-all shadow-lg hover:shadow-emerald-500/15 flex items-center justify-center gap-2 group hover:scale-[1.01]"
              >
                <Sparkles className="w-5 h-5 fill-forest-950" />
                Analyze Specimen
              </button>
              
              <button
                onClick={() => fileInputRef.current?.click()}
                class="px-6 py-3.5 rounded-xl font-semibold bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 transition-all flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Reselect
              </button>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
