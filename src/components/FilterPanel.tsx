import React from 'react';
import { Preferences } from '../types';
import { Sparkles, SlidersHorizontal } from 'lucide-react';

interface Props {
  preferences: Preferences;
  onChange: (prefs: Preferences) => void;
  onApply: () => void;
  isLoading: boolean;
}

export function FilterPanel({ preferences, onChange, onApply, isLoading }: Props) {
  const handleChange = (key: keyof Preferences, value: string) => {
    onChange({ ...preferences, [key]: value });
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-stone-100 sticky top-24">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-lg font-semibold flex items-center gap-2 font-serif tracking-wide">
          <SlidersHorizontal className="w-5 h-5 text-stone-900" />
          Refine Style
        </h2>
      </div>

      <div className="space-y-8">
        <div>
          <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-3">Gender</label>
          <div className="flex flex-wrap gap-2">
            {['Male', 'Female', 'Unisex'].map(type => (
              <button
                key={type}
                onClick={() => handleChange('gender', type)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  preferences.gender === type
                    ? 'bg-stone-900 text-white shadow-md scale-105'
                    : 'bg-stone-50 text-stone-600 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-3">Occasion</label>
          <div className="flex flex-wrap gap-2">
            {['Casual', 'Party', 'Formal', 'Athleisure'].map(type => (
              <button
                key={type}
                onClick={() => handleChange('wearType', type)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  preferences.wearType === type
                    ? 'bg-stone-900 text-white shadow-md scale-105'
                    : 'bg-stone-50 text-stone-600 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-3">Weather</label>
          <div className="flex flex-wrap gap-2">
            {['Summer', 'Winter', 'Monsoon', 'Spring'].map(type => (
              <button
                key={type}
                onClick={() => handleChange('weather', type)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  preferences.weather === type
                    ? 'bg-stone-900 text-white shadow-md scale-105'
                    : 'bg-stone-50 text-stone-600 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-3">Size</label>
          <div className="flex flex-wrap gap-2">
            {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(size => (
              <button
                key={size}
                onClick={() => handleChange('size', preferences.size === size ? '' : size)}
                className={`w-10 h-10 rounded-full text-sm font-medium transition-all duration-300 flex items-center justify-center ${
                  preferences.size === size
                    ? 'bg-stone-900 text-white shadow-md scale-105'
                    : 'bg-stone-50 text-stone-600 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-3">Color</label>
            <select
              value={preferences.color}
              onChange={(e) => handleChange('color', e.target.value)}
              className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-sm font-medium text-stone-700 focus:border-stone-900 focus:ring-1 focus:ring-stone-900 outline-none transition-all cursor-pointer appearance-none"
            >
              <option value="">Any Color</option>
              <option value="Black">Black</option>
              <option value="White">White</option>
              <option value="Red">Red</option>
              <option value="Blue">Blue</option>
              <option value="Green">Green</option>
              <option value="Beige">Beige</option>
              <option value="Pink">Pink</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-3">Brand</label>
            <select
              value={preferences.brand}
              onChange={(e) => handleChange('brand', e.target.value)}
              className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-sm font-medium text-stone-700 focus:border-stone-900 focus:ring-1 focus:ring-stone-900 outline-none transition-all cursor-pointer appearance-none"
            >
              <option value="">Any Brand</option>
              <option value="Zara">Zara</option>
              <option value="H&M">H&M</option>
              <option value="Mango">Mango</option>
              <option value="Nike">Nike</option>
              <option value="Adidas">Adidas</option>
              <option value="Gucci">Gucci</option>
              <option value="Prada">Prada</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-3">Price Range</label>
          <select
            value={preferences.priceSort}
            onChange={(e) => handleChange('priceSort', e.target.value)}
            className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-sm font-medium text-stone-700 focus:border-stone-900 focus:ring-1 focus:ring-stone-900 outline-none transition-all cursor-pointer appearance-none"
          >
            <option value="">Any Price</option>
            <option value="lowToHigh">Low to High</option>
            <option value="highToLow">High to Low</option>
          </select>
        </div>

        <button
          onClick={onApply}
          disabled={isLoading}
          className="w-full bg-stone-900 hover:bg-black text-white rounded-xl py-4 font-semibold transition-all duration-300 disabled:opacity-70 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 animate-pulse" />
              Curating...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Suggest More Options
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
