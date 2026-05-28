/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { THEME_LIST, getThemeStyles } from '../themes';
import { ThemeId, ThemeConfig } from '../types';
import { 
  Briefcase, 
  Heart, 
  Shield, 
  Circle, 
  Crown, 
  Zap, 
  Cloud,
  Palette
} from 'lucide-react';

interface ThemeSelectorProps {
  currentThemeId: ThemeId;
  onThemeSelect: (id: ThemeId) => void;
  themeStyles: ThemeConfig;
}

const getThemeIcon = (id: ThemeId) => {
  switch (id) {
    case 'classic':
      return <Briefcase className="w-4 h-4" />;
    case 'feminine':
      return <Heart className="w-4 h-4" />;
    case 'masculine':
      return <Shield className="w-4 h-4" />;
    case 'minimal':
      return <Circle className="w-3 h-3 fill-current" />;
    case 'elegant':
      return <Crown className="w-4 h-4" />;
    case 'neon':
      return <Zap className="w-4 h-4" />;
    case 'pastel':
      return <Cloud className="w-4 h-4" />;
    default:
      return <Palette className="w-4 h-4" />;
  }
};

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({
  currentThemeId,
  onThemeSelect,
  themeStyles,
}) => {
  const currentTheme = THEME_LIST.find((t) => t.id === currentThemeId) || THEME_LIST[0];

  return (
    <div 
      className="p-2.5 rounded-xl border bg-white/90 dark:bg-zinc-900/90 border-gray-200/80 dark:border-zinc-800 shadow-xs flex flex-row items-center justify-between gap-3 dir-rtl text-right" 
      id="theme-selector-panel"
    >
      {/* Title & Active theme name */}
      <div className="flex items-center gap-2 px-1 text-right select-none shrink-0">
        <Palette className="w-4 h-4 text-indigo-550 shrink-0" />
        <span className="text-xs font-semibold text-gray-500 dark:text-zinc-450 hidden sm:inline">پوسته:</span>
        <span className={`text-xs font-black px-2 py-0.5 rounded-lg ${themeStyles.accentBgClass} ${themeStyles.accentTextClass}`}>
          {currentTheme.name}
        </span>
      </div>

      {/* Circle icons row */}
      <div className="flex items-center gap-1.5 justify-end flex-wrap">
        {THEME_LIST.map((theme) => {
          const isSelected = theme.id === currentThemeId;
          const isDarkState = themeStyles.isDark;
          const themeStyleObj = getThemeStyles(theme.id, isDarkState);

          return (
            <button
              key={theme.id}
              onClick={() => onThemeSelect(theme.id)}
              className={`relative p-2 rounded-full border transition-all duration-200 cursor-pointer flex items-center justify-center group ${
                isSelected
                  ? `${themeStyleObj.primaryBtnClass} border-transparent scale-105 shadow-xs`
                  : 'border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900 text-gray-400 hover:text-gray-700 dark:text-zinc-450 dark:hover:text-zinc-200 hover:scale-105'
              }`}
              id={`theme-btn-${theme.id}`}
              title={`${theme.name} - ${theme.desc}`}
            >
              {getThemeIcon(theme.id)}

              {/* Elegant tooltip */}
              <span className="absolute bottom-full mb-2 hidden group-hover:flex flex-col items-center z-10 pointer-events-none">
                <span className="bg-slate-900 text-white text-[10px] py-1 px-2.5 rounded-md shadow-md font-sans font-bold whitespace-nowrap">
                  {theme.name}
                </span>
                <span className="w-1.5 h-1.5 bg-slate-900 rotate-45 -mt-1"></span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
