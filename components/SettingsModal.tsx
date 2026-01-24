/*
 * Título: Gemini EduHub
 * Autoría: David Cordones
 * Año: 2025
 * Licencia: AGPL v3
 */

import React from 'react';
import { X, Monitor, Moon, Sun, Globe } from 'lucide-react';
import { AppLanguage, AppTheme, Translations } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTheme: AppTheme;
  setTheme: (theme: AppTheme) => void;
  currentLanguage: AppLanguage;
  setLanguage: (lang: AppLanguage) => void;
  t: Translations;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  currentTheme,
  setTheme,
  currentLanguage,
  setLanguage,
  t
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-md border border-gray-200 dark:border-gray-700 max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 shrink-0">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Globe className="w-5 h-5 text-primary-600" />
            {t.settings}
          </h2>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        {/* Content - Scrollable if height is small */}
        <div className="p-6 space-y-8 overflow-y-auto">
          
          {/* Theme Section */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
              {t.theme}
            </h3>
            <div className="grid grid-cols-1 gap-2">
              <button
                onClick={() => setTheme(AppTheme.LIGHT)}
                className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                  currentTheme === AppTheme.LIGHT 
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300' 
                    : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                }`}
              >
                <Sun className="w-5 h-5" />
                <span>{t.themeLight}</span>
              </button>
              
              <button
                onClick={() => setTheme(AppTheme.DARK)}
                className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                  currentTheme === AppTheme.DARK 
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300' 
                    : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                }`}
              >
                <Moon className="w-5 h-5" />
                <span>{t.themeDark}</span>
              </button>

              <button
                onClick={() => setTheme(AppTheme.SYSTEM)}
                className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                  currentTheme === AppTheme.SYSTEM 
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300' 
                    : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                }`}
              >
                <Monitor className="w-5 h-5" />
                <span>{t.themeSystem}</span>
              </button>
            </div>
          </div>

          {/* Language Section */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
              {t.language}
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { code: AppLanguage.ES, label: 'Español' },
                { code: AppLanguage.CA, label: 'Català' },
                { code: AppLanguage.GL, label: 'Galego' },
                { code: AppLanguage.EU, label: 'Euskara' },
                { code: AppLanguage.EN, label: 'English' },
              ].map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`p-2 rounded-md text-sm font-medium transition-all ${
                    currentLanguage === lang.code
                      ? 'bg-primary-600 text-white shadow-md'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};