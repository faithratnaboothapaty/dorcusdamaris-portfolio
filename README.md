# Dorcus Damaris — Portfolio

A responsive professional portfolio for **Faithratna Dorcusdamaris Boothapaty**, focused on project coordination and engineering management.

**Live website:** [faithratnaboothapaty.github.io/dorcusdamaris-portfolio](https://faithratnaboothapaty.github.io/dorcusdamaris-portfolio/)

![Portfolio home page](docs/portfolio-preview.jpg)

## Start here

1. Extract the downloaded ZIP on your computer.
2. Open the `dorcusdamaris-portfolio` folder.
3. Double-click `index.html` to open the portfolio in your browser.
4. To upload the project to your new GitHub account, follow [the GitHub upload guide](docs/GITHUB_UPLOAD_GUIDE.md).

## Technology

- HTML for content and page structure.
- CSS for the responsive layout, dark theme, and visual effects.
- JavaScript for navigation, scroll effects, menus, motion controls, and contact actions.
- GitHub Pages for hosting: files on the `main` branch are the live website.

The website has no framework, package installation, compilation step, database, or server-side application. All required website assets are included locally. Typography uses a system-font fallback stack, so there is no font service to configure.

## Included files

| File or folder | Purpose |
| --- | --- |
| `index.html` | All portfolio sections, text, navigation, hyperlinks, and form markup |
| `styles.css` | Styling, responsive breakpoints, and CSS animations |
| `app.js` | Menus, scroll-linked headlines, parallax, contact actions, and motion settings |
| `extras.css` | Large name, project pictures, filters, project viewer, schedule simulation, and degree panel styling |
| `extras.js` | Project filters and project viewer |
| `sim.js` | Interactive sample project schedule (example numbers) |
| `assets/projects/` | Project pictures: lab photos for the fluoride project, illustrations for the others |
| `assets/faithratna-hero.webp` | Home-page portrait |
| `assets/faithratna-about.webp` | About-section portrait |
| `assets/favicon.svg` | Browser-tab icon |
| `assets/Faithratna_Boothapaty_Resume.pdf` | Downloadable PDF résumé |
| `assets/Faithratna_Boothapaty_Resume.docx` | Downloadable Word résumé |
| `netlify.toml` | Static-site publish-directory configuration |
| `.gitignore` | Excludes local credentials, deployment state, and temporary files from future Git commits |
| `docs/GITHUB_UPLOAD_GUIDE.md` | First-time GitHub upload instructions |
| `docs/MAINTENANCE.md` | Feature inventory, link destinations, and editing guidance |
| `docs/portfolio-preview.jpg` | Screenshot of the published home page |

## Features

- Desktop navigation and a mobile menu.
- Intro animation, a large name followed by three scroll-linked headlines, portrait parallax, and scroll reveals.
- Hover effects and a motion toggle that remembers the visitor's preference.
- Reduced-motion support.
- A résumé dropdown with PDF and Word downloads.
- Eight project cards with pictures, filters, and a larger project view with next and previous buttons.
- An interactive sample schedule that shows how one delay moves the finish date.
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

## Publishing

GitHub Pages publishes the root of the `main` branch. Uploading changed files there updates the live site within a few minutes. No build step is needed.

## Editing

See [MAINTENANCE.md](docs/MAINTENANCE.md) for where to change content, photos, links, résumé files, and animations.
