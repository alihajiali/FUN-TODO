/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export const LoadingSkeleton: React.FC = () => {
  return (
    <div className="space-y-4 w-full dir-rtl font-sans" id="loading-skeleton">
      {[1, 2, 3].map((index) => (
        <div 
          key={index} 
          className="p-5 rounded-2xl border border-gray-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm animate-pulse flex items-start gap-4"
        >
          {/* Work Checkbox area */}
          <div className="w-6 h-6 rounded-lg bg-gray-200 dark:bg-zinc-800 shrink-0"></div>
          
          {/* Main Content Area */}
          <div className="flex-1 space-y-3">
            <div className="h-4 bg-gray-200 dark:bg-zinc-800 rounded w-1/3"></div>
            <div className="h-3 bg-gray-200 dark:bg-zinc-800 rounded w-3/4"></div>
            <div className="flex gap-2 pt-1">
              <div className="h-5 bg-gray-200 dark:bg-zinc-805 rounded-full w-14"></div>
              <div className="h-5 bg-gray-200 dark:bg-zinc-805 rounded-full w-24"></div>
            </div>
          </div>
          
          {/* Action buttons area */}
          <div className="flex gap-2 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-gray-200 dark:bg-zinc-800"></div>
            <div className="w-8 h-8 rounded-lg bg-gray-200 dark:bg-zinc-800"></div>
          </div>
        </div>
      ))}
    </div>
  );
};
