# SURAASS — Official Gaming Website

A responsive, dark-themed gaming portal mainpage for **SURAASS**, featuring a Gameloft-inspired layout, a dedicated **Games** tab, interactive game detail modals, and responsive support for laptop, tablet, and mobile browsers.

---

## Featured Games

### 1. Flood Escape — Jet Ski River Rush (`v1.0.3`)
- **Genre:** Turbo Jet Ski Arcade / Endless Runner
- **Platform:** Android
- **Description:** High-octane endless river rush built with Flutter & HTML5 Canvas where you pilot your Neon Pulse jet ski through stormy canyon rapids and outrun a massive surging flood wave.
- **Google Play Store:** [Flood Escape on Google Play](https://play.google.com/store/apps/details?id=com.suraass.floodescape&pcampaignid=web_share)

### 2. Ludo Empire (`v1.0.0`)
- **Genre:** 3D Board & Strategy
- **Platform:** Android
- **Players:** 2 – 4 Players (AI & Pass & Play)
- **Description:** Unity-style Three.js 3D WebGL Ludo engine featuring a procedural 15×15 board, tumbling 3D physics dice, 4 custom token skins (`Royal Crown`, `Cyber Gem`, `Armored Knight`, `Neon Pulse`), tactical AI bots (`Casual`, `Smart`, `Master`), 3D Isometric & 2D Top-Down camera modes, and 100% offline Web Audio SFX.

---

## Project Structure

```text
SURAASS WEBSITE/
├── index.html                  # Main HTML structure (Home, Games, News, Studio tabs & modal)
├── styles.css                  # Dark gaming theme & responsive layout (Laptop, Tablet, Mobile)
├── script.js                   # Tab switching, hero carousel, catalog filters & game modal logic
├── README.md                   # Project documentation
└── assets/
    ├── suraass-logo.png        # Transparent SURAASS winged-gamepad emblem & wordmark
    ├── flood-escape-icon.png   # Flood Escape game icon reference
    ├── flood-escape-banner.jpg # Hero & modal banner for Flood Escape
    ├── flood-escape-poster.jpg # Card poster for Flood Escape
    └── ludo-empire.jpg         # Hero, card & modal key art for Ludo Empire
```

---

## Key Features

- **Hero Carousel:** Full-bleed showcase rotating between **Flood Escape** and **Ludo Empire** with direct **Game Details** and **Download** actions.
- **Games Tab (`Games`):** Filterable catalog (`All Games`, `Action & Survival`, `Board & Strategy`) with live search.
- **Game Details Modal:** Displays banner art, version, player count, platform, full description, key features, and download button.
- **Responsive Design:** Tuned for desktop/laptop (`1366px+`), tablet (`768px–1024px`), and mobile (`320px–720px`) with a collapsible mobile navigation drawer.

---

## Running Locally

Start a local static web server in the project root:

```bash
python -m http.server 8080
```

Then open [http://localhost:8080/](http://localhost:8080/) in your browser.
