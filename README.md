# portafolio

Personal site of Pablo Martinez, a senior .NET developer and technical lead.

Live site: https://pamartinez.github.io/portafolio/

## What is on it

- **Home:** a short introduction and cards for my personal projects.
- **Projects:** a page for each of Solo Gallery (my Android apps), TimepickerUI.Blazor, Freehand Search and the Loan Calculator, each linking to its repo or live demo.
- **About and Contact.**

## How it is built

Plain HTML, CSS and JavaScript with no build step, served by GitHub Pages from `main`.

| Path | What it is |
|---|---|
| `index.html`, `about.html`, `contact.html` | The pages |
| `projects/` | One page per project |
| `assets/css/site.css` | All styles |
| `assets/js/site.js` | The `<site-header>` and `<site-footer>` elements, so the menu is edited in one place |
| `404.html` | The not-found page |

## Run it locally

Serve the folder with any static server, for example:

```powershell
python -m http.server 8000
```

Then open http://localhost:8000.

## Notes

`404.html` sets `<base href="/portafolio/">` so its styles and links work from any URL on GitHub Pages. If the repo is ever renamed, change that value to match the new repo name.
