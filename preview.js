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
