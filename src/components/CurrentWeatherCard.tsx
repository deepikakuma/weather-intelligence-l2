import React from 'react';
import { CurrentWeather, WeatherCodeDetails } from '../types';
import WeatherIcon from './WeatherIcon';
import { Wind, Navigation, Thermometer, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

interface CurrentWeatherCardProps {
  current: CurrentWeather;
  locationName: string;
  country: string;
  details: WeatherCodeDetails;
}

export default function CurrentWeatherCard({ current, locationName, country, details }: CurrentWeatherCardProps) {
  // Format the current date nicely
  const formatDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString(undefined, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return isoString;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-sm flex flex-col h-full"
    >
      {/* Dynamic Gradient Top Section */}
      <div className={`p-6 bg-gradient-to-br ${details.bgGradient} flex flex-col justify-between relative`}>
        {/* Subtle decorative grid background overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none opacity-50" />
        
        <div className="relative z-10 flex items-start justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-white/80 bg-white/10 px-2 py-0.5 rounded-full">
              CURRENT CONDITIONS
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-white mt-1.5 flex items-center gap-1.5">
              {locationName}
              <span className="text-sm font-normal text-white/80 bg-white/10 px-2 py-0.5 rounded-md">
                {country}
              </span>
            </h2>
            <p className="text-xs text-white/70 mt-1 flex items-center gap-1">
              <Calendar size={12} />
              {formatDate(current.time)}
            </p>
          </div>
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md text-white shadow-sm border border-white/10">
            <WeatherIcon name={details.iconName} size={32} />
          </div>
        </div>

        <div className="relative z-10 mt-10 flex items-end justify-between">
          <div>
            <div className="flex items-start">
              <span className="text-6xl font-extrabold tracking-tighter text-white">
                {Math.round(current.temperature)}
              </span>
              <span className="text-3xl font-light text-white/90 mt-1">°C</span>
            </div>
            <p className="text-lg font-semibold text-white mt-1">{details.label}</p>
          </div>
        </div>
      </div>

      {/* Numerical Metrics Grid */}
      <div className="p-6 bg-zinc-50/50 dark:bg-zinc-900/30 flex-1 flex flex-col justify-between">
        <div className="grid grid-cols-2 gap-4">
          {/* Temperature card */}
          <div className="p-4 rounded-xl border border-zinc-200/60 dark:border-zinc-800/60 bg-white dark:bg-zinc-900 flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400">
              <Thermometer size={20} />
            </div>
            <div>
              <p className="text-[10px] font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
                Feels Like
              </p>
              <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                {current.temperature}°C
              </p>
            </div>
          </div>

          {/* Wind speed card */}
          <div className="p-4 rounded-xl border border-zinc-200/60 dark:border-zinc-800/60 bg-white dark:bg-zinc-900 flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400">
              <Wind size={20} />
            </div>
            <div>
              <p className="text-[10px] font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
                Wind Speed
              </p>
              <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                {current.windspeed} km/h
              </p>
            </div>
          </div>

          {/* Wind direction card */}
          <div className="p-4 rounded-xl border border-zinc-200/60 dark:border-zinc-800/60 bg-white dark:bg-zinc-900 flex items-center gap-3 col-span-2">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400">
              <Navigation
                size={20}
                style={{ transform: `rotate(${current.winddirection}deg)` }}
                className="transition-transform duration-500"
              />
            </div>
            <div>
              <p className="text-[10px] font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
                Wind Direction
              </p>
              <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-100 flex items-center gap-2">
                {current.winddirection}°
                <span className="text-xs text-zinc-500 font-normal">
                  ({getWindDirectionLabel(current.winddirection)})
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-800">
          <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
            <span className="font-semibold text-zinc-700 dark:text-zinc-300">Description:</span> {details.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Converts degrees into readable compass sectors
 */
function getWindDirectionLabel(deg: number): string {
  if (deg >= 337.5 || deg < 22.5) return 'North (N)';
  if (deg >= 22.5 && deg < 67.5) return 'North-East (NE)';
  if (deg >= 67.5 && deg < 112.5) return 'East (E)';
  if (deg >= 112.5 && deg < 157.5) return 'South-East (SE)';
  if (deg >= 157.5 && deg < 202.5) return 'South (S)';
  if (deg >= 202.5 && deg < 247.5) return 'South-West (SW)';
  if (deg >= 247.5 && deg < 292.5) return 'West (W)';
  return 'North-West (NW)';
}
