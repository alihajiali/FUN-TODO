/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { Todo, ThemeId, TodoFilter, TodoSort, ThemeConfig } from './types';
import { getThemeStyles } from './themes';
import { TodoApiService } from './services/api';
import { Header } from './components/Header';
import { ThemeSelector } from './components/ThemeSelector';
import { TodoForm } from './components/TodoForm';
import { TodoItem } from './components/TodoItem';
import { SearchBar } from './components/SearchBar';
import { FilterBar } from './components/FilterBar';
import { EmptyState } from './components/EmptyState';
import { LoadingSkeleton } from './components/LoadingSkeleton';
import { ConfirmDialog } from './components/ConfirmDialog';
import { ToastContainer, ToastMessage, ToastType } from './components/Toast';
import { AnimatePresence, motion } from 'motion/react';
import { 
  ClipboardList, 
  CheckCircle, 
  Clock, 
  CheckSquare, 
  Database, 
  AlertCircle,
  Wifi,
  WifiOff
} from 'lucide-react';

export default function App() {
  // --- Persistent Visual Theme & Dark Mode State ---
  const [themeId, setThemeId] = useState<ThemeId>(() => {
    const saved = localStorage.getItem('todo_work_theme');
    return (saved as ThemeId) || 'classic';
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('todo_work_is_dark');
    return saved === 'true';
  });

  // Calculate theme style objects based on state
  const themeStyles = useMemo(() => getThemeStyles(themeId, isDark), [themeId, isDark]);

  // Persist visual identity states
  useEffect(() => {
    localStorage.setItem('todo_work_theme', themeId);
  }, [themeId]);

  useEffect(() => {
    localStorage.setItem('todo_work_is_dark', String(isDark));
    
    // Also toggle the root '.dark' class on HTML for nested components (like inputs, scrollbars)
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // --- Core Todos & API State ---
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorOfflineBadge, setErrorOfflineBadge] = useState<boolean>(false);
  const [todoToEdit, setTodoToEdit] = useState<Todo | null>(null);

  // --- Navigation/Filters State ---
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<TodoFilter>('all');
  const [activeSort, setActiveSort] = useState<TodoSort>('created_at_desc');

  // --- Visual Toasts Notifications State ---
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // --- Deletion Confirmation Dialog Guard State ---
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | number | null>(null);

  // Helper code to fire neat animated visual toast alerts
  const showToast = (text: string, type: ToastType = 'success') => {
    const id = `toast-${Date.now()}`;
    setToasts((prev) => [...prev, { id, text, type }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  };

  // --- Initial Data loading ---
  const loadTodos = async () => {
    setLoading(true);
    try {
      const response = await TodoApiService.getAll();
      setTodos(response.data);
      setErrorOfflineBadge(response.isOffline);
      if (response.isOffline) {
        showToast('سرور شناسایی نشد. در حال کار در حالت ذخیره‌سازی محلی (آفلاین).', 'warning');
      }
    } catch (e) {
      showToast('خطا در بارگیری اطلاعات رخ داد.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  // --- CRUD Action handlers ---
  const handleAddOrUpdateTodo = async (
    title: string,
    description: string,
    priority: 'low' | 'medium' | 'high'
  ) => {
    if (todoToEdit) {
      // Perform UPDATE action
      try {
        const payload: Todo = {
          ...todoToEdit,
          title,
          description,
          priority,
        };
        const res = await TodoApiService.updateFully(todoToEdit.id, payload);
        
        setTodos((prev) =>
          prev.map((item) => (String(item.id) === String(todoToEdit.id) ? res.data : item))
        );
        setErrorOfflineBadge(res.isOffline);
        setTodoToEdit(null);
        showToast('تغییرات کار انتخابی با موفقیت ذخیره شد.', 'success');
      } catch (err) {
        showToast('خطا در ویرایش کار رخ داد.', 'error');
      }
    } else {
      // Perform CREATE action
      try {
        const payload: Omit<Todo, 'id'> = {
          title,
          description,
          completed: false,
          priority,
          created_at: new Date().toISOString(),
        };
        const res = await TodoApiService.create(payload);
        
        setTodos((prev) => [res.data, ...prev]);
        setErrorOfflineBadge(res.isOffline);
        showToast('کار جدید با موفقیت به لیست اضافه شد.', 'success');
      } catch (err) {
        showToast('خطا در ایجاد کار جدید رخ داد.', 'error');
      }
    }
  };

  const handleToggleTodo = async (id: string | number) => {
    const target = todos.find((t) => String(t.id) === String(id));
    if (!target) return;

    try {
      const currentCompleted = target.completed;
      const res = await TodoApiService.updatePartially(id, { completed: !currentCompleted });
      
      setTodos((prev) =>
        prev.map((item) => (String(item.id) === String(id) ? res.data : item))
      );
      setErrorOfflineBadge(res.isOffline);
      
      if (!currentCompleted) {
        showToast('کار با موفقیت انجام شد! عالی بود 🎉', 'success');
      } else {
        showToast('وضعیت کار به فعال بازگردانده شد.', 'info');
      }
    } catch (err) {
      showToast('خطا در به‌روزرسانی کار رخ داد.', 'error');
    }
  };

  const handleDeleteRequest = (id: string | number) => {
    setDeleteConfirmId(id);
  };

  const handleConfirmDelete = async () => {
    if (!deleteConfirmId) return;
    try {
      const res = await TodoApiService.delete(deleteConfirmId);
      setTodos((prev) => prev.filter((item) => String(item.id) !== String(deleteConfirmId)));
      setErrorOfflineBadge(res.isOffline);
      setDeleteConfirmId(null);
      showToast('کار انتخابی با موفقیت از لیست حذف شد.', 'success');
    } catch (err) {
      showToast('خطا در حذف کار رخ داد.', 'error');
    }
  };

  // --- Filtering & Sorting computation ---
  const filteredAndSortedTodos = useMemo(() => {
    let result = [...todos];

    // 1. Text Query Filter
    if (searchQuery.trim()) {
      const criteria = searchQuery.toLowerCase().trim();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(criteria) ||
          (t.description && t.description.toLowerCase().includes(criteria))
      );
    }

    // 2. Status Filter
    if (activeFilter === 'active') {
      result = result.filter((t) => !t.completed);
    } else if (activeFilter === 'completed') {
      result = result.filter((t) => t.completed);
    }

    // 3. Sort logic
    result.sort((a, b) => {
      if (activeSort === 'created_at_desc') {
        const timeA = a.created_at ? new Date(a.created_at).getTime() : 0;
        const timeB = b.created_at ? new Date(b.created_at).getTime() : 0;
        return timeB - timeA;
      }
      if (activeSort === 'created_at_asc') {
        const timeA = a.created_at ? new Date(a.created_at).getTime() : 0;
        const timeB = b.created_at ? new Date(b.created_at).getTime() : 0;
        return timeA - timeB;
      }
      if (activeSort === 'priority_high') {
        const weight = { high: 3, medium: 2, low: 1 };
        return weight[b.priority] - weight[a.priority];
      }
      if (activeSort === 'priority_low') {
        const weight = { high: 3, medium: 2, low: 1 };
        return weight[a.priority] - weight[b.priority];
      }
      return 0;
    });

    return result;
  }, [todos, searchQuery, activeFilter, activeSort]);

  // --- Statistical counts ---
  const counts = useMemo(() => {
    return {
      all: todos.length,
      active: todos.filter((t) => !t.completed).length,
      completed: todos.filter((t) => t.completed).length,
    };
  }, [todos]);

  const completionRate = useMemo(() => {
    if (todos.length === 0) return 0;
    return Math.round((counts.completed / todos.length) * 100);
  }, [todos, counts]);

  // --- Beautiful theme decorations overlay ---
  const renderThemeDecoration = () => {
    const deco = themeStyles.customBackgroundDecoration;
    if (!deco || deco === 'blank') return null;

    switch (deco) {
      case 'rose-petals':
        return (
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-40 select-none">
            <div className="absolute top-[10%] left-[5%] w-72 h-72 bg-rose-250 dark:bg-pink-950/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-pink-100 dark:bg-pink-909/10 rounded-full blur-3xl animate-pulse" />
            <svg className="absolute top-24 right-[15%] w-8 h-8 text-pink-300 dark:text-pink-900/40 opacity-65" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <svg className="absolute bottom-32 left-[12%] w-6 h-6 text-pink-200 dark:text-pink-900/30 opacity-55" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        );
      case 'steel-mesh':
        return (
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-[0.06] dark:opacity-[0.14] select-none">
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle, currentColor 1.5px, transparent 1.5px)',
              backgroundSize: '24px 24px',
              color: isDark ? '#38bdf8' : '#475569'
            }} />
          </div>
        );
      case 'cyber-grid':
        return (
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-[0.12] dark:opacity-[0.25] select-none animate-pulse">
            <div className="absolute inset-0" style={{
              backgroundImage: 'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
              backgroundSize: '40px 40px',
              color: isDark ? '#39ff14' : '#00ffff'
            }} />
          </div>
        );
      case 'marble-gold':
        return (
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-[0.35] dark:opacity-[0.18] select-none">
            <svg className="absolute inset-0 w-full h-full text-amber-500/20" xmlns="http://www.w3.org/2000/svg">
              <path d="M0,100 Q300,50 630,220 T1260,120 T1890,300" fill="none" stroke="currentColor" strokeWidth="1" />
              <path d="M100,500 Q500,200 930,420 T1460,330" fill="none" stroke="currentColor" strokeWidth="0.75" />
            </svg>
            <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-amber-100/10 to-transparent dark:from-amber-955/5 pointer-events-none" />
          </div>
        );
      case 'pastel-clouds':
        return (
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-40 select-none">
            <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#e9e3ff] dark:bg-purple-955/15 rounded-full blur-[100px] animate-pulse" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#f0fafb] dark:bg-teal-955/15 rounded-full blur-[100px] animate-pulse" />
          </div>
        );
      case 'corporate-lines':
      default:
        return (
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-[0.03] dark:opacity-[0.05] select-none">
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
              backgroundSize: '16px 16px',
              color: '#3f51b5'
            }} />
          </div>
        );
    }
  };

  return (
    <div dir="rtl" className={`min-h-screen transition-all duration-300 ${themeStyles.bgClass} pb-16 font-sans select-none relative overflow-hidden text-right`}>
      {renderThemeDecoration()}
      {/* Dynamic Shell Header Row */}
      <Header 
        isDark={isDark} 
        onToggleDark={() => setIsDark(!isDark)} 
        themeStyles={themeStyles} 
        apiBaseUrl={TodoApiService.getBaseUrl()}
        isOffline={errorOfflineBadge}
        onRefresh={loadTodos}
      />

      {/* Main Container body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 lg:mt-8 space-y-6">
        
        {/* Dynamic theme selector ribbon */}
        <ThemeSelector 
          currentThemeId={themeId} 
          onThemeSelect={setThemeId} 
          themeStyles={themeStyles} 
        />

        {/* Dynamic Dual columns grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start" dir="rtl">
          
          {/* Column A: Forms input, edit commands & Dashboard statistics card panel (now on the desktop RIGHT / mobile TOP) */}
          <div className="lg:col-span-4 order-1 lg:order-1 space-y-5">
            
            {/* Dashboard Statistics Indicators (compact sidebar 2x2 grid block) */}
            <div className="grid grid-cols-2 gap-3" id="dashboard-stats-sidebar">
              {[
                {
                  id: 'stat-all',
                  label: 'کل کارها',
                  value: counts.all,
                  desc: 'مجموع وظایف',
                  icon: <ClipboardList className="w-4 h-4 text-indigo-500" />,
                  colorClass: 'text-indigo-650 dark:text-indigo-400',
                },
                {
                  id: 'stat-active',
                  label: 'در جریان',
                  value: counts.active,
                  desc: 'نیاز به پیگیری مکرر',
                  icon: <Clock className="w-4 h-4 text-amber-500" />,
                  colorClass: 'text-amber-600 dark:text-amber-400',
                },
                {
                  id: 'stat-completed',
                  label: 'کارهای اتمام یافته',
                  value: counts.completed,
                  desc: 'با موفقیت برچسب خورده',
                  icon: <CheckCircle className="w-4 h-4 text-emerald-500" />,
                  colorClass: 'text-emerald-600 dark:text-emerald-400',
                },
                {
                  id: 'stat-percent',
                  label: 'نرخ پیشرفت',
                  value: `${completionRate}%`,
                  desc: 'بازدهی برنامه‌ریزی',
                  icon: <CheckSquare className="w-4 h-4 text-fuchsia-500" />,
                  colorClass: 'text-fuchsia-600 dark:text-fuchsia-400',
                },
              ].map((card) => (
                <div 
                  key={card.id} 
                  className={`p-3.5 border transition-all duration-300 ${themeStyles.layoutShape} ${themeStyles.cardBorderWidth} ${themeStyles.customGlow} ${themeStyles.cardClass} shadow-xs flex items-center justify-between`}
                  id={card.id}
                >
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-gray-400 dark:text-zinc-500 block font-bold">
                      {card.label}
                    </span>
                    <span className={`text-base md:text-lg font-black block leading-none ${card.colorClass}`}>
                      {card.value}
                    </span>
                    <span className="text-[9px] text-gray-400 dark:text-zinc-650 block leading-tight truncate max-w-[85px] sm:max-w-none">
                      {card.desc}
                    </span>
                  </div>
                  <div className="p-2 bg-gray-50 dark:bg-zinc-850 rounded-lg shrink-0">
                    {card.icon}
                  </div>
                </div>
              ))}
            </div>

            <TodoForm 
              todoToEdit={todoToEdit}
              onSubmit={handleAddOrUpdateTodo}
              onCancel={() => setTodoToEdit(null)}
              themeStyles={themeStyles}
            />

            {/* Offline Alert notification banner in sidebar if Server is actually offline */}
            {errorOfflineBadge && (
              <div className="p-4 rounded-2xl border border-amber-200/80 dark:border-amber-950/20 bg-amber-50/50 dark:bg-amber-950/10 text-amber-800 dark:text-amber-250 dir-rtl text-right font-sans text-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <WifiOff className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span>برقراری ارتباط با وب‌سرویس ناموفق بود!</span>
                </div>
                <p className="leading-relaxed text-gray-500 dark:text-gray-400">
                  جهت برقراری اتصال واقعی، مطمئن شوید سرور API پیاده شده در <code className="px-1.5 py-0.5 rounded-sm bg-amber-100 dark:bg-amber-950 font-mono text-[10px]">{TodoApiService.getBaseUrl()}</code> روشن است و تنظیمات CORS فعال است. کارها در حافظه محلی ذخیره می‌شوند.
                </p>
              </div>
            )}
          </div>

          {/* Column B: Listing items, searching, filters (now on the desktop LEFT / mobile BOTTOM) */}
          <div className="lg:col-span-8 order-2 lg:order-2 space-y-4">
            
            {/* Action Bar: Search inputs & filter bar selector */}
            <div className={`p-4 md:p-5 rounded-2xl border bg-white dark:bg-zinc-900 border-gray-200/80 dark:border-zinc-800 shadow-xs space-y-4`}>
              <SearchBar 
                value={searchQuery} 
                onChange={setSearchQuery} 
                themeStyles={themeStyles} 
              />
              <FilterBar 
                activeFilter={activeFilter} 
                onFilterChange={setActiveFilter} 
                activeSort={activeSort}
                onSortChange={setActiveSort}
                themeStyles={themeStyles}
                counts={counts}
              />
            </div>

            {/* Render loading cards skeleton or real Todo List */}
            {loading ? (
              <LoadingSkeleton />
            ) : filteredAndSortedTodos.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3" id="todos-list-view">
                <AnimatePresence mode="popLayout">
                  {filteredAndSortedTodos.map((todo) => (
                    <TodoItem
                      key={todo.id}
                      todo={todo}
                      onToggle={handleToggleTodo}
                      onEdit={setTodoToEdit}
                      onDeleteRequest={handleDeleteRequest}
                      themeStyles={themeStyles}
                    />
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <EmptyState
                isSearchActive={!!searchQuery}
                activeFilter={activeFilter}
                onResetFilters={() => {
                  setSearchQuery('');
                  setActiveFilter('all');
                }}
                onOpenAddForm={() => {
                  const titleInput = document.getElementById('todo-form-title-input');
                  titleInput?.focus();
                }}
                themeStyles={themeStyles}
              />
            )}
          </div>

        </div>
      </main>

      {/* Global verification portal models */}
      <ConfirmDialog
        isOpen={deleteConfirmId !== null}
        title="آیا از حذف این کار اطمینان دارید؟"
        message="حذف کار باعث می‌شود این رکورد برای همیشه از لیست شما خارج شود و امکان بازیابی آن وجود نخواهد داشت."
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteConfirmId(null)}
        themeStyles={themeStyles}
      />

      {/* Slide-in notifications portal */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
