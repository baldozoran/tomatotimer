# Come caricare Tomato Timer come estensione Chrome

Questa guida spiega tutti i passaggi per usare il Tomato Timer come estensione di Chrome (o altro browser Chromium, come Edge).

---

## 1. Preparare la cartella dell’estensione

La cartella `extension` è già pronta con:

- `manifest.json` – configurazione dell’estensione (nome, versione, permessi)
- `background.js` – script che apre il timer in una nuova scheda quando clicchi l’icona
- `tomato_timer.html` – pagina del timer
- `assets/css/style.css` – stili
- `assets/script/app.js` – logica del timer

**Cosa devi fare tu:** copiare l’immagine di sfondo nella cartella dell’estensione.

1. Crea la cartella `img` dentro `extension` (se non c’è già).
2. Copia il file `background.jpg` dalla cartella principale del progetto (`img/background.jpg`) in `extension/img/background.jpg`.

Esempio da Terminale (dalla root del progetto):

```bash
mkdir -p extension/img
cp img/background.jpg extension/img/
```

Se non copi l’immagine, il timer funziona uguale ma lo sfondo non verrà mostrato.

---

## 2. Caricare l’estensione in Chrome (modalità sviluppatore)

1. Apri **Chrome**.
2. Nella barra degli indirizzi scrivi:  
   `chrome://extensions`
3. In alto a destra attiva **“Modalità sviluppatore”** (Developer mode).
4. Clicca **“Carica estensione non pacchettizzata”** (Load unpacked).
5. Scegli la cartella **`extension`** del progetto (quella che contiene `manifest.json`).
6. Clicca **“Seleziona”** (o “Apri”).

L’estensione **Tomato Timer** comparirà nella lista. Vedrai l’icona a forma di puzzle (estensione senza icona personalizzata) nella barra di Chrome.

---

## 3. Usare l’estensione

1. Clicca sull’icona dell’estensione (nella barra degli strumenti di Chrome, vicino alla barra degli indirizzi).
2. Si aprirà una **nuova scheda** con il Tomato Timer.
3. Configura lavoro e pausa, clicca **Avvia** e usa il timer come al solito.
4. Le **notifiche desktop** (anche su Mac) funzionano perché la pagina viene aperta con protocollo `chrome-extension://`. Alla prima partenza del timer, Chrome chiederà il permesso per le notifiche; una volta concesso, non chiederà più.

**Nota:** Se l’icona non si vede, clicca sul simbolo “Estensioni” (puzzle) nella barra e fissa “Tomato Timer” così resta sempre visibile.

---

## 4. Aggiornare l’estensione dopo modifiche

Se modifichi i file dentro `extension` (HTML, CSS, JS):

1. Vai su `chrome://extensions`.
2. Trova **Tomato Timer** e clicca sul pulsante **“Aggiorna”** (icona di refresh).

Chrome ricaricherà l’estensione con le ultime modifiche. Riapri la scheda del timer (o clicca di nuovo sull’icona) per vedere i cambiamenti.

---

## 5. (Opzionale) Aggiungere un’icona personalizzata

Per avere un’icona dedicata invece del puzzle:

1. Crea due file PNG:
   - `extension/icons/icon48.png` (48×48 pixel)
   - `extension/icons/icon128.png` (128×128 pixel)
2. Apri `extension/manifest.json` e aggiungi la sezione `action` con le icone:

```json
"action": {
  "default_title": "Apri Tomato Timer",
  "default_icon": {
    "48": "icons/icon48.png",
    "128": "icons/icon128.png"
  }
},
```

3. Salva e su `chrome://extensions` clicca **Aggiorna** sull’estensione.

Puoi usare un’immagine di un pomodoro o del timer; Chrome ridimensionerà automaticamente in base al contesto.

---

## 6. (Opzionale) Pubblicare sul Chrome Web Store

Se in futuro vorrai pubblicare l’estensione nello store:

1. Crea un **account sviluppatore** su [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole) (costo una tantum).
2. Prepara un **pacchetto ZIP** della cartella `extension` (solo i file necessari: manifest, HTML, CSS, JS, img, eventuali icons).
3. Nel dashboard, carica lo ZIP e compila descrizione, screenshot e policy sulla privacy.
4. Invia in revisione; Google controllerà l’estensione prima della pubblicazione.

Per l’uso personale basta il caricamento “non pacchettizzato” descritto nei passaggi 1–3.

---

## Riepilogo passaggi essenziali

| Passo | Cosa fare                                                                             |
| ----- | ------------------------------------------------------------------------------------- |
| 1     | Copiare `img/background.jpg` in `extension/img/`                                      |
| 2     | Aprire `chrome://extensions` e attivare “Modalità sviluppatore”                       |
| 3     | Cliccare “Carica estensione non pacchettizzata” e selezionare la cartella `extension` |
| 4     | Cliccare sull’icona dell’estensione per aprire il timer in una nuova scheda           |

Fine. Il timer funziona come nella versione “sito”: notifiche, suono e preset (incluso videoterminalisti) sono gli stessi.
