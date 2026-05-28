/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Todo, ThemeConfig } from '../types';
import { PlusCircle, Save, X, Calendar, AlertCircle } from 'lucide-react';

interface TodoFormProps {
  todoToEdit: Todo | null;
  onSubmit: (title: string, description: string, priority: 'low' | 'medium' | 'high') => void;
  onCancel: () => void;
  themeStyles: ThemeConfig;
}

export const TodoForm: React.FC<TodoFormProps> = ({
  todoToEdit,
  onSubmit,
  onCancel,
  themeStyles,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [error, setError] = useState('');

  useEffect(() => {
    if (todoToEdit) {
      setTitle(todoToEdit.title);
      setDescription(todoToEdit.description || '');
      setPriority(todoToEdit.priority);
    } else {
      setTitle('');
      setDescription('');
      setPriority('medium');
    }
    setError('');
  }, [todoToEdit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('عنوان کار نمی‌تواند خالی باشد.');
      return;
    }
    onSubmit(title.trim(), description.trim(), priority);
    if (!todoToEdit) {
      setTitle('');
      setDescription('');
      setPriority('medium');
    }
    setError('');
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className={`p-6 border transition-all duration-300 ${themeStyles.layoutShape} ${themeStyles.cardBorderWidth} ${themeStyles.customGlow} ${themeStyles.cardClass} font-sans dir-rtl text-right space-y-4`}
      id="todo-add-edit-form"
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
          {todoToEdit ? 'ویرایش کار انتخابی' : 'افزودن کار جدید'}
        </h3>
        {todoToEdit && (
          <button
            type="button"
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-zinc-200 cursor-pointer"
            id="cancel-edit-btn"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {error && (
        <div className={`flex items-center gap-2 p-3 ${themeStyles.layoutShape} bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900 text-xs text-rose-700 dark:text-rose-300`}>
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Field: Title */}
      <div className="space-y-1.5 text-right">
        <label className="block text-xs font-bold text-gray-750 dark:text-zinc-300">
          عنوان کار <span className="text-rose-550">*</span>
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError('');
          }}
          placeholder="مثلاً: تکمیل مستندات پروژه یا پیاده‌سازی سرویس"
          className={`w-full px-4 py-2.5 text-sm border outline-hidden transition-all ${themeStyles.layoutShape} ${themeStyles.inputClass}`}
          id="todo-form-title-input"
        />
      </div>

      {/* Field: Description */}
      <div className="space-y-1.5 text-right">
        <label className="block text-xs font-bold text-gray-755 dark:text-zinc-300">
          توضیحات تکمیلی (اختیاری)
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="شرح جزئیات برای راهنمایی بیشتر شما در آینده..."
          rows={3}
          className={`w-full px-4 py-2.5 text-sm border outline-hidden transition-all resize-none ${themeStyles.layoutShape} ${themeStyles.inputClass}`}
          id="todo-form-desc-input"
        />
      </div>

      {/* Field: Priority */}
      <div className="space-y-2 text-right">
        <label className="block text-xs font-bold text-gray-755 dark:text-zinc-300 mb-1">
          درجه اولویت و ضرورت انجام
        </label>
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { id: 'low', label: 'پایین / عادی', bg: 'hover:bg-blue-50/50 dark:hover:bg-blue-950/10', active: 'border-blue-500 bg-blue-500/10 dark:bg-blue-950/25 text-blue-600 dark:text-blue-400' },
            { id: 'medium', label: 'متوسط', bg: 'hover:bg-amber-55 bg-opacity-5 dark:hover:bg-amber-950/10', active: 'border-amber-500 bg-amber-500/10 dark:bg-amber-950/25 text-amber-600 dark:text-amber-400' },
            { id: 'high', label: 'بالا / مبرم', bg: 'hover:bg-rose-50/50 dark:hover:bg-rose-950/10', active: 'border-rose-500 bg-rose-500/10 dark:bg-rose-950/25 text-rose-600 dark:text-rose-400' },
          ].map((item) => {
            const isSel = priority === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setPriority(item.id as any)}
                className={`py-2 px-3 text-xs font-semibold border border-gray-200 dark:border-zinc-800 transition-all cursor-pointer text-center ${themeStyles.layoutShape} ${
                  isSel ? item.active : `text-gray-500 dark:text-zinc-400 ${item.bg}`
                }`}
                id={`priority-btn-${item.id}`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Safe interaction actions */}
      <div className="flex gap-2.5 pt-3 justify-end items-center">
        {todoToEdit && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 text-xs font-bold text-gray-500 hover:text-gray-700 dark:text-zinc-400 dark:hover:text-zinc-250 cursor-pointer"
            id="form-cancel-text"
          >
            لغو انصراف
          </button>
        )}
        <button
          type="submit"
          className={`flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold cursor-pointer transition-all ${themeStyles.layoutShape} ${themeStyles.primaryBtnClass}`}
          id="form-submit-btn"
        >
          {todoToEdit ? (
            <>
              <Save className="w-4 h-4 ml-1" />
              <span>ذخیره تغییرات</span>
            </>
          ) : (
            <>
              <PlusCircle className="w-4 h-4 ml-1" />
              <span>افزودن به لیست کارها</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};
