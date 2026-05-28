/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Todo {
  id: string | number;
  title: string;
  description?: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  created_at?: string;
}

export type ThemeId = 
  | 'classic'
  | 'feminine'
  | 'masculine'
  | 'minimal'
  | 'elegant'
  | 'neon'
  | 'pastel';

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  isDark: boolean; // Each theme has both standard and can toggle light/dark
  // Theme palette styles
  bgClass: string; // Container background
  textClass: string; // Secondary/primary text style
  cardClass: string; // Card backgrounds and custom shapes/borders
  borderClass: string;
  inputClass: string;
  primaryBtnClass: string;
  primaryBtnHoverClass: string;
  badgeLowClass: string;
  badgeMediumClass: string;
  badgeHighClass: string;
  accentTextClass: string;
  ringClass: string;
  accentBgClass: string;
  
  // Custom Extra Layout & Theme-specific elements
  layoutShape: 'rounded-none' | 'rounded-lg' | 'rounded-xl' | 'rounded-2xl' | 'rounded-3xl';
  customGlow: string; // custom neon glows or shadows
  cardBorderWidth: string; // border, border-2, etc.
  themeIconName: 'classic' | 'feminine' | 'masculine' | 'minimal' | 'elegant' | 'neon' | 'pastel';
  customBackgroundDecoration?: string; // CSS or SVG overlay pattern
  itemBadgeStyle?: string; // extra customization for general text elements
}

export type TodoFilter = 'all' | 'active' | 'completed';
export type TodoSort = 'created_at_desc' | 'created_at_asc' | 'priority_high' | 'priority_low';
