import React from 'react';
import { DailyForecastData } from '../types';
import { getWeatherDetails } from '../utils/weatherUtils';
import WeatherIcon from './WeatherIcon';
import { Droplets, CalendarDays } from 'lucide-react';
import { motion } from 'motion/react';

interface ForecastGridProps {
  daily: DailyForecastData;
}

export default function ForecastGrid({ daily }: ForecastGridProps) {
  // Format dates to short days of the week, e.g. "Mon, Jul 19"
  const formatForecastDate = (dateStr: string, index: number) => {
    try {
      const date = new Date(dateStr + 'T00:00:00'); // Prevent timezone offset shift
      
      // If it is today, mark it as "Today"
      const today = new Date();
      const isToday = today.toISOString().slice(0, 10) === dateStr;

      const weekday = isToday 
        ? 'Today' 
        : date.toLocaleDateString(undefined, { weekday: 'short' });
      
      const dayMonth = date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
      return { weekday, dayMonth };
    } catch {
      return { weekday: `Day ${index + 1}`, dayMonth: dateStr };
    }
  };

  // Build the list of forecast items
  const items = daily.time.map((time, index) => {
    const { weekday, dayMonth } = formatForecastDate(time, index);
    const code = daily.weathercode[index];
    const details = getWeatherDetails(code);
    const maxTemp = Math.round(daily.temperature_2m_max[index]);
    const minTemp = Math.round(daily.temperature_2m_min[index]);
    const precipitation = daily.precipitation_sum[index];

    return {
      time,
      weekday,
      dayMonth,
      code,
      details,
      maxTemp,
      minTemp,
      precipitation,
    };
  });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <CalendarDays size={18} className="text-indigo-600 dark:text-indigo-400" />
        <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
          7-Day Strategic Forecast
        </h3>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
        {items.map((item, index) => (
          <motion.div
            key={item.time}
            initial={{ opacity: 0, scale: 0.93, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.04 }}
            className="flex flex-col justify-between p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xs hover:shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-all group"
          >
            {/* Header Dates */}
            <div className="text-center">
              <span className={`text-xs font-bold block ${index === 0 ? 'text-indigo-600 dark:text-indigo-400' : 'text-zinc-700 dark:text-zinc-300'}`}>
                {item.weekday}
              </span>
              <span className="text-[10px] font-mono text-zinc-400 dark:text-zinc-500 block mt-0.5">
                {item.dayMonth}
              </span>
            </div>

            {/* Icon & Label */}
            <div className="my-4 flex flex-col items-center">
              <div className={`p-2.5 rounded-lg bg-gradient-to-br ${item.details.bgGradient} shadow-xs text-white transform group-hover:scale-105 transition-transform duration-300`}>
                <WeatherIcon name={item.details.iconName} size={20} />
              </div>
              <span className="text-[10px] font-medium text-zinc-500 dark:text-zinc-400 mt-2 text-center truncate max-w-full block">
                {item.details.label}
              </span>
            </div>

            {/* Temperatures */}
            <div className="space-y-1.5 border-t border-zinc-100 dark:border-zinc-900 pt-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-400 dark:text-zinc-500">Max</span>
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">{item.maxTemp}°</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-400 dark:text-zinc-500">Min</span>
                <span className="text-zinc-600 dark:text-zinc-400">{item.minTemp}°</span>
              </div>

              {/* Progress bar visualizing range */}
              <div className="h-1.5 w-full bg-zinc-100 dark:bg-zinc-900 rounded-full overflow-hidden relative">
                <div 
                  className="absolute top-0 h-full rounded-full bg-gradient-to-r from-blue-400 to-amber-400"
                  style={{
                    left: `${Math.max(0, Math.min(100, ((item.minTemp + 10) / 50) * 100))}%`,
                    right: `${Math.max(0, Math.min(100, 100 - ((item.maxTemp + 10) / 50) * 100))}%`
                  }}
                />
              </div>

              {/* Precipitation */}
              <div className="flex items-center justify-between text-[10px] font-mono mt-1.5">
                <span className="text-zinc-400 dark:text-zinc-500 flex items-center gap-0.5">
                  <Droplets size={10} className="text-blue-500" />
                  Precip.
                </span>
                <span className={`font-semibold ${item.precipitation > 0 ? 'text-blue-600 dark:text-blue-400' : 'text-zinc-400 dark:text-zinc-500'}`}>
                  {item.precipitation} mm
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
