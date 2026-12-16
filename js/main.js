// Theme toggle: switches between light and dark, and remembers the visitor's choice.

const toggle = document.querySelector('#theme-toggle');
const root = document.documentElement;
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function currentTheme() {
  return root.dataset.theme || (darkQuery.matches ? 'dark' : 'light');
}

function showState() {
  toggle.setAttribute('aria-pressed', String(currentTheme() === 'dark'));
}

function applyTheme(next) {
  root.dataset.theme = next;

  try {
    localStorage.setItem('theme', next);
  } catch (error) {
    // Storage can be blocked (private window, strict settings): the toggle still works for this visit.
  }

  showState();
}

toggle.addEventListener('click', () => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';

  // Cross-fade between the two themes (View Transitions API).
  // Older browsers, or visitors who asked for less motion, get the instant switch.
  if (document.startViewTransition && !reduceMotion.matches) {
    document.startViewTransition(() => applyTheme(next));
  } else {
    applyTheme(next);
  }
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


// Phones rise onto their stage the first time each project scrolls into view.
// The class "can-reveal" is added only here, so without JavaScript the phones simply stay visible.

if ('IntersectionObserver' in window && !reduceMotion.matches) {
  root.classList.add('can-reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);   // once is enough
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.project').forEach((project) => observer.observe(project));
}
