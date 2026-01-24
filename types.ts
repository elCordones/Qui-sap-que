
/*
 * Título: Qui sap què
 * Autoría: David Cordones
 * Año: 2025
 * Licencia: AGPL v3
 */

export enum AppTheme {
  LIGHT = 'light',
  DARK = 'dark',
  SYSTEM = 'system',
}

export enum AppLanguage {
  CA = 'ca',
  ES = 'es',
  GL = 'gl',
  EU = 'eu',
  EN = 'en',
}

export interface Question {
  id: string;
  text: string;
  answer: string;
  points: number;
  answered: boolean;
}

export interface Category {
  categoryName: string;
  questions: Question[];
}

export interface Team {
  name: string;
  score: number;
}

export interface Translations {
  title: string;
  welcome: string;
  numTeams: string;
  eduLevel: string;
  topicMode: string;
  singleTopic: string;
  multiTopic: string;
  mainTopic: string;
  categoryPlaceholder: string;
  aiLanguage: string;
  startBtn: string;
  currentTurn: string;
  scores: string;
  hintBtn: string;
  passBtn: string;
  showAnswerBtn: string;
  explainBtn: string;
  correct: string;
  incorrect: string;
  close: string;
  points: string;
  loading: string;
  error: string;
  footerAuthor: string;
  footerLicenseCode: string;
  footerLicenseContent: string;
  settings: string;
  theme: string;
  themeLight: string;
  themeDark: string;
  themeSystem: string;
  language: string;
  gameFinished: string;
  finalScores: string;
  restart: string;
  hintPenalty: string;
  reboundNotice: string;
  // Added keys for GeminiTutor
  askTutor: string;
  placeholderPrompt: string;
  generatedContentLabel: string;
}
