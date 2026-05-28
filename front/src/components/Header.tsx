/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sun, Moon, Database, RefreshCw, Wifi, WifiOff } from 'lucide-react';
import { ThemeConfig } from '../types';

interface HeaderProps {
  isDark: boolean;
  onToggleDark: () => void;
  themeStyles: ThemeConfig;
  apiBaseUrl: string;
  isOffline: boolean;
  onRefresh: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isDark,
  onToggleDark,
  themeStyles,
  apiBaseUrl,
  isOffline,
  onRefresh,
}) => {
  return (
    <header className={`border-b ${themeStyles.cardClass} py-4 px-4 sm:px-6 lg:px-8 font-sans dir-rtl`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Left tools controls (theme switchers, offline metrics) */}
        <div className="flex items-center gap-3">
          {/* Theme switcher */}
          <button
            onClick={onToggleDark}
            className={`p-2.5 rounded-xl border border-gray-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-gray-500 hover:text-gray-700 dark:text-zinc-400 dark:hover:text-zinc-200 transition-all cursor-pointer`}
            id="theme-dark-toggle-btn"
            title={isDark ? 'تغییر به پوسته روز' : 'تغییر به پوسته شب'}
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-indigo-500" />}
          </button>

          {/* Sync Refresher indicator button */}
          <button
            onClick={onRefresh}
            className={`p-2.5 rounded-xl border border-gray-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-gray-500 hover:text-gray-700 dark:text-zinc-400 dark:hover:text-zinc-200 transition-all cursor-pointer active:scale-95`}
            id="header-refresh-btn"
            title="به‌روزرسانی و بررسی اتصال سرور"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          {/* API Server status info container (non-intrusive) */}
          <div className="hidden xs:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gray-50 dark:bg-zinc-900 border border-gray-200/30 dark:border-zinc-800 text-[10px] sm:text-xs">
            <Database className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-gray-500 dark:text-zinc-450 truncate max-w-[120px] sm:max-w-xs font-mono">
              {apiBaseUrl}
            </span>
            {isOffline ? (
              <span className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400 font-semibold mr-1.5 shrink-0">
                <span className="relative flex h-2 w-2 ml-1">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                </span>
                <span>آفلاین</span>
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold mr-1.5 shrink-0">
                <span className="relative flex h-2 w-2 ml-1">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>متصل</span>
              </span>
            )}
          </div>
        </div>

        {/* Right title info details */}
        <div className="text-right">
          <div className="flex items-center gap-2 justify-end">
            <span className={`w-2 h-6 rounded-full block bg-linear-to-b ${themeStyles.primaryBtnClass}`}></span>
            <h1 className="text-lg font-black text-gray-900 dark:text-white tracking-tight">
              برنامه مدیریت کارها
            </h1>
          </div>
          <p className="text-[10px] sm:text-xs text-gray-400 dark:text-zinc-500 block mr-4">
            توسعه یافته به زبان فارسی با ساختار مدرن RTL
          </p>
        </div>

      </div>
    </header>
  );
};
