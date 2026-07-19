import React from 'react';
import { DailyForecastData, CurrentWeather } from '../types';
import { ThermometerSun, ThermometerSnowflake, Droplets, ShieldAlert, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface MetricsOverviewProps {
  daily: DailyForecastData;
  current: CurrentWeather;
}

export default function MetricsOverview({ daily, current }: MetricsOverviewProps) {
  // 1. Weekly Max Temp & Index
  let maxTemp = -999;
  let maxTempIndex = 0;
  daily.temperature_2m_max.forEach((temp, i) => {
    if (temp > maxTemp) {
      maxTemp = temp;
      maxTempIndex = i;
    }
  });
  const maxTempDateStr = daily.time[maxTempIndex];
  const maxTempDay = maxTempDateStr 
    ? new Date(maxTempDateStr + 'T00:00:00').toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })
    : '';

  // 2. Weekly Min Temp & Index
  let minTemp = 999;
  let minTempIndex = 0;
  daily.temperature_2m_min.forEach((temp, i) => {
    if (temp < minTemp) {
      minTemp = temp;
      minTempIndex = i;
    }
  });
  const minTempDateStr = daily.time[minTempIndex];
  const minTempDay = minTempDateStr
    ? new Date(minTempDateStr + 'T00:00:00').toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })
    : '';

  // 3. Cumulative Precipitation Sum
  const totalPrecipitation = daily.precipitation_sum.reduce((a, b) => a + b, 0);

  // 4. Operational Risk Calculation
  // We determine risk level based on extreme temperatures, total precipitation, high wind speed, or severe weather codes.
  const getOperationalRisk = () => {
    const hasThunderstorm = daily.weathercode.some(code => code >= 95);
    const hasHeavyPrecipitation = totalPrecipitation > 40 || daily.precipitation_sum.some(p => p > 15);
    const isExtremeHot = maxTemp > 35;
    const isExtremeCold = minTemp < -5;
    const hasHighWind = current.windspeed > 35;

    if (hasThunderstorm || isExtremeHot || isExtremeCold) {
      return {
        level: 'CRITICAL',
        color: 'text-red-600 dark:text-red-400 border-red-200 dark:border-red-900 bg-red-50/50 dark:bg-red-950/20',
        text: 'Severe weather expected. Suspend outdoor equipment usage and verify lightning surge protocols.',
      };
    }
    if (hasHeavyPrecipitation || hasHighWind || maxTemp > 30 || minTemp < 2) {
      return {
        level: 'MODERATE',
        color: 'text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-900 bg-amber-50/50 dark:bg-amber-950/20',
        text: 'Weather fluctuations present. Exercise standard safety buffers and monitor site drainage.',
      };
    }
    return {
      level: 'NOMINAL',
      color: 'text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900 bg-emerald-50/50 dark:bg-emerald-950/20',
      text: 'Perfect operational envelope. All logistics and outdoor programs can proceed with maximum capacity.',
    };
  };

  const risk = getOperationalRisk();

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {/* Absolute Weekly High */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xs flex flex-col justify-between"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
            Weekly Peak Temp
          </span>
          <ThermometerSun className="text-amber-500" size={18} />
        </div>
        <div className="mt-4">
          <span className="text-3xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight">
            {Math.round(maxTemp)}°C
          </span>
          <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-1.5 flex items-center gap-1">
            <Sparkles size={10} className="text-amber-500" />
            Expected on {maxTempDay}
          </p>
        </div>
      </motion.div>

      {/* Absolute Weekly Low */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.15 }}
        className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xs flex flex-col justify-between"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
            Weekly Low Temp
          </span>
          <ThermometerSnowflake className="text-sky-500" size={18} />
        </div>
        <div className="mt-4">
          <span className="text-3xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight">
            {Math.round(minTemp)}°C
          </span>
          <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-1.5 flex items-center gap-1">
            <Sparkles size={10} className="text-sky-500" />
            Expected on {minTempDay}
          </p>
        </div>
      </motion.div>

      {/* Aggregate Cumulative Precipitation */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xs flex flex-col justify-between"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
            Total Precip Outlook
          </span>
          <Droplets className="text-blue-500" size={18} />
        </div>
        <div className="mt-4">
          <span className="text-3xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight">
            {totalPrecipitation.toFixed(1)} <span className="text-sm font-normal text-zinc-500">mm</span>
          </span>
          <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-1.5 font-medium">
            {totalPrecipitation > 30 
              ? '⚠️ High cumulative rainfall forecast' 
              : totalPrecipitation > 10 
              ? '🌦️ Moderate periodic dampness' 
              : '☀️ Exceptionally dry weekly outlook'}
          </p>
        </div>
      </motion.div>

      {/* Dynamic Security/Operational Risk Rating */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.25 }}
        className={`p-5 rounded-xl border flex flex-col justify-between shadow-2xs ${risk.color}`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider opacity-90">
            Operations Risk Index
          </span>
          <ShieldAlert size={18} />
        </div>
        <div className="mt-2.5">
          <span className="text-lg font-black tracking-wider uppercase block">
            {risk.level}
          </span>
          <p className="text-[10px] leading-tight opacity-90 mt-1 font-normal">
            {risk.text}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
