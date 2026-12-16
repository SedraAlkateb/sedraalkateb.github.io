# Sedra Alkhateeb · Portfolio

Personal portfolio of Sedra Alkhateeb, Flutter developer. One page, in English and Arabic.

**Live site:** https://sedraalkateb.github.io/

## Built with

- HTML, CSS and JavaScript only: no frameworks, no build step
- Font: [Readex Pro](https://fonts.google.com/specimen/Readex+Pro), self-hosted (SIL Open Font License)

## Structure

```
index.html              English page
ar/index.html           Arabic page (right to left)
css/style.css           one stylesheet for both languages
js/main.js              theme toggle + mobile menu
assets/                 CV (PDF), photo, fonts, icon
```

## Key decisions

- **Mobile first.** The base CSS is written for phones; `@media` rules at 720px and 1024px add the layout for larger screens.
- **Two language pages instead of a JavaScript language switch.** Each page has one language and one direction, and works without JavaScript. The CSS uses logical properties (`padding-inline-start`, `inset-inline-end`…), so one stylesheet serves both left-to-right and right-to-left.
- **Colors in CSS variables**, following a 60-30-10 split: background, card surfaces, one red accent for interaction.
- **Light and dark themes.** The theme follows the device by default. A visitor's choice is saved in `localStorage` and applied in `<head>` before the page is drawn, so it never flashes in the wrong theme.
- **Project visuals are drawn SVG phones** (illustrations, not app screenshots), styled from CSS so they work in both themes.
- **Mobile menu uses the HTML `popover` attribute**: it opens and closes without JavaScript, and closes with Esc or a tap outside.
- **Accessibility:** semantic HTML, a skip link, visible keyboard focus, `aria-pressed` on the theme toggle, touch targets of at least 24px, reduced motion respected.
- **Performance:** no third-party requests; the photo is served as WebP (about 21 KB) with a JPEG fallback.

## Run locally

Open `index.html` in a browser, or use the "Live Server" extension in VS Code.

## Contact

- Email: sssedraalllkateb@gmail.com
- LinkedIn: https://www.linkedin.com/in/sedra-alkhateeb-76795722a
