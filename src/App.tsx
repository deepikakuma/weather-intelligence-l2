import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import CurrentWeatherCard from './components/CurrentWeatherCard';
import ForecastGrid from './components/ForecastGrid';
import RecommendationsBox from './components/RecommendationsBox';
import SearchHistory from './components/SearchHistory';
import MetricsOverview from './components/MetricsOverview';
import { GeocodeLocation, ForecastResponse, GeocodeResponse } from './types';
import { getWeatherDetails, generateRecommendations } from './utils/weatherUtils';
import { Search, Loader2, AlertTriangle, Compass, MapPin, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const DEFAULT_GEOCODE: GeocodeLocation = {
  name: 'New York',
  latitude: 40.7128,
  longitude: -74.0060,
  country: 'United States',
  admin1: 'New York',
};

// Create a static forecast response matching open-meteo structure
const DEFAULT_WEATHER: ForecastResponse = {
  latitude: 40.7128,
  longitude: -74.0060,
  timezone: 'America/New_York',
  current_weather: {
    temperature: 24.5,
    windspeed: 12.5,
    winddirection: 180,
    weathercode: 1, // Mainly Clear
    time: new Date().toISOString(),
    is_day: 1,
  },
  daily_units: {
    temperature_2m_max: '°C',
    temperature_2m_min: '°C',
    precipitation_sum: 'mm',
  },
  daily: {
    time: Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() + i);
      return d.toISOString().slice(0, 10);
    }),
    temperature_2m_max: [28, 29, 27, 25, 26, 28, 29],
    temperature_2m_min: [19, 20, 18, 17, 18, 19, 20],
    weathercode: [1, 2, 3, 61, 2, 1, 0],
    precipitation_sum: [0.0, 0.5, 2.3, 12.4, 1.1, 0.0, 0.0],
  },
};

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentCity, setCurrentCity] = useState('New York');
  const [geocode, setGeocode] = useState<GeocodeLocation | null>(DEFAULT_GEOCODE);
  const [weather, setWeather] = useState<ForecastResponse | null>(DEFAULT_WEATHER);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<string[]>([]);

  // Asynchronous API query function
  const queryWeatherData = useCallback(async (cityName: string) => {
    if (!cityName.trim()) return;
    setLoading(true);
    setError(null);

    try {
      // 1. Connect to Geocoding API
      const geocodeUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`;
      const geoRes = await fetch(geocodeUrl);
      
      if (!geoRes.ok) {
        throw new Error('Geocoding connection failure');
      }

      const geoData = (await geoRes.json()) as GeocodeResponse;

      // Intercept empty geocoding payload gracefully
      if (!geoData.results || geoData.results.length === 0) {
        throw new Error('City spelling mismatch');
      }

      const location = geoData.results[0];

      // 2. Connect to Forecast API using extracted latitude and longitude
      const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode,precipitation_sum&timezone=auto`;
      const forecastRes = await fetch(forecastUrl);

      if (!forecastRes.ok) {
        throw new Error('Forecast connection failure');
      }

      const forecastData = (await forecastRes.json()) as ForecastResponse;

      // Update states upon successful payload returns
      setGeocode(location);
      setWeather(forecastData);
      setCurrentCity(location.name);

      // Save to recent search history state
      setHistory(prev => {
        const filtered = prev.filter(c => c.toLowerCase() !== location.name.toLowerCase());
        return [location.name, ...filtered].slice(0, 10);
      });
    } catch (err) {
      console.error('Weather Query Error:', err);
      // Fulfill the literal error banner requirements
      setError('City not found or API error. Please verify your spelling.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Run initial query for default city on boot up
  useEffect(() => {
    queryWeatherData('New York');
  }, [queryWeatherData]);

  // Handle Search submit
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      queryWeatherData(searchQuery.trim());
    }
  };

  // Derived recommendation assets
  const weatherDetails = weather ? getWeatherDetails(weather.current_weather.weathercode) : null;
  const recommendations = weather
    ? generateRecommendations(
        weather.current_weather.weathercode,
        weather.current_weather.temperature,
        weather.current_weather.windspeed,
        weather.daily.temperature_2m_max,
        weather.daily.precipitation_sum
      )
    : [];

  return (
    <div className="min-h-screen bg-zinc-50/50 dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200 flex flex-col font-sans transition-colors duration-200">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Search Bar section */}
        <div className="relative z-10 max-w-2xl mx-auto">
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            <div className="absolute left-4 text-zinc-400 pointer-events-none">
              {loading ? (
                <Loader2 className="animate-spin text-indigo-500" size={18} />
              ) : (
                <Search size={18} />
              )}
            </div>
            <input
              id="city-search"
              type="text"
              placeholder="Search any city globally (e.g. London, Tokyo, Singapore)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              disabled={loading}
              className="w-full pl-11 pr-12 py-3.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm font-medium focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 shadow-xs transition-all dark:text-white dark:placeholder-zinc-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-16 p-1 rounded-md text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
              >
                <X size={16} />
              </button>
            )}
            <button
              type="submit"
              disabled={loading || !searchQuery.trim()}
              className="absolute right-2 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-sm transition-all disabled:opacity-50 disabled:hover:bg-indigo-600 cursor-pointer"
            >
              Analyze
            </button>
          </form>
        </div>

        {/* Warning Banner / Error Alert */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -10 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -10 }}
              className="overflow-hidden"
            >
              <div className="max-w-2xl mx-auto p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 rounded-2xl flex items-start gap-3">
                <AlertTriangle className="text-amber-600 dark:text-amber-400 shrink-0 mt-0.5 animate-bounce" size={18} />
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-amber-800 dark:text-amber-300">
                    {error}
                  </h3>
                  <p className="text-xs text-amber-700 dark:text-amber-400/90 mt-0.5">
                    The query was halted to prevent dashboard crash. Ready for new operations.
                  </p>
                </div>
                <button
                  onClick={() => setError(null)}
                  className="text-amber-500 hover:text-amber-700 dark:hover:text-amber-300 text-xs font-semibold px-2 py-1 rounded-lg hover:bg-amber-100/50"
                >
                  Dismiss
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Search presets history list */}
        <SearchHistory
          history={history}
          onSelectCity={(city) => {
            setSearchQuery('');
            queryWeatherData(city);
          }}
          currentCity={currentCity}
        />

        {/* Core Layout Grid */}
        {weather && geocode && weatherDetails ? (
          <div className="space-y-6">
            {/* Top Row: Current Weather & Business Planning Insights */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Current Conditions Component (5/12 widths) */}
              <div className="lg:col-span-5 h-full">
                <CurrentWeatherCard
                  current={weather.current_weather}
                  locationName={geocode.name}
                  country={geocode.country}
                  details={weatherDetails}
                />
              </div>

              {/* Business recommendations (7/12 widths) */}
              <div className="lg:col-span-7 h-full">
                <RecommendationsBox recommendations={recommendations} />
              </div>
            </div>

            {/* Middle Row: Deep Analysis / Analytics Highlights */}
            <MetricsOverview daily={weather.daily} current={weather.current_weather} />

            {/* Bottom Row: 7-Day Forecast Grid */}
            <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/25 dark:bg-zinc-950">
              <ForecastGrid daily={weather.daily} />
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center text-zinc-400">
            <Loader2 className="animate-spin text-indigo-600 mb-4" size={40} />
            <h3 className="text-sm font-semibold">Contacting Weather Stations...</h3>
            <p className="text-xs text-zinc-400 mt-1">Downloading regional atmospheric sensors data</p>
          </div>
        )}
      </main>

      {/* Styled Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 py-6 mt-12 text-center text-xs text-zinc-400 dark:text-zinc-500 transition-colors duration-200">
        <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Weather Intelligence. Powered by Open-Meteo API.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-zinc-600 dark:hover:text-zinc-400 cursor-help">Security Statement</span>
            <span className="hover:text-zinc-600 dark:hover:text-zinc-400 cursor-help">Operational Thresholds</span>
            <span className="hover:text-zinc-600 dark:hover:text-zinc-400 cursor-help">Node Logs</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
