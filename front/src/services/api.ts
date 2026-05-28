/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Todo } from '../types';

const DEFAULT_API_BASE = 'http://localhost:8000';

// Safely extract the API base URL from Vite's environment variables
const API_BASE_URL = (((import.meta as any).env?.VITE_API_BASE_URL) || DEFAULT_API_BASE).replace(/\/$/, '');

// Default mock data to populate in localStorage for offline testing
const DEFAULT_PERSISTENT_TODOS: Todo[] = [
  {
    id: 'mock-1',
    title: 'طراحی رابط کاربری برنامه Todo Work به زبان فارسی',
    description: 'طراحی قالب راست‌چین (RTL) همراه با منوی انتخاب پوسته و دکمه تغییر حالت شب',
    completed: true,
    priority: 'high',
    created_at: new Date(Date.now() - 3600000 * 24).toISOString(),
  },
  {
    id: 'mock-2',
    title: 'اتصال به وب‌سرویس و دریافت لیست کارها',
    description: 'پیاده‌سازی متدهای CRUD با استفاده از Fetch API و هماهنگ‌سازی آن با پایگاه داده گیت',
    completed: false,
    priority: 'high',
    created_at: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
  {
    id: 'mock-3',
    title: 'بررسی روت‌های OpenAPI در Swagger',
    description: 'تست تکی و گروهی متدهای GET، POST، PUT و DELETE بر روی آی‌پی محلی',
    completed: false,
    priority: 'medium',
    created_at: new Date(Date.now() - 3600000 * 2).toISOString(),
  },
  {
    id: 'mock-4',
    title: 'خرید قهوه اسپرسو برای تمرکز بیشتر',
    description: 'تهیه دانه قهوه تازه رست شده از کافه محلی',
    completed: false,
    priority: 'low',
    created_at: new Date(Date.now() - 3600000 * 1).toISOString(),
  },
];

// Local state helpers (acts as the LocalStorage database fallback)
const getLocalTodos = (): Todo[] => {
  const local = localStorage.getItem('todo_work_items');
  if (!local) {
    localStorage.setItem('todo_work_items', JSON.stringify(DEFAULT_PERSISTENT_TODOS));
    return DEFAULT_PERSISTENT_TODOS;
  }
  return JSON.parse(local);
};

const saveLocalTodos = (todos: Todo[]): void => {
  localStorage.setItem('todo_work_items', JSON.stringify(todos));
};

export interface ApiStatus {
  isOffline: boolean;
  checked: boolean;
}

// Global cache for connection state
let lastKnownOfflineState = false;

export const TodoApiService = {
  getBaseUrl(): string {
    return API_BASE_URL;
  },

  // Check if server is running by attempting to fetch with a timeout
  async checkConnection(): Promise<boolean> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 1200);
      
      const res = await fetch(`${API_BASE_URL}/api/todos/`, { 
        method: 'GET',
        signal: controller.signal 
      });
      clearTimeout(timeoutId);
      
      const isOk = res.ok || res.status === 404 || res.status === 200;
      lastKnownOfflineState = !isOk;
      return isOk;
    } catch {
      lastKnownOfflineState = true;
      return false; // Failed to fetch (probably Server Offline or CORS issue)
    }
  },

  isOfflineMode(): boolean {
    return lastKnownOfflineState;
  },

  async getAll(): Promise<{ data: Todo[]; isOffline: boolean }> {
    try {
      const res = await fetch(`${API_BASE_URL}/api/todos/`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });
      if (!res.ok) {
        throw new Error('Server responded with an error status');
      }
      const data: Todo[] = await res.json();
      lastKnownOfflineState = false;
      return { data, isOffline: false };
    } catch (e) {
      console.warn('Backend API connection failed, falling back to LocalStorage', e);
      lastKnownOfflineState = true;
      return { data: getLocalTodos(), isOffline: true };
    }
  },

  async getById(id: string | number): Promise<{ data: Todo; isOffline: boolean }> {
    try {
      const res = await fetch(`${API_BASE_URL}/api/todos/${id}/`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });
      if (!res.ok) {
        throw new Error('Server responded with an error status');
      }
      const data: Todo = await res.json();
      lastKnownOfflineState = false;
      return { data, isOffline: false };
    } catch (e) {
      console.warn(`Backend connection failed for todo ${id}, using LocalStorage`, e);
      lastKnownOfflineState = true;
      const local = getLocalTodos();
      const todo = local.find(t => String(t.id) === String(id));
      if (!todo) throw new Error('کار در حافظه محلی یافت نشد.');
      return { data: todo, isOffline: true };
    }
  },

  async create(todo: Omit<Todo, 'id'>): Promise<{ data: Todo; isOffline: boolean }> {
    try {
      const res = await fetch(`${API_BASE_URL}/api/todos/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(todo),
      });
      if (!res.ok) {
        throw new Error('Server rejected creation');
      }
      const data: Todo = await res.json();
      lastKnownOfflineState = false;
      return { data, isOffline: false };
    } catch (e) {
      console.warn('Backend connection failed on create, using LocalStorage', e);
      lastKnownOfflineState = true;
      const local = getLocalTodos();
      const newTodo: Todo = {
        ...todo,
        id: `local-${Date.now()}`,
        created_at: new Date().toISOString(),
      };

      local.push(newTodo);
      saveLocalTodos(local);
      return { data: newTodo, isOffline: true };
    }
  },

  async updateFully(id: string | number, todo: Todo): Promise<{ data: Todo; isOffline: boolean }> {
    try {
      const res = await fetch(`${API_BASE_URL}/api/todos/${id}/`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(todo),
      });
      if (!res.ok) {
        throw new Error('Server rejected update');
      }
      const data: Todo = await res.json();
      lastKnownOfflineState = false;
      return { data, isOffline: false };
    } catch (e) {
      console.warn(`Backend connection failed on full update for ${id}, using LocalStorage`, e);
      lastKnownOfflineState = true;
      const local = getLocalTodos();
      const index = local.findIndex(t => String(t.id) === String(id));
      if (index !== -1) {
        local[index] = { ...todo, id }; // retain original ID type
        saveLocalTodos(local);
        return { data: local[index], isOffline: true };
      }
      throw new Error('کار مورد نظر یافت نشد.');
    }
  },

  async updatePartially(id: string | number, fields: Partial<Todo>): Promise<{ data: Todo; isOffline: boolean }> {
    try {
      const res = await fetch(`${API_BASE_URL}/api/todos/${id}/`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      if (!res.ok) {
        throw new Error('Server rejected partial update');
      }
      const data: Todo = await res.json();
      lastKnownOfflineState = false;
      return { data, isOffline: false };
    } catch (e) {
      console.warn(`Backend connection failed on partial update for ${id}, using LocalStorage`, e);
      lastKnownOfflineState = true;
      const local = getLocalTodos();
      const index = local.findIndex(t => String(t.id) === String(id));
      if (index !== -1) {
        local[index] = { ...local[index], ...fields };
        saveLocalTodos(local);
        return { data: local[index], isOffline: true };
      }
      throw new Error('کار مورد نظر یافت نشد.');
    }
  },

  async delete(id: string | number): Promise<{ success: boolean; isOffline: boolean }> {
    try {
      const res = await fetch(`${API_BASE_URL}/api/todos/${id}/`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      });
      if (!res.ok) {
        throw new Error('Server rejected deletion');
      }
      lastKnownOfflineState = false;
      return { success: true, isOffline: false };
    } catch (e) {
      console.warn(`Backend connection failed on delete for ${id}, using LocalStorage`, e);
      lastKnownOfflineState = true;
      const local = getLocalTodos();
      const filtered = local.filter(t => String(t.id) !== String(id));
      saveLocalTodos(filtered);
      return { success: true, isOffline: true };
    }
  }
};
