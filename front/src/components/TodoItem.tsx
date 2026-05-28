/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Todo, ThemeConfig } from '../types';
import { Check, Edit3, Trash2, Calendar, AlertCircle } from 'lucide-react';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string | number) => void;
  onEdit: (todo: Todo) => void;
  onDeleteRequest: (id: string | number) => void;
  themeStyles: ThemeConfig;
}

export const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  onToggle,
  onEdit,
  onDeleteRequest,
  themeStyles,
}) => {
  // Gracefully format dates using the standard Persian internationalization API
  const formatPersianDate = (isoString?: string) => {
    if (!isoString) return '';
    try {
      const date = new Date(isoString);
      return new Intl.DateTimeFormat('fa-IR', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(date);
    } catch {
      return '';
    }
  };

  const priorityLabels = {
    low: { text: 'عدم ضرورت', badge: themeStyles.badgeLowClass },
    medium: { text: 'اولویت متوسط', badge: themeStyles.badgeMediumClass },
    high: { text: 'اولویت مبرم', badge: themeStyles.badgeHighClass },
  };

  const priorityMeta = priorityLabels[todo.priority] || priorityLabels.medium;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15, transition: { duration: 0.18 } }}
      className={`p-4 transition-all duration-300 border ${
        todo.completed 
          ? `bg-opacity-40 dark:bg-opacity-20 border-gray-200/50 dark:border-zinc-800/60 ${themeStyles.layoutShape}` 
          : `${themeStyles.cardClass} ${themeStyles.layoutShape} ${themeStyles.cardBorderWidth} ${themeStyles.customGlow}`
      } flex items-start justify-between gap-4 dir-rtl text-right font-sans`}
      id={`todo-card-${todo.id}`}
    >
      <div className="flex gap-3.5 items-start flex-1 min-w-0">
        {/* Custom RTL checkbox with custom theme shape */}
        <button
          onClick={() => onToggle(todo.id)}
          className={`w-6 h-6 border-2 flex items-center justify-center cursor-pointer transition-all shrink-0 mt-0.5 ${
            themeStyles.layoutShape === 'rounded-none' 
              ? 'rounded-none' 
              : themeStyles.layoutShape === 'rounded-3xl' 
                ? 'rounded-full' 
                : 'rounded-lg'
          } ${
            todo.completed
              ? 'bg-emerald-500 border-emerald-500 text-white shadow-xs'
              : `border-gray-300 dark:border-zinc-700 hover:border-indigo-500 focus:outline-hidden`
          }`}
          id={`toggle-checkbox-${todo.id}`}
          aria-label={todo.completed ? 'علامت زدن به عنوان غیر آماده' : 'علامت زدن به عنوان آماده'}
        >
          {todo.completed && <Check className="w-3.5 h-3.5 stroke-[3.5px]" />}
        </button>

        {/* Task Title & descriptive notes */}
        <div className="flex-1 min-w-0 space-y-1.5">
          <h4 
            className={`text-sm font-bold truncate leading-relaxed ${
              todo.completed 
                ? 'text-gray-400 dark:text-zinc-550 line-through decoration-gray-350 dark:decoration-zinc-700 font-medium' 
                : 'text-gray-900 dark:text-white'
            }`}
          >
            {todo.title}
          </h4>
          
          {todo.description && (
            <p 
              className={`text-xs leading-relaxed whitespace-pre-wrap ${
                todo.completed 
                  ? 'text-gray-405 dark:text-zinc-600 line-through decoration-zinc-700' 
                  : 'text-gray-500 dark:text-zinc-400'
              }`}
            >
              {todo.description}
            </p>
          )}

          {/* Row of micro-badges */}
          <div className="flex flex-wrap gap-2 pt-1 items-center">
            {/* Priority element badge customized per theme */}
            <span className={`px-2.5 py-0.5 text-[10px] font-bold ${priorityMeta.badge} ${themeStyles.itemBadgeStyle || 'rounded-full'}`}>
              {priorityMeta.text}
            </span>

            {/* Timings creation badge in Persian */}
            {todo.created_at && (
              <span className="flex items-center gap-1.5 text-[10px] text-gray-400 dark:text-zinc-500">
                <Calendar className="w-3 h-3 ml-0.5 shrink-0" />
                <span>{formatPersianDate(todo.created_at)}</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Editing & Deleting controls */}
      <div className="flex items-center gap-1 shrink-0">
        <button
          onClick={() => onEdit(todo)}
          className="p-2 text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-xl transition-all cursor-pointer"
          id={`edit-btn-${todo.id}`}
          title="ویرایش کار"
        >
          <Edit3 className="w-4 h-4" />
        </button>
        <button
          onClick={() => onDeleteRequest(todo.id)}
          className="p-2 text-gray-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl transition-all cursor-pointer"
          id={`delete-btn-${todo.id}`}
          title="حذف کار از لیست"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
};
