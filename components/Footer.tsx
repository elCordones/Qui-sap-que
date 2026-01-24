/*
 * Título: Qui sap què
 * Autoría: David Cordones
 * Año: 2025
 * Licencia: AGPL v3
 */

import React from 'react';
import { Translations } from '../types';

interface FooterProps {
  t: Translations;
}

export const Footer: React.FC<FooterProps> = ({ t }) => {
  return (
    <footer className="w-full bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-8 mt-auto">
      <div className="container mx-auto px-4 text-center">
        
        {/* Author Line */}
        <p className="text-gray-900 dark:text-white font-bold text-lg mb-2">
          {t.footerAuthor} — 2025
        </p>
        
        {/* License Line */}
        <div className="text-sm text-gray-600 dark:text-gray-400 flex flex-col md:flex-row items-center justify-center gap-2 md:gap-6 flex-wrap">
          
          <div className="flex items-center gap-2">
            <span className="font-semibold">{t.footerLicenseCode}:</span>
            <a 
              href="LICENSE.txt" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 underline underline-offset-2 transition-colors"
            >
              AGPL v3
            </a>
          </div>
          
          <span className="hidden md:inline text-gray-300 dark:text-gray-600">|</span>
          
          <div className="flex items-center gap-2">
            <span className="font-semibold">{t.footerLicenseContent}:</span>
            <a 
              href="CONTENT-LICENSE.txt" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 underline underline-offset-2 flex items-center gap-1 transition-colors"
            >
              CC BY-SA 4.0
              <div className="flex items-center gap-0.5 ml-1">
                <img 
                  src="https://mirrors.creativecommons.org/presskit/icons/cc.svg?ref=chooser-v1" 
                  alt="CC" 
                  className="h-4 w-4 opacity-80" 
                />
                <img 
                  src="https://mirrors.creativecommons.org/presskit/icons/by.svg?ref=chooser-v1" 
                  alt="BY" 
                  className="h-4 w-4 opacity-80" 
                />
                <img 
                  src="https://mirrors.creativecommons.org/presskit/icons/sa.svg?ref=chooser-v1" 
                  alt="SA" 
                  className="h-4 w-4 opacity-80" 
                />
              </div>
            </a>
          </div>

        </div>

        <p className="mt-4 text-xs text-gray-400 dark:text-gray-500">
          Qui sap què? — Un projecte educatiu multilingüe
        </p>
      </div>
    </footer>
  );
};
