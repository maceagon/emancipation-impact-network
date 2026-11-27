/* ============================================================
   SHARED NAV + FOOTER
   Edit the markup here once and every page updates.
   Each page just needs:
     <div data-nav></div>  ... <div data-footer></div>
   and <script src="js/components.js"></script> before </body>.
   ============================================================ */

const NAV_LINKS = [
  { label: "About", href: "about.html" },
  { label: "Manifesto", href: "manifesto.html" },
  { label: "Peer Pal", href: "peer-pal.html" },
  { label: "Resources", href: "resources.html" },
  { label: "Contact", href: "contact.html" },
];

const DONATE_URL = "https://www.paypal.com/ncp/payment/DLYR27PXRB9E6";

function navHTML() {
  const links = NAV_LINKS.map(
    (l) => `<a class="nav__link" href="${l.href}">${l.label}</a>`
  ).join("");

  return `
    <header class="nav">
      <a class="nav__brand" href="index.html" aria-label="Emancipation Impact Network — home">
        <img
          class="nav__brand-img"
          src="img/web-banner.png"
          alt="Emancipation Impact Network"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='inline';"
        />
        <span class="nav__brand-fallback" style="display:none;">EMANCIPATION IMPACT NETWORK</span>
      </a>
      <button
        class="nav__toggle"
        type="button"
        aria-expanded="false"
        aria-controls="primary-nav"
        aria-label="Open menu"
      >
        <span class="nav__toggle-bar"></span>
        <span class="nav__toggle-bar"></span>
        <span class="nav__toggle-bar"></span>
      </button>
      <nav class="nav__links" id="primary-nav" aria-label="Primary">
        ${links}
        <a class="nav__support" href="support.html">Support</a>
      </nav>
    </header>
  `;
}

function footerHTML() {
  const allLinks = [...NAV_LINKS, { label: "Support", href: "support.html" }];
  const links = allLinks
    .map((l) => `<a class="footer__link" href="${l.href}">${l.label}</a>`)
    .join("");

  return `
    <footer class="footer">
      <div class="footer__inner">
        <div class="footer__top-row">
          <p class="footer__tagline">Decentralizing power. Centering people.</p>
          <div class="footer__socials">
            <a class="footer__social" href="https://www.instagram.com/theeinetwork" target="_blank" rel="noopener noreferrer" aria-label="EIN on Instagram">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
                <path d="M12 2.2c3.2 0 3.6 0 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s0 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58 0-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.21 15.58 2.2 15.2 2.2 12s0-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.21 8.8 2.2 12 2.2Zm0 1.8c-3.15 0-3.5 0-4.74.07-.9.04-1.38.19-1.7.32-.43.16-.73.36-1.05.68-.32.32-.52.62-.68 1.05-.13.32-.28.8-.32 1.7C3.44 9.06 3.43 9.41 3.43 12s0 2.94.07 4.18c.04.9.19 1.38.32 1.7.16.43.36.73.68 1.05.32.32.62.52 1.05.68.32.13.8.28 1.7.32 1.24.07 1.59.07 4.74.07s3.5 0 4.74-.07c.9-.04 1.38-.19 1.7-.32.43-.16.73-.36 1.05-.68.32-.32.52-.62.68-1.05.13-.32.28-.8.32-1.7.07-1.24.07-1.59.07-4.18s0-2.94-.07-4.18c-.04-.9-.19-1.38-.32-1.7a2.83 2.83 0 0 0-.68-1.05 2.83 2.83 0 0 0-1.05-.68c-.32-.13-.8-.28-1.7-.32C15.5 4 15.15 4 12 4Zm0 3.06A4.94 4.94 0 1 1 12 16.94 4.94 4.94 0 0 1 12 7.06Zm0 1.8A3.14 3.14 0 1 0 12 15.14 3.14 3.14 0 0 0 12 8.86Zm5.14-.96a1.15 1.15 0 1 1 0-2.3 1.15 1.15 0 0 1 0 2.3Z"/>
              </svg>
            </a>
            <a class="footer__social" href="https://www.facebook.com/profile.php?id=61582453439236" target="_blank" rel="noopener noreferrer" aria-label="EIN on Facebook">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
                <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.02 4.39 11.01 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8v8.44C19.61 23.08 24 18.09 24 12.07Z"/>
              </svg>
            </a>
            <a class="footer__social" href="https://x.com/theEINetwork" target="_blank" rel="noopener noreferrer" aria-label="EIN on Twitter">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
                <path d="M22.46 5.92c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.37 8.6 8.6 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.3 3.9A12.15 12.15 0 0 1 3.11 4.7a4.28 4.28 0 0 0 1.33 5.71c-.7-.02-1.36-.21-1.94-.53v.05a4.28 4.28 0 0 0 3.43 4.2c-.33.09-.68.14-1.04.14-.25 0-.5-.02-.74-.07a4.29 4.29 0 0 0 4 2.97 8.59 8.59 0 0 1-5.32 1.84c-.35 0-.69-.02-1.03-.06a12.12 12.12 0 0 0 6.56 1.92c7.88 0 12.19-6.53 12.19-12.19 0-.19 0-.37-.01-.56a8.7 8.7 0 0 0 2.14-2.22c-.78.35-1.63.58-2.51.69Z"/>
              </svg>
            </a>
          </div>
        </div>
        <div class="footer__bottom">
          <p class="footer__legal">
            &copy; Emancipation Impact Network, Inc. &mdash; a Maryland 501(c)(3) nonprofit.
          </p>
          <nav class="footer__links" aria-label="Footer">${links}</nav>
        </div>
      </div>
    </footer>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  const navSlot = document.querySelector("[data-nav]");
  if (navSlot) navSlot.outerHTML = navHTML();

  const footerSlot = document.querySelector("[data-footer]");
  if (footerSlot) footerSlot.outerHTML = footerHTML();

  setUpMobileMenu();

  const learnBtn = document.querySelector("[data-scroll-to]");
  if (learnBtn) {
    learnBtn.addEventListener("click", () => {
      const target = document.getElementById(learnBtn.dataset.scrollTo);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
});

/* Mobile menu: below the CSS breakpoint the links collapse behind a button.
   It closes on a link tap, Escape, a tap outside, or widening the window. */
function setUpMobileMenu() {
  const nav = document.querySelector(".nav");
  const toggle = document.querySelector(".nav__toggle");
  const links = document.getElementById("primary-nav");
  if (!nav || !toggle || !links) return;

  const setOpen = (open) => {
    nav.classList.toggle("nav--open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };

  toggle.addEventListener("click", () => {
    setOpen(!nav.classList.contains("nav--open"));
  });

  links.addEventListener("click", (e) => {
    if (e.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("nav--open")) {
      setOpen(false);
      toggle.focus();
    }
  });

  document.addEventListener("click", (e) => {
    if (nav.classList.contains("nav--open") && !nav.contains(e.target)) setOpen(false);
  });

  window.matchMedia("(min-width: 961px)").addEventListener("change", (e) => {
    if (e.matches) setOpen(false);
  });
}
