import {initCharacterSelect} from './character-select.js';

// Secondary controls stay behind one optional settings sheet.
const sheet = document.getElementById('settingsDialog');
const openButton = document.getElementById('settingsBtn');
const closeButton = document.getElementById('settingsClose');
let returnFocus = openButton;
function openSettings(event) {
  event.stopPropagation();
  returnFocus = event.currentTarget;
  if (window.__game?.state().mode === 'playing') window.__game.pause();
  if (!sheet.open) sheet.showModal();
}
openButton.addEventListener('click', openSettings);
document.getElementById('pauseSettingsBtn').addEventListener('click', openSettings);
closeButton.addEventListener('click', () => sheet.close());
sheet.addEventListener('click', event => {
  if (event.target !== sheet) return;
  const r = sheet.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) sheet.close();
});
sheet.addEventListener('close', () => {
  if (returnFocus && !returnFocus.closest('.hidden')) returnFocus.focus({preventScroll:true});
});
// Prevent Escape from resuming the paused game underneath an open sheet.
addEventListener('keydown', event => {
  if (!sheet.open || event.code !== 'Escape') return;
  event.preventDefault(); event.stopImmediatePropagation(); sheet.close();
}, true);
document.getElementById('dailyBtn').addEventListener('click', () => sheet.close(), true);

initCharacterSelect();
