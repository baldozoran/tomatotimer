# 🍅 Tomato Timer

**Timer Pomodoro** configurabile, disponibile come **estensione Chrome** e come pagina web. Include preset per videoterminalisti (15 min di pausa ogni 2 ore), notifiche desktop e suono allo scadere.

[![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-4285F4?logo=googlechrome&logoColor=white)](https://chrome.google.com/webstore)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

## ✨ Funzionalità

- **Lavoro e pausa configurabili** — imposta minuti di lavoro e di pausa (anche decimali, es. 3,75 min)
- **Preset rapidi**
  - Videoterminalisti: 2 ore lavoro / 15 min pausa (conforme alla normativa)
  - Classico: 30 min lavoro / 3,75 min pausa
- **Notifiche desktop** — allo scadere del timer (Chrome, Edge, Firefox; su Mac funziona quando usi l’estensione o un server locale)
- **Popup sulla pagina** — avviso visibile direttamente nel browser oltre alla notifica di sistema
- **Suono** — beep allo scadere di ogni fase
- **Estensione Chrome** — un clic sull’icona apre il timer in una nuova scheda

---

## 🚀 Estensione Chrome

### Installazione (caricamento in sviluppo)

1. Apri Chrome e vai su **`chrome://extensions`**
2. Attiva **Modalità sviluppatore** (in alto a destra)
3. Clicca **Carica estensione non pacchettizzata**
4. Seleziona la cartella **`extension`** di questo progetto

L’icona del Tomato Timer apparirà nella barra di Chrome; cliccandola si apre il timer in una nuova scheda.

### Permessi

- **Notifiche** — per mostrare l’avviso desktop allo scadere del timer (la richiesta appare la prima volta che avvii il timer).

---

## 🌐 Uso come pagina web

Puoi usare il timer anche senza estensione:

1. Apri **`extension/tomato_timer.html`** in un browser (doppio clic o da server).
2. Per le **notifiche desktop su Mac**, serve aprire la pagina da un server locale:
   ```bash
   cd extension
   python3 -m http.server 8000
   ```
   Poi apri **http://localhost:8000/tomato_timer.html**

---

## 📁 Struttura del progetto

```
tomatoTimer/
├── README.md
└── extension/
    ├── manifest.json       # Configurazione estensione Chrome (Manifest V3)
    ├── background.js       # Apre il timer in una nuova scheda al clic sull’icona
    ├── tomato_timer.html   # Pagina del timer
    ├── assets/
    │   ├── css/style.css
    │   └── script/app.js
    ├── img/background.jpg  # Sfondo (opzionale)
    ├── icons/              # Icone estensione (48px, 128px)
    └── COME_CARICARE_ESTENSIONE.md  # Guida dettagliata in italiano
```

---

## 🛠 Tecnologie

- **HTML5**, **CSS3**, **JavaScript** (vanilla)
- **Chrome Extension API** (Manifest V3, Service Worker, Notifications)
- **Web Notifications API** e **Web Audio API** (beep)

---

## 📄 Licenza

Questo progetto è rilasciato sotto licenza **MIT**. Vedi il file [LICENSE](LICENSE) per i dettagli.

---

## 🤝 Contributi

I contributi sono benvenuti: apri una _issue_ o una _pull request_ su GitHub.

---

**Tomato Timer** — progetto ufficiale · Estensione Chrome e web app.
