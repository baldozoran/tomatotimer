// Clic sull'icona dell'estensione → apre il timer in una nuova scheda
chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({ url: chrome.runtime.getURL("tomato_timer.html") });
});
