/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ThemeConfig, ThemeId } from './types';

export const THEME_LIST: { id: ThemeId; name: string; desc: string; previewBg: string }[] = [
  { id: 'classic', name: 'کلاسیک مونوکورپ', desc: 'اداری، حرفه‌ای و استاندارد', previewBg: 'bg-indigo-600' },
  { id: 'feminine', name: 'بهشت ارکیده', desc: 'شکوفه‌های لطیف صورتی و یاسی', previewBg: 'bg-pink-400' },
  { id: 'masculine', name: 'دیوار فولادی', desc: 'سرمه‌ای عمیق، محکم و ساختاریافته', previewBg: 'bg-slate-700' },
  { id: 'minimal', name: 'سفید مطلق', desc: 'طراحی مونوکروم فوق‌ساده و خلوت', previewBg: 'bg-neutral-400' },
  { id: 'elegant', name: 'کاخ مرمرین', desc: 'اشرافی زغالی و کادرهای طلایی', previewBg: 'bg-amber-600' },
  { id: 'neon', name: 'دیستوپیا ۲۰۷۷', desc: 'المان‌های درخشان نئونی و سایبرپنک', previewBg: 'bg-lime-400' },
  { id: 'pastel', name: 'ابر‌های پاستلی', desc: 'رنگ‌های رویایی خامه و نعنا', previewBg: 'bg-teal-300' },
];

export function getThemeStyles(themeId: ThemeId, isDark: boolean): ThemeConfig {
  switch (themeId) {
    case 'feminine':
      return {
        id: 'feminine',
        name: 'بهشت ارکیده',
        isDark,
        bgClass: isDark ? 'bg-[#181115] text-rose-100' : 'bg-[#fff5f7] text-rose-950',
        cardClass: isDark ? 'bg-[#251821] border border-pink-900/60 shadow-lg' : 'bg-white border border-rose-150 shadow-md',
        borderClass: isDark ? 'border-pink-900/40' : 'border-rose-100',
        textClass: isDark ? 'text-pink-200' : 'text-rose-900',
        inputClass: isDark 
          ? 'bg-[#181115] border border-pink-950 text-rose-100 focus:ring-pink-450 focus:border-pink-450 placeholder-pink-900/40' 
          : 'bg-white border border-rose-200 text-rose-950 focus:ring-pink-300 focus:border-pink-300 placeholder-rose-300',
        primaryBtnClass: isDark ? 'bg-pink-600 hover:bg-pink-705 text-white' : 'bg-pink-400 hover:bg-pink-500 text-white shadow-sm',
        primaryBtnHoverClass: isDark ? 'hover:bg-pink-705' : 'hover:bg-pink-500',
        badgeLowClass: isDark ? 'bg-[#2d1c27] text-rose-400' : 'bg-rose-100/50 text-rose-600',
        badgeMediumClass: isDark ? 'bg-amber-950/40 text-amber-300 border border-amber-900/35' : 'bg-amber-50 text-amber-700 border border-amber-200',
        badgeHighClass: isDark ? 'bg-pink-950/50 text-pink-300 border border-pink-905/35' : 'bg-pink-50 text-pink-700 border border-pink-200',
        accentTextClass: isDark ? 'text-pink-400' : 'text-pink-600',
        ringClass: 'ring-pink-300 focus:ring-2',
        accentBgClass: isDark ? 'bg-pink-950/30' : 'bg-[#fff0f3]',
        layoutShape: 'rounded-3xl',
        customGlow: 'shadow-[0_4px_25px_-4px_rgba(244,63,94,0.15)] dark:shadow-[0_4px_30px_-5px_rgba(244,63,94,0.3)]',
        cardBorderWidth: 'border-2',
        themeIconName: 'feminine',
        customBackgroundDecoration: 'rose-petals',
        itemBadgeStyle: 'rounded-full border border-pink-200/50 dark:border-pink-905/30',
      };

    case 'masculine':
      return {
        id: 'masculine',
        name: 'دیوار فولادی',
        isDark,
        bgClass: isDark ? 'bg-[#0f172a] text-slate-100' : 'bg-[#f1f5f9] text-slate-900',
        cardClass: isDark ? 'bg-[#1e293b] border border-slate-700 shadow-md' : 'bg-white border border-slate-300 shadow-sm',
        borderClass: isDark ? 'border-slate-700' : 'border-slate-300',
        textClass: isDark ? 'text-slate-200' : 'text-slate-800',
        inputClass: isDark 
          ? 'bg-[#0f172a] border border-slate-700 text-slate-100 focus:ring-slate-500 focus:border-slate-500 placeholder-slate-600' 
          : 'bg-white border border-slate-305 text-slate-800 focus:ring-slate-600 focus:border-slate-650 placeholder-slate-400',
        primaryBtnClass: isDark ? 'bg-slate-700 hover:bg-slate-600 text-white' : 'bg-slate-800 hover:bg-slate-900 text-white shadow-xs',
        primaryBtnHoverClass: isDark ? 'hover:bg-slate-600' : 'hover:bg-slate-900',
        badgeLowClass: isDark ? 'bg-[#182235] text-slate-400' : 'bg-slate-200 text-slate-750',
        badgeMediumClass: isDark ? 'bg-amber-955/40 text-amber-400 border border-amber-900/35' : 'bg-amber-100 text-amber-800 border border-amber-250',
        badgeHighClass: isDark ? 'bg-rose-955/40 text-rose-400 border border-rose-900/35' : 'bg-rose-100 text-rose-800 border border-rose-250',
        accentTextClass: isDark ? 'text-slate-300' : 'text-slate-800',
        ringClass: 'ring-slate-500 focus:ring-2',
        accentBgClass: isDark ? 'bg-slate-800/40' : 'bg-slate-200/50',
        layoutShape: 'rounded-lg',
        customGlow: 'shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] border-t-4 border-slate-500',
        cardBorderWidth: 'border-2',
        themeIconName: 'masculine',
        customBackgroundDecoration: 'steel-mesh',
        itemBadgeStyle: 'rounded-none border-r-4 border-slate-500 bg-slate-100 dark:bg-slate-800/50',
      };

    case 'minimal':
      return {
        id: 'minimal',
        name: 'سفید مطلق',
        isDark,
        bgClass: isDark ? 'bg-black text-[#858585]' : 'bg-white text-[#2a2a2a]',
        cardClass: isDark ? 'bg-transparent border border-neutral-800' : 'bg-transparent border border-zinc-200',
        borderClass: isDark ? 'border-neutral-800' : 'border-zinc-200',
        textClass: isDark ? 'text-neutral-400' : 'text-zinc-650',
        inputClass: isDark 
          ? 'bg-transparent border border-neutral-800 text-white focus:ring-zinc-700 focus:border-zinc-700 placeholder-zinc-800' 
          : 'bg-transparent border border-zinc-200 text-zinc-900 focus:ring-zinc-900 focus:border-zinc-900 placeholder-zinc-300',
        primaryBtnClass: isDark ? 'bg-white text-black hover:bg-neutral-100 font-bold' : 'bg-black text-white hover:bg-neutral-900 font-bold',
        primaryBtnHoverClass: isDark ? 'hover:bg-neutral-100' : 'hover:bg-neutral-950',
        badgeLowClass: 'bg-transparent text-gray-500 border border-neutral-200 dark:border-neutral-855',
        badgeMediumClass: 'bg-transparent text-gray-800 border border-neutral-400 dark:border-neutral-600 dark:text-neutral-305',
        badgeHighClass: 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950 font-bold',
        accentTextClass: isDark ? 'text-white' : 'text-zinc-950',
        ringClass: 'ring-zinc-550 focus:ring-1',
        accentBgClass: isDark ? 'bg-zinc-950' : 'bg-transparent',
        layoutShape: 'rounded-none',
        customGlow: 'shadow-none',
        cardBorderWidth: 'border-b border-t-0 border-l-0 border-r-0',
        themeIconName: 'minimal',
        customBackgroundDecoration: 'blank',
        itemBadgeStyle: 'rounded-none border border-zinc-200 dark:border-zinc-800 text-xs px-1 py-0.5',
      };

    case 'elegant':
      return {
        id: 'elegant',
        name: 'کاخ مرمرین',
        isDark,
        bgClass: isDark ? 'bg-[#110f0e] text-amber-100' : 'bg-[#faf9f6]/95 text-[#2C2520]',
        cardClass: isDark 
          ? 'bg-[#1a1715] border border-amber-600/30' 
          : 'bg-white border border-[#E4DCD3] shadow-md',
        borderClass: isDark ? 'border-amber-600/20' : 'border-[#E4DCD3]',
        textClass: isDark ? 'text-amber-200' : 'text-[#6C5B52]',
        inputClass: isDark 
          ? 'bg-[#110f0e] border border-amber-600/25 text-stone-200 focus:ring-amber-500 focus:border-amber-500' 
          : 'bg-stone-50 border border-[#CBBFB2] text-[#2C2520] focus:ring-amber-600 focus:border-amber-600',
        primaryBtnClass: isDark ? 'bg-amber-500 hover:bg-amber-600 text-[#110f0e] font-serif tracking-widest' : 'bg-[#3e342f] hover:bg-[#2C2520] text-amber-100 font-serif tracking-widest shadow-sm',
        primaryBtnHoverClass: isDark ? 'hover:bg-amber-600' : 'hover:bg-[#2C2520]',
        badgeLowClass: isDark ? 'bg-[#231f1c] text-stone-450 border border-stone-800' : 'bg-stone-100 text-stone-600 border border-stone-200',
        badgeMediumClass: isDark ? 'bg-[#231f1c] text-amber-300 border border-amber-900/30' : 'bg-amber-50 text-amber-800 border-amber-150',
        badgeHighClass: isDark ? 'bg-amber-500/20 text-amber-200 border border-amber-550/40' : 'bg-[#a37e58] text-white',
        accentTextClass: isDark ? 'text-amber-400' : 'text-amber-700',
        ringClass: 'ring-amber-500 focus:ring-1',
        accentBgClass: isDark ? 'bg-amber-950/20' : 'bg-amber-50/55',
        layoutShape: 'rounded-xl',
        customGlow: 'shadow-[0_12px_40px_rgba(0,0,0,0.25)] border-l-4 border-l-amber-500',
        cardBorderWidth: 'border pb-8',
        themeIconName: 'elegant',
        customBackgroundDecoration: 'marble-gold',
        itemBadgeStyle: 'rounded-md border border-[#E4DCD3] dark:border-amber-500/20 font-serif italic text-xs',
      };

    case 'neon':
      return {
        id: 'neon',
        name: 'دیستوپیا ۲۰۷۷',
        isDark,
        bgClass: isDark ? 'bg-black text-[#39ff14]' : 'bg-[#0b0f19] text-[#00ffff]',
        cardClass: isDark 
          ? 'bg-[#080808] border-2 border-[#39ff14] shadow-[0_0_15px_rgba(57,255,20,0.2)]' 
          : 'bg-[#121824] border-2 border-[#00ffff] shadow-[0_0_20px_rgba(0,255,255,0.25)]',
        borderClass: isDark ? 'border-[#39ff14]/70' : 'border-[#00ffff]/70',
        textClass: isDark ? 'text-[#39ff14]' : 'text-[#00ffff]',
        inputClass: isDark 
          ? 'bg-black border-2 border-[#39ff14] text-white focus:ring-lime-400 placeholder-[#39ff14]/30' 
          : 'bg-black border-2 border-[#00ffff] text-white focus:ring-[#00ffff] placeholder-[#00ffff]/30',
        primaryBtnClass: isDark 
          ? 'bg-[#39ff14] text-black font-extrabold uppercase tracking-widest scale-100 active:scale-95' 
          : 'bg-[#00ffff] text-black font-extrabold uppercase tracking-widest scale-100 active:scale-95 shadow-[0_0_10px_rgba(0,255,255,0.35)]',
        primaryBtnHoverClass: isDark ? 'hover:bg-[#32dd12]' : 'hover:bg-[#00dddd]',
        badgeLowClass: 'bg-black border border-zinc-700 text-zinc-400 text-[10px] select-none',
        badgeMediumClass: 'bg-black border border-cyan-500 text-[#00f0ff] text-[10px] select-none',
        badgeHighClass: 'bg-black border border-fuchsia-500 text-[#ff00a0] text-[10px] select-none font-black',
        accentTextClass: isDark ? 'text-[#39ff14]' : 'text-[#f50057]',
        ringClass: 'ring-[#00ffff] focus:ring-2',
        accentBgClass: 'bg-black',
        layoutShape: 'rounded-none',
        customGlow: 'shadow-[0_0_15px_rgba(57,255,20,0.15)] md:shadow-[0_2px_25px_rgba(57,255,20,0.15)]',
        cardBorderWidth: 'border-2',
        themeIconName: 'neon',
        customBackgroundDecoration: 'cyber-grid',
        itemBadgeStyle: 'rounded-none text-[8px] uppercase tracking-wider font-mono border border-current px-1',
      };

    case 'pastel':
      return {
        id: 'pastel',
        name: 'ابر‌های پاستلی',
        isDark,
        bgClass: isDark ? 'bg-[#1b252c] text-teal-150' : 'bg-gradient-to-tr from-[#f0fafb] to-[#f9f5ff] text-slate-805',
        cardClass: isDark ? 'bg-[#24313b] border-2 border-teal-800/45 shadow-sm' : 'bg-white border-2 border-[#e6e2f5] shadow-xs',
        borderClass: isDark ? 'border-teal-900/45' : 'border-[#e6e2f5]',
        textClass: isDark ? 'text-teal-200' : 'text-[#6e5d8b]',
        inputClass: isDark 
          ? 'bg-[#1b252c] border border-teal-800 text-teal-100 focus:ring-teal-300' 
          : 'bg-[#fcfaff] border-2 border-[#e6e2f5] text-slate-750 focus:ring-purple-300',
        primaryBtnClass: isDark ? 'bg-teal-500 hover:bg-teal-600 text-slate-950 font-semibold' : 'bg-[#e9e3ff] hover:bg-[#ded6ff] text-[#785bfa] font-semibold border border-[#d6cbff] shadow-xs',
        primaryBtnHoverClass: isDark ? 'hover:bg-teal-600' : 'hover:bg-[#ded6ff]',
        badgeLowClass: isDark ? 'bg-[#293742] text-slate-350' : 'bg-[#f4f7f6] text-teal-700 border border-teal-100',
        badgeMediumClass: isDark ? 'bg-orange-950/20 text-orange-300 border border-orange-900/25' : 'bg-amber-50 text-amber-700 border border-amber-205',
        badgeHighClass: isDark ? 'bg-teal-950/30 text-teal-300 border border-teal-800/30' : 'bg-rose-50 text-rose-705 border border-rose-205',
        accentTextClass: isDark ? 'text-teal-300' : 'text-purple-650',
        ringClass: 'ring-teal-300 focus:ring-2',
        accentBgClass: isDark ? 'bg-[#293742]' : 'bg-[#f7f5ff]',
        layoutShape: 'rounded-3xl',
        customGlow: 'shadow-[0_12px_30px_rgba(218,206,247,0.3)]',
        cardBorderWidth: 'border-2',
        themeIconName: 'pastel',
        customBackgroundDecoration: 'pastel-clouds',
        itemBadgeStyle: 'rounded-full px-3 text-xs bg-white text-[#785bfa] border border-[#eeeaff] font-bold shadow-[0_2px_4px_rgba(0,0,0,0.01)]',
      };

    case 'classic':
    default:
      return {
        id: 'classic',
        name: 'کلاسیک مونوکورپ',
        isDark,
        bgClass: isDark ? 'bg-[#0b0f19] text-slate-100' : 'bg-[#f8fafc] text-slate-800',
        cardClass: isDark ? 'bg-[#151e2e] border border-slate-800 shadow-xl' : 'bg-white border border-slate-200 shadow-lg',
        borderClass: isDark ? 'border-slate-800' : 'border-slate-200',
        textClass: isDark ? 'text-indigo-400' : 'text-indigo-600',
        inputClass: isDark 
          ? 'bg-[#0b0f19] border border-slate-800 text-slate-100 focus:ring-indigo-500 placeholder-slate-705' 
          : 'bg-white border border-slate-300 text-slate-800 focus:ring-indigo-500 placeholder-slate-400',
        primaryBtnClass: isDark ? 'bg-indigo-550 hover:bg-indigo-650 text-white' : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md',
        primaryBtnHoverClass: isDark ? 'hover:bg-indigo-650' : 'hover:bg-indigo-700',
        badgeLowClass: isDark ? 'bg-[#1c293e] text-slate-400' : 'bg-slate-100 text-slate-650 border border-slate-200/60',
        badgeMediumClass: isDark ? 'bg-amber-950/40 text-amber-400 border border-amber-900/35' : 'bg-amber-50 text-amber-705 border border-amber-200',
        badgeHighClass: isDark ? 'bg-rose-950/40 text-rose-400 border border-rose-900/35' : 'bg-rose-100 text-[#ca3a31] border border-rose-200',
        accentTextClass: isDark ? 'text-indigo-400' : 'text-indigo-650',
        ringClass: 'ring-indigo-500 focus:ring-2',
        accentBgClass: isDark ? 'bg-indigo-950/40' : 'bg-indigo-50/70',
        layoutShape: 'rounded-xl',
        customGlow: 'shadow-[0_4px_12px_rgba(99,102,241,0.06)]',
        cardBorderWidth: 'border',
        themeIconName: 'classic',
        customBackgroundDecoration: 'corporate-lines',
        itemBadgeStyle: 'rounded-lg border border-slate-205 dark:border-slate-800/80',
      };
  }
}
