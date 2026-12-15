# Editing and maintaining the portfolio

## Where to make changes

| Change | Edit |
| --- | --- |
| Name, introduction, experience, skills, education, coursework | `index.html` |
| Colors, sizes, spacing, mobile layout | `styles.css` |
| Headline transitions, portrait parallax, navigation, intro timing | `app.js` |
| Home and About photos | Replace the corresponding `.webp` files in `assets` |
| Résumé documents | Replace the `.pdf` and `.docx` files in `assets` using the existing filenames |
| Email address | Update the email links and form action in `index.html`, and the `email` constant in `app.js` |
| Phone number or LinkedIn profile | Update the corresponding links in `index.html` |
| Browser-tab title, description, social metadata | The `<head>` section of `index.html` |
| Browser-tab icon | `assets/favicon.svg` |

The résumé filenames preserve the original uploaded documents. The links use those filenames, while the download attributes offer visitors `Dorcus_Damaris_Resume.pdf` and `Dorcus_Damaris_Resume.docx`. If you rename the actual files, update every matching link in `index.html`.

## Navigation destinations

| Visible destination | Anchor |
| --- | --- |
| Home / wordmark / Back to top | `#home` |
| About / Scroll to explore | `#about` |
| Expertise | `#expertise` |
| Projects / View my work | `#projects` |
| Experience | `#experience` |
| Education | `#education` |
| Contact / Let's talk | `#contact` |
| Skip to content | `#main` |

## Contact and download destinations

| Action | Destination |
| --- | --- |
| Email and contact draft | `deedeefaith777@gmail.com` |
| Phone | `tel:+13142554755` |
| LinkedIn | `https://www.linkedin.com/in/dorcusdamaris/` |
| PDF résumé | `assets/Faithratna_Boothapaty_Resume.pdf` |
| Word résumé | `assets/Faithratna_Boothapaty_Resume.docx` |

## Menus, dropdowns, and motion

| Feature | Behavior |
| --- | --- |
| Header résumé dropdown | Opens PDF and Word download choices; Escape and outside clicks close it |
| Mobile navigation | Opens from the menu button; closes on navigation, Escape, or a return to desktop width |
| Two work panels | Native expandable panels describing construction and academic-operations experience |
| Graduate coursework | Expands the ten-course table |
| Professional development | Expands the three training entries |
| Intro | Runs once per browser session when opening Home, unless reduced motion is active |
| Hero headlines | Change with scroll progress through three stages |
| Hero photo | Responds subtly to scroll and mouse movement |
| Section reveals | Fade and slide into view |
| Hover states | Apply to links, skill chips, cards, and the portrait |
| Pause motion | Disables motion and saves the choice in local storage |

The work panels summarize responsibilities documented in the original résumé and portfolio. They do not claim separately measured project outcomes.

## After editing

Open the page on desktop and a narrow screen. Check navigation, the five expandable controls, all download links, and the contact actions. Scroll through the hero and lower sections. Try the motion toggle and keyboard navigation.

Editing GitHub updates the repository. The live Netlify site updates only after a deployment or after you explicitly connect the repository to that Netlify project for automatic deployment.

## Dependencies and assets

Everything needed to render the website is in this repository. It uses browser APIs and a system-font stack, with no external JavaScript or CSS packages. The SVG icons are part of `index.html`; the separate SVG asset is the favicon. Netlify may add its own hosting badge to the published page; that badge is not part of the authored website source.
