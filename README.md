<div align="center">
  <img src="public/favicon.svg" alt="Logo Qui sap què?" width="96" height="96">

  <h1>Qui sap què? · Jeopardy Educatiu IA</h1>

  <p>
    <strong>Plataforma educativa gamificada tipus Jeopardy multilingüe (5 idiomes) per treballar qualsevol tema a l'aula amb equips, pistes, rebot i IA Google Gemini.</strong>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Versi%C3%B3-1.0-1d4ed8?style=flat-square" alt="Versió 1.0">
    <img src="https://img.shields.io/badge/IA-Google%20Gemini-0ea5e9?style=flat-square&logo=googlegemini&logoColor=white" alt="Google Gemini">
    <img src="https://img.shields.io/badge/Idiomes-CA%20%C2%B7%20ES%20%C2%B7%20GL%20%C2%B7%20EU%20%C2%B7%20EN-10b981?style=flat-square" alt="5 idiomes">
    <a href="LICENSE"><img src="https://img.shields.io/badge/Codi-AGPL%20v3-f97316?style=flat-square&logo=gnu&logoColor=white" alt="Llicència codi AGPL v3"></a>
    <a href="https://creativecommons.org/licenses/by-sa/4.0/"><img src="https://img.shields.io/badge/Continguts-CC%20BY--SA%204.0-64748b?style=flat-square&logo=creativecommons&logoColor=white" alt="CC BY-SA 4.0"></a>
  </p>

  <p>
    <a href="#-guia-ràpida-dús"><strong>🚀 Guia d'instal·lació local</strong></a>
    &nbsp;·&nbsp;
    <a href="#-funcionalitats-principals"><strong>✨ Funcionalitats</strong></a>
    &nbsp;·&nbsp;
    <a href="https://github.com/elCordones/Qui-sap-que/issues"><strong>🐛 Informar d'un error o millora</strong></a>
  </p>
</div>

---

## 📸 Vista prèvia de l'aplicació

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/jeopardy-board-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="docs/screenshots/jeopardy-board-light.png">
    <img src="docs/screenshots/jeopardy-board-light.png" alt="Tauler Jeopardy 5x5 de Qui sap què? amb categories educatives i marcador d'equips" width="100%">
  </picture>
</p>

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/home-light.png" alt="Configuració de partida en tema clar (tema únic o multitema, nivell i equips)" width="100%">
      <br>
      <sub><b>Configuració de partida (mode tema únic o multitema, nivell i equips)</b></sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/home-dark.png" alt="Configuració de partida en tema fosc adaptat per a projectors i PDI" width="100%">
      <br>
      <sub><b>Mode Fosc / Clar / Sistema pensat per a projectors i PDI d'aula</b></sub>
    </td>
  </tr>
</table>

---

## 🎯 Què és i a qui s'adreça?

**Qui sap què?** converteix qualsevol contingut curricular en un concurs **Jeopardy interactiu de 5 categories × 5 preguntes (100 a 500 punts)** generat a mida amb l'API de **Google Gemini**. Està pensat per dinamitzar repassos, avaluacions inicials o finals i sessions cooperatives a la pissarra digital.

* **Destinataris:** Professorat i alumnat d'Educació Primària, Secundària (ESO) i Batxillerat que volen gamificar qualsevol àrea curricular en qüestió de segons.
* **Privacitat i control docent:** Sense comptes d'alumnat ni bases de dades externes. S'executa localment al dispositiu docent fent servir la pròpia clau `API_KEY` de Gemini definida al fitxer `.env`.

---

## ✨ Funcionalitats principals

* **Generació intel·ligent de taulers (5 × 5):** Crea automàticament 5 categories amb 5 nivells de dificultat (`100` a `500` punts) tant en **mode tema únic** com en **mode multitema** (5 categories personalitzades).
* **Dinàmica completa d'aula:** Sistema d'equips configurable, torns rotatius, **pistes dinàmiques** generades per IA (amb penalització proporcional), **rebot entre equips** i **explicacions enriquides** en mostrar cada resposta.
* **Tutor educatiu integrat (`GeminiTutor`):** Espai complementari per resoldre dubtes i ampliar conceptes amb format Markdown durant la sessió.
* **Multiidioma en 5 llengües:** Interfície i generació de continguts disponibles en **Català (`ca`)**, **Castellà (`es`)**, **Gallec (`gl`)**, **Euskera (`eu`)** i **Anglès (`en`)**.
* **Àudio i ergonomia per a PDI:** Efectes sonors sintetitzats amb *Web Audio API* (`utils/audio.ts`) i selector de tema **Clar / Fosc / Sistema 🌓**.

---

## 🚀 Guia ràpida d'ús

### Requisits previs
* **[Node.js](https://nodejs.org/)** (versió 18 LTS o superior) i una clau d'API de [Google AI Studio (Gemini)](https://aistudio.google.com/apikey).

### Execució en local
1. Clona el repositori i instal·la les dependències:
   ```bash
   git clone https://github.com/elCordones/Qui-sap-que.git
   cd Qui-sap-que
   npm install
   ```
2. Copia `.env.example` a `.env` i afegeix-hi la teva clau de Gemini:
   ```env
   API_KEY=la_teva_clau_de_gemini_aqui
   ```
3. Inicia el servidor de desenvolupament:
   ```bash
   npm run dev
   ```

---

<details>
<summary><strong>🧱 Arquitectura tècnica i estructura del projecte</strong></summary>

Desenvolupat amb **React 19 + TypeScript + Vite 6**, Tailwind CSS, `lucide-react`, `react-markdown` i l'SDK oficial `@google/genai`.

```text
Qui-sap-que/
├── index.html                   # App Shell, Tailwind darkMode i Open Graph
├── index.tsx                    # Punt d'entrada React
├── App.tsx                      # Estat del joc, tauler 5×5, equips, pistes i rebots
├── constants.ts                 # Diccionari i18n complet (ca, es, gl, eu, en)
├── types.ts                     # Tipus TypeScript de categories, preguntes i equips
├── components/
│   ├── GeminiTutor.tsx          # Assistent educatiu amb sortida en Markdown
│   ├── SettingsModal.tsx        # Selector d'idioma (5 llengües) i tema Clar/Fosc
│   └── Footer.tsx               # Peu institucional amb llicències AGPL v3 i CC BY-SA 4.0
├── services/
│   └── geminiService.ts         # Generació estructurada JSON (tauler, pistes i explicacions)
├── utils/
│   └── audio.ts                 # Síntesi d'efectes sonors amb Web Audio API
├── public/
│   └── favicon.svg              # Icona vectorial del projecte
├── .env.example                 # Plantilla de configuració d'API_KEY
├── docs/screenshots/            # Captures HD clar/fosc (configuració i tauler 5×5)
├── CONTENT-LICENSE.txt          # Llicència Creative Commons BY-SA 4.0
└── LICENSE                      # Text complet de la llicència GNU AGPL v3
```

</details>

---

## 📄 Llicència i autoria

© **David Cordones · 2026**

* **Codi font:** Llicenciat sota [**GNU AGPL v3**](LICENSE).
* **Continguts i recursos pedagògics:** Llicenciats sota [**Creative Commons BY-SA 4.0**](https://creativecommons.org/licenses/by-sa/4.0/) ([`CONTENT-LICENSE.txt`](CONTENT-LICENSE.txt)).
