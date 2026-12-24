import './style.css';

// The picker itself is plain HTML and CSS (see "Picker" in style.css), so it
// works without this file. This adds a screen reader announcement, links to a
// single situation (#leak-server), and keeps the choice when switching language.

const status = document.querySelector<HTMLElement>('[data-leak-status]');
const languageLink = document.querySelector<HTMLAnchorElement>('[data-language-link]');
const radios = [...document.querySelectorAll<HTMLInputElement>('input[name="leak"]')];

function announce(id: string): void {
  const verdict = document.querySelector(`#leak-${id} .verdict`);
  if (status && verdict) status.textContent = verdict.textContent;
}

function linkLanguage(id: string): void {
  if (languageLink) languageLink.hash = `leak-${id}`;
}

function selectFromHash(): void {
  const radio = radios.find((r) => `#leak-${r.value}` === location.hash);
  if (!radio) return;
  radio.checked = true;
  linkLanguage(radio.value);
  document.querySelector('#leaks')?.scrollIntoView();
}

for (const radio of radios) {
  radio.addEventListener('change', () => {
    announce(radio.value);
    linkLanguage(radio.value);
    history.replaceState(null, '', `#leak-${radio.value}`);
  });
}

window.addEventListener('hashchange', selectFromHash);
selectFromHash();
