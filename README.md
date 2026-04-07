# 📅 Wall Calendar — Interactive React Component

A polished, interactive wall calendar component inspired by a physical wall calendar aesthetic. Built with React and CSS Modules.

## ✨ Features

### Core
- **Wall Calendar Aesthetic** — Spiral rings, hero photo per month, chevron cut shape between image and grid
- **Day Range Selector** — Click to set start, click again for end. Visual states for start, end, and in-between days
- **Notes System** — Three-tab notes panel: Month notes, Range/selection notes, and a per-month entries list. Notes persist via `localStorage`
- **Responsive Design** — Clean single-column layout on mobile, constrained card on desktop

### Extras
- **Theme Switcher** — 5 color themes (Blue, Forest, Rose, Amber, Violet) applied via CSS custom properties
- **Holiday Markers** — Key holidays shown with emoji on calendar cells
- **Month Hero Images** — Unique Unsplash photo per month with loading skeleton
- **Today Indicator** — Dot under current date
- **Weekend Highlighting** — Saturday/Sunday styled in accent color
- **Note Indicators** — Orange dot on dates with saved notes
- **Hover Range Preview** — Range highlight follows cursor before confirming end date
- **Animated Rings** — Decorative spiral rings animate on hover

## 🚀 Running Locally

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## 🛠 Tech Stack

- React 18 (hooks-based, no class components)
- CSS Modules (scoped styles, no CSS-in-JS)
- `lucide-react` for icons
- `localStorage` for note persistence
- Unsplash for month hero images (no API key needed)
- Google Fonts: Playfair Display + DM Sans + DM Mono

## 📁 Architecture

```
src/
├── hooks/
│   └── useCalendar.js       # All calendar logic, state, selection
├── components/
│   ├── CalendarHeader.jsx   # Hero image + month nav + theme picker
│   ├── CalendarHeader.module.css
│   ├── CalendarGrid.jsx     # 7×6 day grid with selection rendering
│   ├── CalendarGrid.module.css
│   ├── NotesPanel.jsx       # Tabbed notes UI
│   └── NotesPanel.module.css
├── App.jsx                  # Root: theme vars + layout
├── App.module.css
└── index.css               # Global vars, reset, animations
```

## 🎨 Design Decisions

- **Single-column card layout** — Mirrors a physical calendar hanging on a wall
- **Chevron cutout** — The accent-colored polygon shape connecting image to grid is a direct reference to the inspiration image
- **DM Mono for numbers** — Tabular mono font ensures date grid stays perfectly aligned
- **Playfair Display for month name** — Serif display font gives the month a strong typographic anchor
- **CSS custom properties for theming** — Swapping theme requires only 5 variable changes; no JS re-rendering of styled components
