# Dorcus Damaris — Portfolio

A responsive professional portfolio for **Faithratna Dorcusdamaris Boothapaty**, Digital Operations Manager with a background in project coordination, civil engineering, and engineering management.

**Live website:** [dorcusdamaris-portfolio.netlify.app](https://dorcusdamaris-portfolio.netlify.app/)

![Portfolio home page](docs/portfolio-preview.jpg)

## What's inside

- **Experience:** digital operations, academic operations, industrial projects, and residential construction.
- **Eight projects:** including an award-winning low-cost fluoride filter, a 65-unit high-rise plan, a supply chain proposal, and a corporate valuation.
- **Education:** M.S. in Engineering Management and B.E. in Civil Engineering.
- **Résumé:** PDF and Word downloads.

To view it on your own computer, download the project and open `index.html` in a browser.

## Technology

- HTML for content and page structure.
- CSS for the responsive layout, dark theme, and visual effects.
- JavaScript for navigation, scroll effects, menus, motion controls, and contact actions.
- Netlify for the current website hosting.

The website has no framework, package installation, compilation step, database, or server-side application. All required website assets are included locally. Typography uses a system-font fallback stack, so there is no font service to configure.

## Included files

| File or folder | Purpose |
| --- | --- |
| `index.html` | All portfolio sections, text, navigation, hyperlinks, and form markup |
| `styles.css` | Styling, responsive breakpoints, and CSS animations |
| `app.js` | Menus, scroll-linked headlines, parallax, contact actions, and motion settings |
| `assets/faithratna-hero.webp` | Home-page portrait |
| `assets/faithratna-about.webp` | About-section portrait |
| `assets/favicon.svg` | Browser-tab icon |
| `assets/Faithratna_Boothapaty_Resume.pdf` | Downloadable PDF résumé |
| `assets/Faithratna_Boothapaty_Resume.docx` | Downloadable Word résumé |
| `netlify.toml` | Static-site publish-directory configuration |
| `.gitignore` | Excludes local credentials, deployment state, and temporary files from future Git commits |
| `docs/MAINTENANCE.md` | Feature inventory, link destinations, and editing guidance |
| `docs/portfolio-preview.jpg` | Screenshot of the published home page |

## Features

- Desktop navigation and a mobile menu.
- Intro animation, three scroll-linked hero headlines, portrait parallax, and scroll reveals.
- Hover effects and a motion toggle that remembers the visitor's preference.
- Reduced-motion support.
- A résumé dropdown with PDF and Word downloads.
- Eight expandable project cards.
- Expandable graduate coursework and professional-development sections.
- Email, phone, and LinkedIn links, plus a copy-email action.
- A contact form that prepares a message in the visitor's email app.

The contact form opens an email draft for the visitor to review and send. It does not submit messages to a server or store form submissions. Direct local-file previews may use the built-in copy-email fallback if clipboard access is unavailable.

## Run with a local server (optional)

Opening `index.html` is enough to view the site. If Python is already installed and you prefer a local web address, open a terminal inside this folder and run:

```sh
python -m http.server 8000
```

On Windows, `py -m http.server 8000` is an alternative when the Python launcher is installed. Open [localhost:8000](http://localhost:8000). Press `Ctrl+C` in the terminal to stop the server.

## Netlify settings

| Setting | Value |
| --- | --- |
| Base directory | Repository root |
| Build command | Leave empty |
| Publish directory | `.` |

The included `netlify.toml` specifies the publish directory. Uploading this project to GitHub stores the source code; connecting that repository to the existing Netlify project is a separate step for future automatic deployments.

## Editing

See [MAINTENANCE.md](docs/MAINTENANCE.md) for where to change content, photos, links, résumé files, and animations.
