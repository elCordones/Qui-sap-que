# Qui sap què? - Estat i Documentació

## 1. Descripció i Especificacions del Projecte
- **Objectiu principal**: Plataforma de gamificació educativa basada en el format de Jeopardy, potenciada per la IA de Google Gemini (`gemini-3-flash-preview`), per generar taulers de preguntes, pistes dinàmiques, explicacions i consultes al tutor educatiu.
- **Públic destinatari / Usuaris**: Docents i alumnat a l'aula (disseny responsiu per a projectors o tauletes).
- **Llicències i autoria**: David Cordones (2025). Codi sota GNU Affero General Public License v3.0 (`LICENSE.txt`) i continguts sota Creative Commons Attribution-ShareAlike 4.0 International (`CONTENT-LICENSE.txt`).
- **Stack tecnològic**:
  - React `^18.2.0` + React DOM `^18.2.0` + TypeScript `~5.2.2`
  - Vite `^5.1.6` (`@vitejs/plugin-react`)
  - `@google/genai` `^1.34.0` (model `gemini-3-flash-preview`)
  - `lucide-react` `^0.344.0` i `react-markdown` `^9.0.1`
  - Web Audio API nativa per a efectes de so
- **Arquitectura i fitxers clau**:
  - `index.html` i `index.tsx`: Punt d'entrada de l'aplicació web.
  - `App.tsx`: Component principal que gestiona els estats del joc (`setup`, `loading`, `board`, `finished`), equips, torns, puntuacions (amb penalitzacions per pista i rebot), tema visual i idioma.
  - `types.ts`: Definició d'enums (`AppTheme`, `AppLanguage`) i interfícies (`Question`, `Category`, `Team`, `Translations`).
  - `constants.ts`: Traduccions i textos en 5 idiomes (`ca`, `es`, `gl`, `eu`, `en`).
  - `services/geminiService.ts`: Integració amb `@google/genai` (`generateJeopardyGame`, `generateHint`, `generateExplanation`, `generateEducationalContent`).
  - `components/GeminiTutor.tsx`: Component de tutor educatiu amb IA.
  - `components/SettingsModal.tsx`: Modal de configuració de tema (clar, fosc, sistema) i idioma.
  - `components/Footer.tsx`: Peu de pàgina amb autoria i llicències.
  - `utils/audio.ts`: Classe `SoundEffects` (`sfx`) amb tons sintetitzats per a selecció, encert, error i rebot.
  - `vite.config.ts` i `.env.example`: Configuració de Vite amb exposició de `process.env.API_KEY`.

## 2. Estat Actual i Punt de Control (Darrera sessió: 2026-01-24)
- **Estat general**: Inicialitzat i funcional a nivell de codi base (sense canvis pendents al repositori Git).
- **Funcionalitats completades**:
  - [x] Estructura inicial del projecte amb React, TypeScript, Vite i `@google/genai` (commit `002f400`).
  - [x] Generació de taulers Jeopardy de 5 categories x 5 preguntes (100 a 500 punts) en mode tema únic o multitema.
  - [x] Sistema d'equips, torns, pistes amb penalització, rebot entre equips i explicacions generades per IA.
  - [x] Component `GeminiTutor` per a consultes educatives en Markdown.
  - [x] Suport per a 5 idiomes (`ca`, `es`, `gl`, `eu`, `en`) i tema clar/fosc/sistema.
  - [x] Efectes de so sintetitzats amb Web Audio API (`utils/audio.ts`).
- **Punt exacte on ens hem quedat**:
  - El repositori es troba net al commit `002f400` (`feat: Initialize project with React and Gemini API`, 2026-01-24), immediatament després del commit inicial `e74fa60`.
  - No s'han realitzat modificacions posteriors ni hi ha fitxers sense confirmar.
- **Decisions tècniques i incidències conegudes**:
  - `vite.config.ts` injecta `process.env.API_KEY` al client des de `.env`; el fitxer `.env.example` actualment està buit (0 bytes).
  - Les crides a l'API de Gemini utilitzen el model `gemini-3-flash-preview` directament des del client.
  - `package.json` conserva el nom intern `"gemini-eduhub"`, mentre que `metadata.json` i `README.md` identifiquen el projecte com `"Qui sap què"`.

## 3. Full de Ruta d'Implementació (Roadmap / Propers Passos)
- **Tasques immediates per a la següent sessió**:
  - [ ] Verificar la compilació (`npm run build`) i la posada en marxa local (`npm run dev`) amb una `API_KEY` vàlida al fitxer `.env`.
  - [ ] Completar `.env.example` amb la variable `API_KEY=` per documentar la configuració necessària.
- **Millores futures i backlog**:
  - [ ] Avaluar la unificació del nom del paquet a `package.json` (`"gemini-eduhub"` -> `"qui-sap-que"`).
  - [ ] Afegir proves automatitzades o validació de respostes JSON de Gemini en cas d'errors de format.
