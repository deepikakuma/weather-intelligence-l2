import React from 'react';
import { History, Sparkles, MapPin } from 'lucide-react';

interface SearchHistoryProps {
  history: string[];
  onSelectCity: (city: string) => void;
  currentCity: string;
}

const PRESET_CITIES = ['New York', 'London', 'Tokyo', 'Sydney', 'Paris'];

export default function SearchHistory({ history, onSelectCity, currentCity }: SearchHistoryProps) {
  // Merge presets and custom history, filtering duplicates
  const uniqueHistory = Array.from(new Set([...history, ...PRESET_CITIES])).slice(0, 8);

  return (
    <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 shadow-2xs">
      <div className="flex items-center gap-2 mb-3">
        <History size={14} className="text-zinc-400 dark:text-zinc-500" />
        <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Location Presets & History
        </h3>
      </div>

      <div className="flex flex-wrap gap-2">
        {uniqueHistory.map(city => {
          const isActive = city.toLowerCase() === currentCity.toLowerCase();
          const isPreset = PRESET_CITIES.includes(city);

          return (
            <button
              key={city}
              onClick={() => onSelectCity(city)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${
                isActive
                  ? 'bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-950/30 dark:border-indigo-900 dark:text-indigo-400'
                  : 'bg-zinc-50 hover:bg-zinc-100 border-zinc-200/60 text-zinc-600 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:border-zinc-800 dark:text-zinc-400'
              }`}
            >
              <MapPin size={11} className={isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-zinc-400'} />
              <span>{city}</span>
              {isPreset && !isActive && (
                <span className="text-[9px] bg-zinc-200/60 dark:bg-zinc-800 text-zinc-500 px-1 py-0.2 rounded-sm font-normal">
                  Preset
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
