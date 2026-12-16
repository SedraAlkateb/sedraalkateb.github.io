// Theme toggle: switches between light and dark, and remembers the visitor's choice.

const toggle = document.querySelector('#theme-toggle');
const root = document.documentElement;
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

function currentTheme() {
  return root.dataset.theme || (darkQuery.matches ? 'dark' : 'light');
}

function showState() {
  toggle.setAttribute('aria-pressed', String(currentTheme() === 'dark'));
}

toggle.addEventListener('click', () => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;

  try {
    localStorage.setItem('theme', next);
  } catch (error) {
    // Storage can be blocked (private window, strict settings): the toggle still works for this visit.
  }

  showState();
});

darkQuery.addEventListener('change', showState);

showState();


// Mobile drawer: close it after the visitor picks a section, so the section is visible.
// (Opening, Esc and tapping outside are handled by the browser through the popover attribute.)

const menu = document.querySelector('#site-menu');

function closeMenu() {
  if (typeof menu.hidePopover === 'function' && menu.matches(':popover-open')) {
    menu.hidePopover();
  }
}

menu.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

// Keyboard users: if Tab moves focus out of the open drawer, close it,
// so focus never goes to the page hidden behind the dark veil.
menu.addEventListener('focusout', (event) => {
  const next = event.relatedTarget;
  if (next && !menu.contains(next) && !next.matches('.menu-button')) {
    closeMenu();
  }
});
