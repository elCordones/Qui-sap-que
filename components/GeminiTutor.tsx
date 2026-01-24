/*
 * Título: Gemini EduHub
 * Autoría: David Cordones
 * Año: 2025
 * Licencia: AGPL v3
 */

import React, { useState } from 'react';
import { Sparkles, Send, BookOpen } from 'lucide-react';
import { generateEducationalContent } from '../services/geminiService';
import { Translations, AppLanguage } from '../types';
import ReactMarkdown from 'react-markdown';

interface GeminiTutorProps {
  t: Translations;
  currentLanguage: AppLanguage;
}

export const GeminiTutor: React.FC<GeminiTutorProps> = ({ t, currentLanguage }) => {
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setError('');
    setResult('');

    try {
      // Map language code to full language name for the prompt context
      const langMap: Record<string, string> = {
        'es': 'Spanish',
        'ca': 'Catalan',
        'gl': 'Galician',
        'eu': 'Basque',
        'en': 'English'
      };
      
      const langName = langMap[currentLanguage] || 'Spanish';
      const content = await generateEducationalContent(prompt, langName);
      setResult(content);
    } catch (err) {
      setError(t.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8 flex flex-col gap-6">
      
      {/* Input Section */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-100 dark:border-gray-700">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
            <BookOpen className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          </div>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">{t.askTutor}</h2>
        </div>
        
        <form onSubmit={handleSearch} className="relative">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={t.placeholderPrompt}
            className="w-full h-32 p-4 pr-12 rounded-xl bg-gray-50 dark:bg-gray-900 border-2 border-transparent focus:border-primary-500 focus:bg-white dark:focus:bg-black transition-all resize-none outline-none text-gray-900 dark:text-gray-100 placeholder-gray-400"
          />
          <button
            type="submit"
            disabled={loading || !prompt.trim()}
            className="absolute bottom-4 right-4 p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md"
          >
            {loading ? (
              <Sparkles className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </button>
        </form>
      </div>

      {/* Output Section */}
      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl border border-red-100 dark:border-red-800">
          {error}
        </div>
      )}

      {result && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border border-gray-100 dark:border-gray-700 animate-fade-in">
          <div className="flex items-center gap-2 mb-6 border-b border-gray-100 dark:border-gray-700 pb-4">
            <Sparkles className="w-5 h-5 text-purple-500" />
            <span className="text-sm font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-wide">
              {t.generatedContentLabel}
            </span>
          </div>
          <div className="prose prose-lg dark:prose-invert max-w-none prose-headings:text-primary-700 dark:prose-headings:text-primary-400 prose-a:text-blue-600 dark:prose-a:text-blue-400">
            <ReactMarkdown>{result}</ReactMarkdown>
          </div>
          
          {/* Content License Attribution within the specific content block */}
          <div className="mt-8 pt-4 border-t border-gray-100 dark:border-gray-700 text-xs text-gray-400 flex items-center justify-end gap-1">
             <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1">
               Content License: CC BY-SA 4.0
               <img src="https://mirrors.creativecommons.org/presskit/icons/cc.svg?ref=chooser-v1" alt="" className="h-3 w-3 opacity-60"/>
               <img src="https://mirrors.creativecommons.org/presskit/icons/by.svg?ref=chooser-v1" alt="" className="h-3 w-3 opacity-60"/>
               <img src="https://mirrors.creativecommons.org/presskit/icons/sa.svg?ref=chooser-v1" alt="" className="h-3 w-3 opacity-60"/>
             </a>
          </div>
        </div>
      )}
    </div>
  );
};
