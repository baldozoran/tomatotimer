
// Pomodoro Technique defaults: 25 min work, 5 min short break
const DEFAULT_WORK_MIN = 25;
const DEFAULT_BREAK_MIN = 5;

const elTime = document.getElementById("time");
const elStatus = document.getElementById("status");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");
const workMinutesInput = document.getElementById("workMinutes");
const breakMinutesInput = document.getElementById("breakMinutes");
const presetVdtBtn1 = document.getElementById("presetVdtBtn1");
const presetVdtBtn2 = document.getElementById("presetVdtBtn2");
const notificationPopup = document.getElementById("notificationPopup");
const notificationPopupTitle = document.getElementById("notificationPopupTitle");
const notificationPopupBody = document.getElementById("notificationPopupBody");
const notificationPopupHint = document.getElementById("notificationPopupHint");
const notificationPopupOk = document.getElementById("notificationPopupOk");
const progressBar = document.getElementById("progressBar");
const appTitle = document.getElementById("appTitle");
const languageBtn = document.getElementById("languageBtn");
const workLabel = document.getElementById("workLabel");
const breakLabel = document.getElementById("breakLabel");
const statusLabel = document.getElementById("statusLabel");
const progressTrack = document.getElementById("progressTrack");
const hint = document.getElementById("hint");
const languageDialog = document.getElementById("languageDialog");
const langDialogTitle = document.getElementById("langDialogTitle");
const langDialogBody = document.getElementById("langDialogBody");
const languageChoices = document.querySelectorAll("[data-lang-choice]");

let intervalId = null;
let remaining = DEFAULT_WORK_MIN * 60;
let phase = "work"; // "work" | "break"
let audioUnlocked = false;
let phaseTotal = DEFAULT_WORK_MIN * 60;
let statusMode = "ready";

const LANGUAGE_STORAGE_KEY = "tomato_timer_language";
const DEFAULT_LANG = "en";
let currentLang = DEFAULT_LANG;

const translations = {
    en: {
        appTitle: "Pomodoro Timer",
        changeLanguage: "Change language",
        chooseLanguage: "Choose language",
        chooseLanguageBody: "Select your preferred language for Pomodoro Timer.",
        work: "Pomodoro",
        break: "Break",
        status: "Status:",
        start: "Start",
        stop: "Stop",
        reset: "Reset",
        presetLong: "2h work / 15 min break",
        presetShort: "30 min / 3.75 min break",
        progressAria: "Current pomodoro progress",
        hintHtml: "• One <b>pomodoro</b> = one work interval. When the timer rings, take a short break.<br>• After the break, click <b>Start</b> for the next pomodoro.<br>• After 4 pomodori, take a longer break (15–30 min).",
        statusReady: "Ready",
        statusWork: "POMODORO ({minutes} MIN)",
        statusBreak: "BREAK ({minutes} MIN)",
        statusStopped: "Paused (timer stopped)",
        statusBreakDone: "Break ended — start next pomodoro",
        popupTitle: "Pomodoro ended",
        popupBodyWorkDone: "One pomodoro done. Take a short break.",
        popupBodyBreakDone: "Break over. Ready for the next pomodoro.",
        popupClose: "Close",
        fileHint: "To receive desktop notifications on macOS, open the page from a local server: in Terminal go to the project folder and run \"python3 -m http.server 8000\", then open http://localhost:8000/tomato_timer.html",
        documentTitle: "{time} • Pomodoro",
        learnMore: "Learn more about the Pomodoro technique",
    },
    it: {
        appTitle: "Pomodoro Timer",
        changeLanguage: "Cambia lingua",
        chooseLanguage: "Scegli la lingua",
        chooseLanguageBody: "Seleziona la lingua preferita per Pomodoro Timer.",
        work: "Pomodoro",
        break: "Pausa",
        status: "Stato:",
        start: "Avvia",
        stop: "Stop",
        reset: "Reset",
        presetLong: "2h lavoro / 15 min pausa",
        presetShort: "30 min / 3,75 min pausa",
        progressAria: "Avanzamento pomodoro corrente",
        hintHtml: "• Un <b>pomodoro</b> = un intervallo di lavoro. Quando suona il timer, fai una pausa breve.<br>• Finita la pausa, clicca <b>Avvia</b> per il prossimo pomodoro.<br>• Dopo 4 pomodori, fai una pausa più lunga (15–30 min).",
        statusReady: "Pronto",
        statusWork: "POMODORO ({minutes} MIN)",
        statusBreak: "PAUSA ({minutes} MIN)",
        statusStopped: "In pausa (timer fermo)",
        statusBreakDone: "Pausa finita — avvia il prossimo pomodoro",
        popupTitle: "Pomodoro scaduto",
        popupBodyWorkDone: "Un pomodoro completato. Fai una pausa breve.",
        popupBodyBreakDone: "Pausa finita. Pronto per il prossimo pomodoro.",
        popupClose: "Chiudi",
        fileHint: "Per vedere le notifiche anche su macOS, apri la pagina da un server locale: nel Terminale vai nella cartella del progetto e lancia \"python3 -m http.server 8000\", poi apri http://localhost:8000/tomato_timer.html",
        documentTitle: "{time} • Pomodoro",
        learnMore: "Scopri di più sulla tecnica del pomodoro",
    },
};

function t(key, params = {}) {
    const dict = translations[currentLang] || translations[DEFAULT_LANG];
    let value = dict[key] || translations[DEFAULT_LANG][key] || key;
    Object.keys(params).forEach((name) => {
        value = value.replace("{" + name + "}", params[name]);
    });
    return value;
}

function applyLanguage() {
    document.documentElement.lang = currentLang;
    appTitle.textContent = t("appTitle");
    languageBtn.setAttribute("aria-label", t("changeLanguage"));
    langDialogTitle.textContent = t("chooseLanguage");
    langDialogBody.textContent = t("chooseLanguageBody");
    workLabel.textContent = t("work");
    breakLabel.textContent = t("break");
    statusLabel.textContent = t("status");
    startBtn.textContent = t("start");
    stopBtn.textContent = t("stop");
    resetBtn.textContent = t("reset");
    presetVdtBtn1.textContent = t("presetLong");
    presetVdtBtn2.textContent = t("presetShort");
    progressTrack.setAttribute("aria-label", t("progressAria"));
    hint.innerHTML = t("hintHtml");
    notificationPopupOk.textContent = t("popupClose");
    const learnMoreLinkEl = document.getElementById("learnMoreLink");
    if (learnMoreLinkEl) {
        learnMoreLinkEl.textContent = t("learnMore");
        learnMoreLinkEl.href = currentLang === "en"
            ? "https://en.wikipedia.org/wiki/Pomodoro_Technique"
            : "https://it.wikipedia.org/wiki/Tecnica_del_pomodoro";
    }
    setStatusByMode(statusMode);
    render();
}

function openLanguageDialog() {
    languageDialog.classList.add("is-open");
    languageDialog.setAttribute("aria-hidden", "false");
}

function closeLanguageDialog() {
    languageDialog.classList.remove("is-open");
    languageDialog.setAttribute("aria-hidden", "true");
}

function setLanguage(lang) {
    currentLang = (lang === "it" || lang === "en") ? lang : DEFAULT_LANG;
    localStorage.setItem(LANGUAGE_STORAGE_KEY, currentLang);
    applyLanguage();
}

function getWorkSeconds() {
    const n = parseInt(workMinutesInput.value, 10);
    if (Number.isNaN(n) || n < 1) return DEFAULT_WORK_MIN * 60;
    return Math.min(240, n) * 60;
}

function getBreakSeconds() {
    const n = parseFloat(breakMinutesInput.value, 10);
    if (Number.isNaN(n) || n < 0.25) return Math.round(DEFAULT_BREAK_MIN * 60);
    return Math.round(Math.min(60, n) * 60);
}

function setConfigInputsEnabled(enabled) {
    workMinutesInput.disabled = !enabled;
    breakMinutesInput.disabled = !enabled;
    presetVdtBtn1.disabled = !enabled;
    presetVdtBtn2.disabled = !enabled;
}

function formatTime(totalSeconds) {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}

function setStatus(text) {
    elStatus.textContent = text;
}

function setStatusByMode(mode) {
    statusMode = mode;
    if (mode === "runningWork") {
        setStatus(t("statusWork", { minutes: Math.round(getWorkSeconds() / 60) }));
        return;
    }
    if (mode === "runningBreak") {
        setStatus(t("statusBreak", { minutes: Math.round(getBreakSeconds() / 60) }));
        return;
    }
    if (mode === "stopped") {
        setStatus(t("statusStopped"));
        return;
    }
    if (mode === "breakDone") {
        setStatus(t("statusBreakDone"));
        return;
    }
    setStatus(t("statusReady"));
}

function render() {
    elTime.textContent = formatTime(remaining);
    const progress = phaseTotal > 0 ? ((phaseTotal - remaining) / phaseTotal) * 100 : 0;
    const safeProgress = Math.max(0, Math.min(100, progress));
    progressBar.style.width = safeProgress + "%";
    document.title = t("documentTitle", { time: elTime.textContent });
}

function setButtons(running) {
    startBtn.disabled = running;
    stopBtn.disabled = !running;
    setConfigInputsEnabled(!running);
}

function isNotificationSupported() {
    return typeof window !== "undefined" && "Notification" in window;
}

// Richiede i permessi notifiche solo la prima volta (il browser ricorda la scelta)
async function requestNotificationPermission() {
    if (!isNotificationSupported()) return;
    if (Notification.permission === "granted") return;
    if (Notification.permission === "denied") return;
    try {
        await Notification.requestPermission();
    } catch (_) {}
}

// Popup sulla pagina (sempre visibile quando scade il timer)
function showPagePopup(title, body) {
    notificationPopupTitle.textContent = title;
    notificationPopupBody.textContent = body;
    if (window.location.protocol === "file:") {
        notificationPopupHint.textContent = t("fileHint");
        notificationPopupHint.style.display = "block";
    } else {
        notificationPopupHint.textContent = "";
        notificationPopupHint.style.display = "none";
    }
    notificationPopup.setAttribute("aria-hidden", "false");
    notificationPopup.classList.add("is-open");
}

function closePagePopup() {
    notificationPopup.classList.remove("is-open");
    notificationPopup.setAttribute("aria-hidden", "true");
}

function showDesktopNotification(title, body) {
    if (!isNotificationSupported() || Notification.permission !== "granted") return;
    try {
        const n = new Notification(title, {
            body,
            icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🍅</text></svg>",
            tag: "tomato-timer",
            requireInteraction: false,
        });
        n.onclick = () => {
            window.focus();
            n.close();
        };
        setTimeout(() => n.close(), 5000);
    } catch (_) {}
}

function beep() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;

  const ctx = new AudioCtx();

  const masterGain = ctx.createGain();
  masterGain.gain.value = 0.7;
  masterGain.connect(ctx.destination);

  // Delay (eco leggero)
  const delay = ctx.createDelay();
  delay.delayTime.value = 0.25;

  const feedback = ctx.createGain();
  feedback.gain.value = 0.25;

  delay.connect(feedback);
  feedback.connect(delay);
  delay.connect(masterGain);

  function playTone(freq, startTime) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.value = freq;

    osc.connect(gain);
    gain.connect(masterGain);
    gain.connect(delay);

    const now = ctx.currentTime + startTime;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.8, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.5);

    osc.start(now);
    osc.stop(now + 2.6);
  }

  // Due frequenze armoniche (suono più pieno)
  playTone(880, 0);     // La
  playTone(660, 0.05);  // Mi

  setTimeout(() => {
    ctx.close().catch(() => {});
  }, 3000);
}

async function unlockAudioIfNeeded() {
    if (audioUnlocked) return;
    // Sblocca audio con una resume su un contesto (richiede gesto utente)
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) { audioUnlocked = true; return; }
    const ctx = new AudioCtx();
    try {
        if (ctx.state === "suspended") await ctx.resume();
        audioUnlocked = true;
    } catch (_) {
        // se fallisce, riproverà al prossimo click
    } finally {
        ctx.close().catch(() => { });
    }
}

function stopTimer() {
    if (intervalId) clearInterval(intervalId);
    intervalId = null;
    setButtons(false);
}

function startTimer() {
    if (intervalId) return;

    // Applica la configurazione corrente
    if (phase === "work") {
        remaining = getWorkSeconds();
        phaseTotal = remaining;
    } else {
        remaining = getBreakSeconds();
        phaseTotal = remaining;
    }
    render();
    setButtons(true);

    const workMin = Math.round(getWorkSeconds() / 60);
    const breakMin = Math.round(getBreakSeconds() / 60);

    intervalId = setInterval(() => {
        remaining -= 1;
        if (remaining <= 0) {
            remaining = 0;
            render();
            stopTimer();
            beep();

            if (phase === "work") {
                showPagePopup(t("popupTitle"), t("popupBodyWorkDone"));
                showDesktopNotification(t("popupTitle"), t("popupBodyWorkDone"));
                phase = "break";
                remaining = getBreakSeconds();
                phaseTotal = remaining;
                setStatusByMode("runningBreak");
                render();
                startTimer();
            } else {
                showPagePopup(t("popupTitle"), t("popupBodyBreakDone"));
                showDesktopNotification(t("popupTitle"), t("popupBodyBreakDone"));
                phase = "work";
                remaining = getWorkSeconds();
                phaseTotal = remaining;
                setStatusByMode("breakDone");
                render();
            }
            return;
        }

        render();
    }, 1000);
}

function resetAll() {
    stopTimer();
    phase = "work";
    remaining = getWorkSeconds();
    phaseTotal = remaining;
    setStatusByMode("ready");
    render();
}

startBtn.addEventListener("click", async () => {
    await unlockAudioIfNeeded();
    await requestNotificationPermission();
    setStatusByMode(phase === "work" ? "runningWork" : "runningBreak");
    startTimer();
});

stopBtn.addEventListener("click", () => {
    stopTimer();
    setStatusByMode("stopped");
});

resetBtn.addEventListener("click", () => {
    resetAll();
});

presetVdtBtn1.addEventListener("click", () => {
    if (intervalId) return;
    workMinutesInput.value = 120;
    breakMinutesInput.value = 15;
    if (phase === "work") {
        remaining = getWorkSeconds();
        render();
    }
});

presetVdtBtn2.addEventListener("click", () => {
    if (intervalId) return;
    workMinutesInput.value = 30;
    breakMinutesInput.value = 3.75;
    if (phase === "work") {
        remaining = getWorkSeconds();
        render();
    }
});

function syncRemainingFromConfig() {
    if (intervalId) return;
    if (phase === "work") remaining = getWorkSeconds();
    else remaining = getBreakSeconds();
    phaseTotal = remaining;
    render();
}

workMinutesInput.addEventListener("change", syncRemainingFromConfig);
breakMinutesInput.addEventListener("input", syncRemainingFromConfig);
breakMinutesInput.addEventListener("change", syncRemainingFromConfig);
workMinutesInput.addEventListener("input", syncRemainingFromConfig);

notificationPopupOk.addEventListener("click", closePagePopup);
notificationPopup.addEventListener("click", (e) => {
    if (e.target === notificationPopup) closePagePopup();
});

languageBtn.addEventListener("click", openLanguageDialog);
languageDialog.addEventListener("click", (e) => {
    if (e.target === languageDialog) closeLanguageDialog();
});
languageChoices.forEach((btn) => {
    btn.addEventListener("click", () => {
        const selected = btn.getAttribute("data-lang-choice");
        setLanguage(selected);
        closeLanguageDialog();
    });
});

// Init
const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);
currentLang = (savedLanguage === "it" || savedLanguage === "en") ? savedLanguage : DEFAULT_LANG;
const yearEl = document.getElementById("copyrightYear");
if (yearEl) yearEl.textContent = new Date().getFullYear();
setConfigInputsEnabled(true);
applyLanguage();
render();
if (!savedLanguage) openLanguageDialog();