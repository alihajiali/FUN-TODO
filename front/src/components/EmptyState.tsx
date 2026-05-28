/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ClipboardList, SearchX, CheckCircle, Plus } from 'lucide-react';
import { ThemeConfig } from '../types';

interface EmptyStateProps {
  isSearchActive: boolean;
  activeFilter: 'all' | 'active' | 'completed';
  onResetFilters?: () => void;
  onOpenAddForm?: () => void;
  themeStyles: ThemeConfig;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  isSearchActive,
  activeFilter,
  onResetFilters,
  onOpenAddForm,
  themeStyles,
}) => {
  return (
    <div 
      className={`flex flex-col items-center justify-center text-center p-8 md:p-12 rounded-2xl border border-dashed ${themeStyles.borderClass} ${themeStyles.accentBgClass} font-sans dir-rtl`}
      id="empty-state-container"
    >
      {isSearchActive ? (
        <div className="space-y-4">
          <div className="inline-flex p-4 rounded-full bg-orange-50 dark:bg-orange-950/20 text-orange-600 dark:text-orange-400">
            <SearchX className="w-10 h-10" />
          </div>
          <h4 className="text-lg font-bold text-gray-900 dark:text-white">نتیجه‌ای یافت نشد!</h4>
          <p className="text-sm text-gray-400 dark:text-gray-400 max-w-sm mx-auto">
            متأسفانه گشتی زدیم و هیچ کاری با این عنوان پیدا نکردیم. لطفاً عبارت جستجوی خود را تغییر دهید یا دکمه زیر را فشار دهید.
          </p>
          {onResetFilters && (
            <button
              onClick={onResetFilters}
              className={`mt-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${themeStyles.primaryBtnClass} cursor-pointer`}
              id="empty-state-reset-search"
            >
              پاک کردن عبارات جستجو
            </button>
          )}
        </div>
      ) : activeFilter === 'completed' ? (
        <div className="space-y-4">
          <div className="inline-flex p-4 rounded-full bg-indigo-50 dark:bg-indigo-950/35 text-indigo-600 dark:text-indigo-400">
            <ClipboardList className="w-10 h-10" />
          </div>
          <h4 className="text-lg font-bold text-gray-900 dark:text-white">کاری به اتمام نرسیده است</h4>
          <p className="text-sm text-gray-400 dark:text-gray-400 max-w-xs mx-auto">
            کارهای فعال خود را انجام داده و با علامت زدن آن‌ها به این لیست رنگ و بو دهید!
          </p>
        </div>
      ) : activeFilter === 'active' ? (
        <div className="space-y-4 font-sans text-center">
          <div className="inline-flex p-4 rounded-full bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h4 className="text-lg font-bold text-gray-900 dark:text-white">همه کارها انجام شده است! 🔥</h4>
          <p className="text-sm text-gray-450 dark:text-gray-400 max-w-xs mx-auto">
            تبریک! شما هیچ کار فعالی در این بخش ندارید. زمان استراحت است یا شروع یک کار تازه!
          </p>
          {onOpenAddForm && (
            <button
              onClick={onOpenAddForm}
              className={`mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${themeStyles.primaryBtnClass} cursor-pointer`}
              id="empty-state-add-active"
            >
              <Plus className="w-4 h-4 ml-1" />
              ایجاد کار جدید
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="inline-flex p-4 rounded-full bg-gray-100 dark:bg-zinc-800 text-gray-500 dark:text-zinc-400">
            <ClipboardList className="w-10 h-10" />
          </div>
          <h4 className="text-lg font-bold text-gray-900 dark:text-white">لیست کارهای شما خالی است</h4>
          <p className="text-sm text-gray-400 dark:text-gray-400 max-w-sm mx-auto">
            هیچ کاری برای نمایش وجود ندارد. با تعریف اولین وظیفه، برنامه‌ریزی روز خود را آغاز کنید!
          </p>
          {onOpenAddForm && (
            <button
              onClick={onOpenAddForm}
              className={`mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${themeStyles.primaryBtnClass} cursor-pointer`}
              id="empty-state-create-first"
            >
              <Plus className="w-4 h-4 ml-1" />
              تعریف اولین کار
            </button>
          )}
        </div>
      )}
    </div>
  );
};
