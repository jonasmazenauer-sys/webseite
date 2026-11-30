/* Reudiger Jonas – gemeinsame Einstellungen
   E-MAIL-ADRESSE HIER ÄNDERN (wird erst im Browser zusammengesetzt, damit Spam-Bots sie schlechter finden) */
window.RJ_MAIL = ['info', 'reudigerjonas.ch'].join('@');

document.querySelectorAll('[data-mail]').forEach(a => {
  a.href = 'mailto:' + window.RJ_MAIL;
  if (!a.hasAttribute('data-keep-text')) a.textContent = 'E-Mail: ' + window.RJ_MAIL;
});
document.querySelectorAll('#year').forEach(y => y.textContent = new Date().getFullYear());
