/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Search, X } from 'lucide-react';
import { ThemeConfig } from '../types';

interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
  themeStyles: ThemeConfig;
}

export const SearchBar: React.FC<SearchBarProps> = ({ value, onChange, themeStyles }) => {
  return (
    <div className="relative w-full font-sans dir-rtl" id="search-bar-wrapper">
      <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-400 dark:text-zinc-550">
        <Search className="w-5 h-5" />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="جستجو در عنوان یا توضیحات کار..."
        className={`w-full pr-12 pl-10 py-3 text-sm rounded-xl transition-all outline-hidden border ${themeStyles.inputClass}`}
        id="search-todo-input"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute inset-y-0 left-3 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-zinc-200 transition-colors cursor-pointer"
          id="clear-search-btn"
          aria-label="پاک کردن جستجو"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};
