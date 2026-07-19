import React from 'react';
import { PlanningRecommendation } from '../types';
import { Briefcase, AlertCircle, ShieldCheck, CheckCircle, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface RecommendationsBoxProps {
  recommendations: PlanningRecommendation[];
}

export default function RecommendationsBox({ recommendations }: RecommendationsBoxProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<string>('All');

  // Unique categories list
  const categories = ['All', 'Logistics', 'Retail & Sales', 'Energy & Utilities', 'Marketing & Outdoor', 'General Operations'];

  const filteredRecommendations = selectedCategory === 'All'
    ? recommendations
    : recommendations.filter(rec => rec.category === selectedCategory);

  // Return appropriate icon for each business category
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Logistics':
        return '🚚';
      case 'Retail & Sales':
        return '🛒';
      case 'Energy & Utilities':
        return '⚡';
      case 'Marketing & Outdoor':
        return '📢';
      case 'General Operations':
        return '⚙️';
      default:
        return '💼';
    }
  };

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 shadow-sm flex flex-col h-full">
      {/* Title block */}
      <div className="flex items-start justify-between gap-4 pb-4 border-b border-zinc-100 dark:border-zinc-900">
        <div>
          <div className="flex items-center gap-2">
            <Briefcase className="text-indigo-600 dark:text-indigo-400" size={20} />
            <h2 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Weather Intelligence & Operations Planning
            </h2>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Real-time business recommendations and supply chain action items contingent on today's weather
          </p>
        </div>

        <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400 px-2.5 py-1 rounded-md">
          <ShieldCheck size={12} />
          Verified Contingencies
        </span>
      </div>

      {/* Interactive category pills */}
      <div className="flex flex-wrap gap-1.5 my-4">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              selectedCategory === cat
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-sm'
                : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200/80 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800'
            }`}
          >
            <span className="mr-1.5">{getCategoryIcon(cat)}</span>
            {cat}
          </button>
        ))}
      </div>

      {/* Recommendations listing */}
      <div className="flex-1 overflow-y-auto max-h-[380px] pr-1 space-y-3 scrollbar-thin scrollbar-thumb-zinc-200 dark:scrollbar-thumb-zinc-800">
        <AnimatePresence mode="popLayout">
          {filteredRecommendations.length > 0 ? (
            filteredRecommendations.map((rec, index) => (
              <motion.div
                key={rec.title}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.25, delay: index * 0.03 }}
                className="p-4 rounded-xl border border-zinc-100 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-900/15 hover:bg-zinc-50 dark:hover:bg-zinc-900/30 transition-all flex items-start gap-4"
              >
                {/* Category Icon Emblem */}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-3xs text-lg">
                  {getCategoryIcon(rec.category)}
                </div>

                {/* Recommendation Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                      {rec.category}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${rec.impactColor}`}>
                      {rec.impact} Impact
                    </span>
                  </div>

                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mt-1">
                    {rec.title}
                  </h3>
                  
                  <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 mt-1.5 font-normal">
                    {rec.text}
                  </p>
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-10 rounded-xl border border-dashed border-zinc-200 dark:border-zinc-800 text-zinc-400"
            >
              <HelpCircle className="mx-auto text-zinc-300 dark:text-zinc-700 mb-2" size={32} />
              <p className="text-xs">No active weather-contingent operations rules for this category today.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Helpful footer */}
      <div className="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-900 flex items-center gap-2 text-[11px] text-zinc-400 dark:text-zinc-500">
        <CheckCircle size={14} className="text-emerald-500" />
        <span>Operational parameters are dynamically re-calculated when changing geolocations.</span>
      </div>
    </div>
  );
}
