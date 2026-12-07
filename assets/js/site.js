// Loaded without defer in <head> so the theme is set before first paint (no light flash in dark mode).
(() => {
  const stored = localStorage.getItem("theme");
  const dark = stored ? stored === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = dark ? "dark" : "light";
})();

const ANDROID_APPS_URL = "https://pamartinez.github.io/solo-gallery/";
const GITHUB_URL = "https://github.com/Pamartinez";

const NAV = [
  { key: "home", label: "Home", href: "index.html" },
  { key: "projects", label: "Projects", href: "index.html#projects" },
  { key: "about", label: "About", href: "about.html" },
  { key: "contact", label: "Contact", href: "contact.html" },
];

const ICONS = {
  moon: '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  sun: '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
};

const navLink = (item, root, current) =>
  `<a href="${root}${item.href}"${item.key === current ? ' aria-current="page"' : ""}>${item.label}</a>`;

// <site-header current="about" root="../"> : root is the path back to the site root from the page.
class SiteHeader extends HTMLElement {
  connectedCallback() {
    const root = this.getAttribute("root") ?? "";
    const current = this.getAttribute("current");
    this.innerHTML = `
      <a class="skip-link" href="#main">Skip to content</a>
      <header class="site-header">
        <div class="container">
          <a class="brand" href="${root}index.html"><span class="brand-mark">PM</span>Pablo Martinez</a>
          <button class="icon-button menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="site-nav">${ICONS.menu}</button>
          <nav class="nav" id="site-nav" aria-label="Main">
            ${NAV.map((item) => navLink(item, root, current)).join("")}
            <a class="external" href="${ANDROID_APPS_URL}" target="_blank" rel="noopener">Android Apps</a>
            <button class="icon-button theme-toggle" type="button" aria-label="Toggle dark mode">${ICONS.moon}${ICONS.sun}</button>
          </nav>
        </div>
      </header>`;

    const nav = this.querySelector(".nav");
    const menu = this.querySelector(".menu-toggle");
    menu.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menu.setAttribute("aria-expanded", String(open));
    });

    this.querySelector(".theme-toggle").addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      localStorage.setItem("theme", next);
    });
  }
}

class SiteFooter extends HTMLElement {
  connectedCallback() {
    const root = this.getAttribute("root") ?? "";
    this.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <span>&copy; ${new Date().getFullYear()} Pablo Martinez</span>
          <nav aria-label="Footer">
            ${NAV.map((item) => navLink(item, root)).join("")}
            <a href="${ANDROID_APPS_URL}" target="_blank" rel="noopener">Android Apps</a>
            <a href="${GITHUB_URL}" target="_blank" rel="noopener">GitHub</a>
          </nav>
        </div>
      </footer>`;
  }
}

customElements.define("site-header", SiteHeader);
customElements.define("site-footer", SiteFooter);

document.addEventListener("click", async (event) => {
  const button = event.target.closest(".copy");
  if (!button) return;
  const code = button.closest(".code-block").querySelector("pre").innerText;
  try {
    await navigator.clipboard.writeText(code);
    button.textContent = "Copied";
  } catch {
    button.textContent = "Press Ctrl+C";
  }
  setTimeout(() => (button.textContent = "Copy"), 1600);
});
