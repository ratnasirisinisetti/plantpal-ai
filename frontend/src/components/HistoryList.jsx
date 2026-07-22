import React, { useState, useEffect } from 'react';
import { Search, Filter, ShieldCheck, ShieldAlert, Calendar, Trash2, Eye, Inbox, Loader2 } from 'lucide-react';

export default function HistoryList({ onViewDetails, triggerReload }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all', 'healthy', 'unhealthy'

  const loadHistory = async () => {
    setLoading(true);
    try {
      const { fetchHistory } = await import('../utils/api');
      const data = await fetchHistory();
      setHistory(data);
    } catch (err) {
      console.error(err);
      setError('Could not retrieve scan history. Check if the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, [triggerReload]);

  const handleDelete = async (e, id) => {
    e.stopPropagation(); // Avoid triggering card click
    
    if (!window.confirm('Are you sure you want to delete this scan from your history?')) {
      return;
    }

    try {
      const { deleteHistoryItem } = await import('../utils/api');
      await deleteHistoryItem(id);
      // Remove from local list state
      setHistory(prev => prev.filter(item => item.id !== id));
    } catch (err) {
      console.error(err);
      alert('Failed to delete history item');
    }
  };

  // Filter and Search logic
  const filteredHistory = history.filter(item => {
    const matchesSearch = item.plantName.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (statusFilter === 'all') return matchesSearch;
    if (statusFilter === 'healthy') return matchesSearch && item.isHealthy;
    if (statusFilter === 'unhealthy') return matchesSearch && !item.isHealthy;
    
    return matchesSearch;
  });

  if (loading) {
    return (
      <div class="flex flex-col items-center justify-center py-20 space-y-4">
        <Loader2 className="w-8 h-8 text-emerald-400 animate-spin" />
        <p class="text-sm text-slate-400 font-light">Loading history records...</p>
      </div>
    );
  }

  return (
    <div class="w-full max-w-5xl mx-auto space-y-8 animate-slide-up">
      
      {/* Header and Filter Controls */}
      <div class="flex flex-col md:flex-row gap-4 items-center justify-between border-b border-slate-800 pb-6">
        <div>
          <h2 class="text-2xl font-display font-bold text-white">Scan History</h2>
          <p class="text-xs sm:text-sm text-slate-400 mt-1">Review previously analyzed plant specimens.</p>
        </div>

        {/* Search & Filters */}
        <div class="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          {/* Search Box */}
          <div class="relative flex-1 sm:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search plants..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              class="w-full pl-10 pr-4 py-2.5 rounded-xl bg-forest-950 border border-slate-850 hover:border-emerald-500/20 focus:border-emerald-500 text-sm text-slate-200 placeholder-slate-500 outline-none transition-all"
            />
          </div>

          {/* Status Filter */}
          <div class="relative">
            <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              class="appearance-none pl-10 pr-10 py-2.5 rounded-xl bg-forest-950 border border-slate-850 hover:border-emerald-500/20 focus:border-emerald-500 text-sm text-slate-200 outline-none transition-all cursor-pointer"
            >
              <option value="all">All Conditions</option>
              <option value="healthy">Healthy Only</option>
              <option value="unhealthy">Requires Attention</option>
            </select>
          </div>
        </div>
      </div>

      {/* Error state */}
      {error && (
        <div class="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl text-center text-sm text-rose-400">
          {error}
        </div>
      )}

      {/* Empty State */}
      {filteredHistory.length === 0 ? (
        <div class="glass-card-green rounded-2xl p-12 text-center flex flex-col items-center justify-center space-y-4">
          <Inbox className="w-12 h-12 text-slate-500" />
          <h3 class="text-lg font-bold text-slate-300">No Records Found</h3>
          <p class="text-sm text-slate-400 font-light max-w-sm mx-auto">
            {history.length === 0 
              ? "You haven't scanned any plants yet. Upload an image in the analyzer to get started!" 
              : "No scans match your search or filter settings."}
          </p>
        </div>
      ) : (
        /* History Grid */
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHistory.map((item) => (
            <div
              key={item.id}
              onClick={() => onViewDetails(item)}
              class="glass-card-green rounded-2xl overflow-hidden cursor-pointer flex flex-col justify-between h-full group transition-all duration-300 relative"
            >
              <div>
                {/* Thumbnail Image */}
                <div class="w-full aspect-video relative overflow-hidden bg-slate-900">
                  <img
                    src={item.imageUrl}
                    alt={item.plantName}
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Status Overlay Badge */}
                  <div class="absolute top-3 left-3">
                    {item.isHealthy ? (
                      <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/80 text-white text-[10px] font-bold shadow backdrop-blur-sm">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Healthy
                      </span>
                    ) : (
                      <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-500/80 text-white text-[10px] font-bold shadow backdrop-blur-sm">
                        <ShieldAlert className="w-3.5 h-3.5" />
                        Attention
                      </span>
                    )}
                  </div>

                  {/* Absolute overlay visual triggers */}
                  <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div class="w-10 h-10 rounded-full bg-emerald-500 text-forest-950 flex items-center justify-center shadow-lg">
                      <Eye className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Details Content */}
                <div class="p-5 space-y-3">
                  <h3 class="font-bold text-white text-base sm:text-lg truncate group-hover:text-emerald-400 transition-colors">
                    {item.plantName}
                  </h3>
                  
                  <p class="text-xs text-slate-400 font-light line-clamp-2">
                    {item.healthStatus}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div class="px-5 py-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500 font-light">
                <span class="flex items-center gap-1.5 font-mono">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  {new Date(item.timestamp).toLocaleDateString()}
                </span>
                
                <button
                  onClick={(e) => handleDelete(e, item.id)}
                  class="p-2 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                  title="Delete scan"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}
