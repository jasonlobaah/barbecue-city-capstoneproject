/* ==========================================================
   script.js - shared by all three pages.
   Each feature first checks that its HTML exists on the current
   page, so one file can safely run everywhere without errors.
   ========================================================== */

/* ---------- FEATURE 1: Mobile navigation toggle ---------- */
// getElementById finds the hamburger button and the nav by their id attributes
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', function () {
    // classList.toggle adds "open" if missing, removes it if present.
    // The CSS rule .main-nav.open { display: flex } does the actual showing.
    const isOpen = mainNav.classList.toggle('open');
    // Keep screen readers informed: true = menu expanded, false = collapsed
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

/* FEATURE 2 (menu filter) will be added in Step 3. */
/* FEATURE 3 (form validation + order summary) will be added in Step 4. */