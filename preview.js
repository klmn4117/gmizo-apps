'use strict';
const dialog = document.querySelector('#image-preview');
const enlarged = dialog.querySelector('img');
let lastTrigger;

document.querySelectorAll('a.preview').forEach((trigger) => {
  trigger.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
        typeof dialog.showModal !== 'function') return;
    event.preventDefault();
    lastTrigger = trigger;
    enlarged.src = trigger.href;
    enlarged.alt = trigger.querySelector('img').alt;
    dialog.showModal();
  });
});

dialog.addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  enlarged.removeAttribute('src');
  lastTrigger?.focus({ preventScroll: true });
});

// The shared HomEcon ZIP already follows GitHub's Latest release.
// Refresh its version label without changing where the button downloads from.
const homeconVersion = document.querySelector('#homecon-version');
if (homeconVersion) {
  fetch('https://api.github.com/repos/klmn4117/HomEcon/releases/latest')
    .then((response) => response.ok ? response.json() : null)
    .then((release) => {
      if (/^v\d+\.\d+\.\d+$/.test(release?.tag_name ?? '')) {
        homeconVersion.textContent = `最新版(${release.tag_name})`;
      }
    })
    .catch(() => { /* Keep the version verified at deployment if GitHub is unavailable. */ });
}
