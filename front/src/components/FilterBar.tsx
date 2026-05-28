/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TodoFilter, TodoSort, ThemeConfig } from '../types';
import { Check, Columns, ArrowUpDown, Clock, AlertTriangle } from 'lucide-react';

interface FilterBarProps {
  activeFilter: TodoFilter;
  onFilterChange: (filter: TodoFilter) => void;
  activeSort: TodoSort;
  onSortChange: (sort: TodoSort) => void;
  themeStyles: ThemeConfig;
  counts: {
    all: number;
    active: number;
    completed: number;
  };
}

export const FilterBar: React.FC<FilterBarProps> = ({
  activeFilter,
  onFilterChange,
  activeSort,
  onSortChange,
  themeStyles,
  counts,
}) => {
  const filters: { id: TodoFilter; name: string; count: number }[] = [
    { id: 'all', name: 'همه کارها', count: counts.all },
    { id: 'active', name: 'فعال', count: counts.active },
    { id: 'completed', name: 'انجام شده', count: counts.completed },
  ];

  const sortOptions: { id: TodoSort; label: string; icon: React.ReactNode }[] = [
    { id: 'created_at_desc', label: 'جدیدترین‌ها', icon: <Clock className="w-3.5 h-3.5 ml-1.5" /> },
    { id: 'created_at_asc', label: 'قدیمی‌ترین‌ها', icon: <Clock className="w-3.5 h-3.5 ml-1.5" /> },
    { id: 'priority_high', label: 'اولویت بالا', icon: <AlertTriangle className="w-3.5 h-3.5 ml-1.5 text-rose-500" /> },
    { id: 'priority_low', label: 'اولویت پایین', icon: <AlertTriangle className="w-3.5 h-3.5 ml-1.5 text-blue-500" /> },
  ];

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2 font-sans dir-rtl" id="filter-bar-wrapper">
      {/* Filters layout */}
      <div className="flex gap-1.5 bg-gray-100/80 dark:bg-zinc-900/60 p-1 rounded-xl border border-gray-200/50 dark:border-zinc-800/80 self-start sm:self-auto">
        {filters.map((filter) => {
          const isActive = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              onClick={() => onFilterChange(filter.id)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                isActive
                  ? `${themeStyles.accentBgClass} ${themeStyles.accentTextClass} shadow-xs`
                  : 'text-gray-500 dark:text-zinc-400 hover:text-gray-700 dark:hover:text-zinc-200'
              }`}
              id={`filter-tab-${filter.id}`}
            >
              <span>{filter.name}</span>
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                isActive 
                  ? 'bg-white dark:bg-zinc-850 shadow-2xs' 
                  : 'bg-gray-200/60 dark:bg-zinc-800 text-gray-500 dark:text-zinc-400'
              }`}>
                {filter.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Sorting options layout */}
      <div className="flex items-center gap-2">
        <label className="text-xs text-gray-400 dark:text-zinc-500 flex items-center gap-1">
          <ArrowUpDown className="w-3.5 h-3.5 ml-1" />
          مرتب‌سازی:
        </label>
        <select
          value={activeSort}
          onChange={(e) => onSortChange(e.target.value as TodoSort)}
          className={`text-xs py-1.5 pr-8 pl-3 rounded-lg border outline-hidden transition-all bg-white dark:bg-zinc-900 cursor-pointer ${themeStyles.inputClass}`}
          id="sort-todo-dropdown"
        >
          {sortOptions.map((opt) => (
            <option key={opt.id} value={opt.id} className="bg-white dark:bg-zinc-900">
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
