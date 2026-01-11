# The Jazz Groove PWA - Implementation Plan

> **Purpose**: This document provides a complete implementation guide for building a Progressive Web App for The Jazz Groove. Written by Claude Opus for implementation by Claude Sonnet.

---

## Table of Contents
1. [Project Overview](#project-overview)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Stream URLs](#stream-urls)
5. [Implementation Steps](#implementation-steps)
6. [File Specifications](#file-specifications)
7. [Design Specifications](#design-specifications)
8. [PWA Requirements](#pwa-requirements)
9. [Testing Checklist](#testing-checklist)

---

## Project Overview

### What We're Building
A modern Progressive Web App for The Jazz Groove that:
- Streams 5 jazz radio channels
- Works offline (cached UI, graceful degradation)
- Installable on iOS and Android home screens
- Dark theme matching current brand
- Enhanced UX over existing apps

### Channels
| ID | Name | Description |
|----|------|-------------|
| `mix1` | Mix 1 | Laid-back instrumental jazz |
| `mix2` | Mix 2 | Alternate instrumental jazz mix |
| `dreams` | Dreams | Soft jazz for sleep |
| `gems` | Gems | Vocal standards |
| `smooth` | Smooth Jazz | Singers + instrumentalists |

### Features (MVP + Enhancements)
- [x] Channel selection (5 channels)
- [x] Play/Pause/Stop controls
- [x] Volume control with mute
- [x] Now playing info (song, artist)
- [x] Sleep timer (15, 30, 45, 60, 90 min)
- [x] Background playback (Media Session API)
- [x] Lock screen controls (iOS/Android)
- [x] Keyboard shortcuts
- [x] Responsive design (mobile-first)
- [x] PWA installable
- [x] Offline UI caching
- [x] Audio visualizer (enhancement)
- [x] Favorites/recently played (localStorage)
- [x] Share current channel

---

## Tech Stack

### Core (No Framework - Vanilla JS)
Reasoning: Maximum performance, no build step required, easy to maintain, smallest bundle size.

| Layer | Technology |
|-------|------------|
| **HTML** | Semantic HTML5 |
| **CSS** | CSS3 with Custom Properties (variables) |
| **JavaScript** | Vanilla ES6+ modules |
| **Icons** | SVG inline |
| **Audio** | HTML5 Audio API + Media Session API |
| **Storage** | localStorage |
| **PWA** | Service Worker + Web App Manifest |

### No Build Tools Required
- No webpack, Vite, or bundlers
- No npm packages
- Can be deployed as static files
- Works with any static hosting (Netlify, Vercel, Cloudflare Pages, GitHub Pages)

---

## Project Structure

```
jazz-groove-pwa/
├── index.html              # Main HTML file
├── manifest.json           # PWA manifest
├── sw.js                   # Service Worker
├── css/
│   └── styles.css          # All styles
├── js/
│   ├── app.js              # Main application entry
│   ├── player.js           # Audio player logic
│   ├── channels.js         # Channel data and switching
│   ├── ui.js               # UI updates and interactions
│   ├── sleepTimer.js       # Sleep timer functionality
│   ├── visualizer.js       # Audio visualizer
│   ├── mediaSession.js     # Media Session API integration
│   └── storage.js          # localStorage helpers
├── icons/
│   ├── icon-192.png        # PWA icon
│   ├── icon-512.png        # PWA icon large
│   └── favicon.ico         # Favicon
└── assets/
    └── channels/           # Channel artwork (optional)
        ├── mix1.jpg
        ├── mix2.jpg
        ├── dreams.jpg
        ├── gems.jpg
        └── smooth.jpg
```

---

## Stream URLs

### Free Public Streams (MP3 128kbps)
These are the known public stream endpoints. The owner should verify/update these:

```javascript
const STREAMS = {
  mix1: {
    name: "Mix 1",
    description: "Laid-back instrumental jazz",
    stream: "https://west-mp3-128.streamthejazzgroove.com/stream",
    color: "#1E40AF" // Deep blue
  },
  mix2: {
    name: "Mix 2",
    description: "Alternate instrumental jazz",
    stream: "https://east-mp3-128.streamthejazzgroove.com/stream",
    color: "#7C3AED" // Purple
  },
  dreams: {
    name: "Dreams",
    description: "Soft jazz for sleep",
    stream: "https://dreams-mp3-128.streamthejazzgroove.com/stream",
    color: "#0F766E" // Teal
  },
  gems: {
    name: "Gems",
    description: "Vocal standards",
    stream: "https://gems-mp3-128.streamthejazzgroove.com/stream",
    color: "#B45309" // Amber
  },
  smooth: {
    name: "Smooth Jazz",
    description: "Singers & instrumentalists",
    stream: "https://smooth-mp3-128.streamthejazzgroove.com/stream",
    color: "#BE185D" // Pink
  }
};
```

> **IMPORTANT**: The owner must provide the correct stream URLs. The URLs above are placeholders based on common patterns. Check https://jazzgroove.org/listen for actual endpoints.

---

## Implementation Steps

Follow these steps IN ORDER:

### Phase 1: Project Setup
1. Create directory structure as shown above
2. Create `index.html` with semantic structure
3. Create `manifest.json` for PWA
4. Create placeholder icons (can use solid color squares initially)

### Phase 2: Core Styling
1. Create `css/styles.css` with CSS custom properties
2. Implement dark theme (background: #0a0a0f, accents: gold/amber)
3. Mobile-first responsive layout
4. Channel card styling
5. Player controls styling

### Phase 3: Audio Player
1. Create `js/channels.js` with stream data
2. Create `js/player.js` with:
   - HTML5 Audio element management
   - Play/pause/stop functions
   - Volume control
   - Stream switching
   - Error handling with retry logic
3. Create `js/storage.js` for localStorage helpers

### Phase 4: UI Layer
1. Create `js/ui.js` with:
   - DOM element references
   - Event listeners
   - UI state updates
   - Channel card interactions
   - Volume slider
2. Create `js/app.js` to initialize everything

### Phase 5: Enhanced Features
1. Create `js/sleepTimer.js`:
   - Timer selection UI
   - Countdown display
   - Auto-stop playback
2. Create `js/mediaSession.js`:
   - Lock screen controls
   - Now playing metadata
   - Media key support
3. Create `js/visualizer.js`:
   - Canvas-based audio visualizer
   - Subtle, ambient animation

### Phase 6: PWA Features
1. Create `sw.js` Service Worker:
   - Cache static assets
   - Offline fallback
   - Cache-first strategy for assets
   - Network-first for streams
2. Register service worker in app.js
3. Test install prompt

### Phase 7: Polish
1. Add loading states
2. Add error messages
3. Add keyboard shortcuts
4. Add share functionality
5. Test on iOS Safari and Android Chrome
6. Verify PWA installation works

---

## File Specifications

### index.html

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <meta name="theme-color" content="#0a0a0f">
  <meta name="description" content="The Jazz Groove - Laid-back jazz streaming radio">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
  <title>The Jazz Groove</title>
  <link rel="manifest" href="manifest.json">
  <link rel="icon" href="icons/favicon.ico">
  <link rel="apple-touch-icon" href="icons/icon-192.png">
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>
  <div class="app">
    <!-- Header -->
    <header class="header">
      <h1 class="logo">The Jazz Groove</h1>
      <p class="tagline">Laid-back jazz, curated for you</p>
    </header>

    <!-- Channel Selection -->
    <main class="channels">
      <div class="channel-grid" id="channelGrid">
        <!-- Channels inserted by JS -->
      </div>
    </main>

    <!-- Player Bar (fixed bottom) -->
    <div class="player-bar" id="playerBar">
      <div class="now-playing">
        <div class="channel-indicator" id="channelIndicator"></div>
        <div class="track-info">
          <span class="channel-name" id="currentChannelName">Select a channel</span>
          <span class="track-title" id="trackTitle"></span>
        </div>
      </div>

      <div class="player-controls">
        <button class="btn-play" id="btnPlay" aria-label="Play" disabled>
          <svg class="icon-play" viewBox="0 0 24 24"><polygon points="5,3 19,12 5,21"/></svg>
          <svg class="icon-pause" viewBox="0 0 24 24" style="display:none"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
        </button>
      </div>

      <div class="player-extras">
        <button class="btn-icon" id="btnSleep" aria-label="Sleep timer">
          <svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z"/></svg>
        </button>
        <div class="volume-control">
          <button class="btn-icon" id="btnMute" aria-label="Mute">
            <svg class="icon-volume" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg>
          </button>
          <input type="range" class="volume-slider" id="volumeSlider" min="0" max="100" value="80">
        </div>
      </div>
    </div>

    <!-- Sleep Timer Modal -->
    <div class="modal" id="sleepModal">
      <div class="modal-content">
        <h2>Sleep Timer</h2>
        <div class="timer-options" id="timerOptions">
          <button data-minutes="15">15 min</button>
          <button data-minutes="30">30 min</button>
          <button data-minutes="45">45 min</button>
          <button data-minutes="60">1 hour</button>
          <button data-minutes="90">1.5 hours</button>
          <button data-minutes="0">Off</button>
        </div>
        <p class="timer-status" id="timerStatus"></p>
        <button class="btn-close" id="closeSleepModal">Close</button>
      </div>
    </div>

    <!-- Visualizer Canvas (behind content) -->
    <canvas id="visualizer" class="visualizer"></canvas>
  </div>

  <script type="module" src="js/app.js"></script>
</body>
</html>
```

### manifest.json

```json
{
  "name": "The Jazz Groove",
  "short_name": "Jazz Groove",
  "description": "Laid-back jazz streaming radio - 5 curated channels",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#0a0a0f",
  "theme_color": "#0a0a0f",
  "orientation": "portrait-primary",
  "icons": [
    {
      "src": "icons/icon-192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "icons/icon-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any maskable"
    }
  ],
  "categories": ["music", "entertainment"],
  "shortcuts": [
    {
      "name": "Mix 1",
      "url": "/?channel=mix1",
      "icons": [{"src": "icons/icon-192.png", "sizes": "192x192"}]
    },
    {
      "name": "Dreams",
      "url": "/?channel=dreams",
      "icons": [{"src": "icons/icon-192.png", "sizes": "192x192"}]
    }
  ]
}
```

### css/styles.css

```css
/* ========================================
   CSS Custom Properties (Design Tokens)
   ======================================== */
:root {
  /* Colors - Dark Theme */
  --bg-primary: #0a0a0f;
  --bg-secondary: #12121a;
  --bg-card: #1a1a24;
  --bg-card-hover: #22222e;

  --text-primary: #ffffff;
  --text-secondary: #a0a0b0;
  --text-muted: #606070;

  --accent-gold: #d4a84b;
  --accent-gold-dim: #a08030;

  /* Channel Colors */
  --channel-mix1: #1E40AF;
  --channel-mix2: #7C3AED;
  --channel-dreams: #0F766E;
  --channel-gems: #B45309;
  --channel-smooth: #BE185D;

  /* Spacing */
  --space-xs: 0.25rem;
  --space-sm: 0.5rem;
  --space-md: 1rem;
  --space-lg: 1.5rem;
  --space-xl: 2rem;

  /* Typography */
  --font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-size-sm: 0.875rem;
  --font-size-md: 1rem;
  --font-size-lg: 1.25rem;
  --font-size-xl: 1.5rem;

  /* Border Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-full: 50%;

  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-normal: 250ms ease;

  /* Z-index layers */
  --z-visualizer: 0;
  --z-content: 1;
  --z-player: 10;
  --z-modal: 100;

  /* Safe areas for notched devices */
  --safe-top: env(safe-area-inset-top);
  --safe-bottom: env(safe-area-inset-bottom);
}

/* ========================================
   Reset & Base
   ======================================== */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  font-size: 16px;
  -webkit-tap-highlight-color: transparent;
}

body {
  font-family: var(--font-family);
  background: var(--bg-primary);
  color: var(--text-primary);
  line-height: 1.5;
  min-height: 100vh;
  min-height: 100dvh;
  overflow-x: hidden;
}

button {
  font-family: inherit;
  cursor: pointer;
  border: none;
  background: none;
  color: inherit;
}

/* ========================================
   App Layout
   ======================================== */
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100dvh;
  padding-bottom: calc(80px + var(--safe-bottom));
  position: relative;
  z-index: var(--z-content);
}

/* ========================================
   Header
   ======================================== */
.header {
  padding: calc(var(--space-lg) + var(--safe-top)) var(--space-lg) var(--space-md);
  text-align: center;
}

.logo {
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--accent-gold);
  letter-spacing: 0.5px;
}

.tagline {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  margin-top: var(--space-xs);
}

/* ========================================
   Channel Grid
   ======================================== */
.channels {
  flex: 1;
  padding: var(--space-md) var(--space-lg);
}

.channel-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--space-md);
  max-width: 800px;
  margin: 0 auto;
}

.channel-card {
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  padding: var(--space-lg);
  cursor: pointer;
  transition: transform var(--transition-fast),
              background var(--transition-fast),
              box-shadow var(--transition-fast);
  position: relative;
  overflow: hidden;
}

.channel-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 4px;
  height: 100%;
  background: var(--channel-color, var(--accent-gold));
  opacity: 0.8;
}

.channel-card:hover {
  background: var(--bg-card-hover);
  transform: translateY(-2px);
}

.channel-card.active {
  box-shadow: 0 0 0 2px var(--channel-color, var(--accent-gold));
}

.channel-card.active::before {
  opacity: 1;
  width: 100%;
  height: 100%;
  opacity: 0.1;
}

.channel-card h2 {
  font-size: var(--font-size-lg);
  font-weight: 500;
  margin-bottom: var(--space-xs);
}

.channel-card p {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}

.channel-card .playing-indicator {
  display: none;
  align-items: center;
  gap: var(--space-xs);
  margin-top: var(--space-sm);
  font-size: var(--font-size-sm);
  color: var(--accent-gold);
}

.channel-card.active .playing-indicator {
  display: flex;
}

/* Animated equalizer bars */
.eq-bars {
  display: flex;
  gap: 2px;
  height: 14px;
  align-items: flex-end;
}

.eq-bars span {
  width: 3px;
  background: var(--accent-gold);
  animation: eq 0.8s ease-in-out infinite;
}

.eq-bars span:nth-child(1) { height: 60%; animation-delay: 0s; }
.eq-bars span:nth-child(2) { height: 100%; animation-delay: 0.2s; }
.eq-bars span:nth-child(3) { height: 40%; animation-delay: 0.4s; }
.eq-bars span:nth-child(4) { height: 80%; animation-delay: 0.1s; }

@keyframes eq {
  0%, 100% { transform: scaleY(1); }
  50% { transform: scaleY(0.5); }
}

/* ========================================
   Player Bar
   ======================================== */
.player-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: var(--bg-secondary);
  border-top: 1px solid rgba(255,255,255,0.1);
  padding: var(--space-md) var(--space-lg) calc(var(--space-md) + var(--safe-bottom));
  display: flex;
  align-items: center;
  gap: var(--space-md);
  z-index: var(--z-player);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.now-playing {
  flex: 1;
  display: flex;
  align-items: center;
  gap: var(--space-md);
  min-width: 0;
}

.channel-indicator {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  background: var(--bg-card);
  flex-shrink: 0;
}

.channel-indicator.active {
  background: var(--channel-color, var(--accent-gold));
}

.track-info {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.channel-name {
  font-weight: 500;
  font-size: var(--font-size-md);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.track-title {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Play Button */
.btn-play {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-full);
  background: var(--accent-gold);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: transform var(--transition-fast), opacity var(--transition-fast);
}

.btn-play:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-play:not(:disabled):hover {
  transform: scale(1.05);
}

.btn-play:not(:disabled):active {
  transform: scale(0.95);
}

.btn-play svg {
  width: 20px;
  height: 20px;
  fill: var(--bg-primary);
}

.btn-play .icon-play {
  margin-left: 2px; /* Optical alignment */
}

/* Player Extras */
.player-extras {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.btn-icon {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background var(--transition-fast);
}

.btn-icon:hover {
  background: rgba(255,255,255,0.1);
}

.btn-icon svg {
  width: 20px;
  height: 20px;
  fill: var(--text-secondary);
}

.btn-icon.active svg {
  fill: var(--accent-gold);
}

/* Volume Control */
.volume-control {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
}

.volume-slider {
  width: 80px;
  height: 4px;
  -webkit-appearance: none;
  appearance: none;
  background: var(--bg-card);
  border-radius: 2px;
  outline: none;
}

.volume-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 14px;
  height: 14px;
  background: var(--text-primary);
  border-radius: var(--radius-full);
  cursor: pointer;
}

.volume-slider::-moz-range-thumb {
  width: 14px;
  height: 14px;
  background: var(--text-primary);
  border-radius: var(--radius-full);
  cursor: pointer;
  border: none;
}

/* Hide volume on mobile (use system volume instead) */
@media (max-width: 480px) {
  .volume-control {
    display: none;
  }
}

/* ========================================
   Modal
   ======================================== */
.modal {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: var(--z-modal);
  opacity: 0;
  visibility: hidden;
  transition: opacity var(--transition-normal), visibility var(--transition-normal);
}

.modal.open {
  opacity: 1;
  visibility: visible;
}

.modal-content {
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  padding: var(--space-xl);
  width: 90%;
  max-width: 360px;
  text-align: center;
}

.modal-content h2 {
  margin-bottom: var(--space-lg);
  color: var(--accent-gold);
}

.timer-options {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-sm);
  margin-bottom: var(--space-lg);
}

.timer-options button {
  padding: var(--space-md);
  background: var(--bg-card);
  border-radius: var(--radius-md);
  transition: background var(--transition-fast);
}

.timer-options button:hover {
  background: var(--bg-card-hover);
}

.timer-options button.active {
  background: var(--accent-gold);
  color: var(--bg-primary);
}

.timer-status {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  margin-bottom: var(--space-lg);
  min-height: 1.5em;
}

.btn-close {
  padding: var(--space-sm) var(--space-lg);
  background: var(--bg-card);
  border-radius: var(--radius-md);
  transition: background var(--transition-fast);
}

.btn-close:hover {
  background: var(--bg-card-hover);
}

/* ========================================
   Visualizer
   ======================================== */
.visualizer {
  position: fixed;
  inset: 0;
  z-index: var(--z-visualizer);
  pointer-events: none;
  opacity: 0.3;
}

/* ========================================
   Loading & Error States
   ======================================== */
.loading-overlay {
  position: fixed;
  inset: 0;
  background: var(--bg-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  transition: opacity var(--transition-normal);
}

.loading-overlay.hidden {
  opacity: 0;
  pointer-events: none;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid var(--bg-card);
  border-top-color: var(--accent-gold);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.error-toast {
  position: fixed;
  bottom: 100px;
  left: 50%;
  transform: translateX(-50%) translateY(100px);
  background: #dc2626;
  color: white;
  padding: var(--space-sm) var(--space-lg);
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  z-index: var(--z-modal);
  opacity: 0;
  transition: transform var(--transition-normal), opacity var(--transition-normal);
}

.error-toast.show {
  transform: translateX(-50%) translateY(0);
  opacity: 1;
}
```

### js/channels.js

```javascript
/**
 * Channel configuration for The Jazz Groove
 *
 * IMPORTANT: Update stream URLs with actual endpoints from jazzgroove.org
 */

export const CHANNELS = {
  mix1: {
    id: 'mix1',
    name: 'Mix 1',
    description: 'Laid-back instrumental jazz',
    // TODO: Replace with actual stream URL
    stream: 'https://streaming.live365.com/a17409', // Placeholder - verify actual URL
    color: '#1E40AF',
    artwork: 'assets/channels/mix1.jpg'
  },
  mix2: {
    id: 'mix2',
    name: 'Mix 2',
    description: 'Alternate instrumental jazz mix',
    stream: 'https://streaming.live365.com/a17410', // Placeholder
    color: '#7C3AED',
    artwork: 'assets/channels/mix2.jpg'
  },
  dreams: {
    id: 'dreams',
    name: 'Dreams',
    description: 'Soft jazz for sleep',
    stream: 'https://streaming.live365.com/a68270', // Placeholder
    color: '#0F766E',
    artwork: 'assets/channels/dreams.jpg'
  },
  gems: {
    id: 'gems',
    name: 'Gems',
    description: 'Vocal standards',
    stream: 'https://streaming.live365.com/a89078', // Placeholder
    color: '#B45309',
    artwork: 'assets/channels/gems.jpg'
  },
  smooth: {
    id: 'smooth',
    name: 'Smooth Jazz',
    description: 'Singers & instrumentalists',
    stream: 'https://streaming.live365.com/a90123', // Placeholder
    color: '#BE185D',
    artwork: 'assets/channels/smooth.jpg'
  }
};

export const CHANNEL_ORDER = ['mix1', 'mix2', 'dreams', 'gems', 'smooth'];

export function getChannel(id) {
  return CHANNELS[id] || null;
}

export function getAllChannels() {
  return CHANNEL_ORDER.map(id => CHANNELS[id]);
}
```

### js/storage.js

```javascript
/**
 * localStorage helper for persisting user preferences
 */

const STORAGE_KEY = 'jazzgroove';

const defaults = {
  volume: 80,
  lastChannel: null,
  favorites: [],
  sleepTimer: 0
};

export function load() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? { ...defaults, ...JSON.parse(stored) } : defaults;
  } catch {
    return defaults;
  }
}

export function save(data) {
  try {
    const current = load();
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...current, ...data }));
  } catch {
    // localStorage not available
  }
}

export function get(key) {
  return load()[key];
}

export function set(key, value) {
  save({ [key]: value });
}
```

### js/player.js

```javascript
/**
 * Audio player module
 * Handles HTML5 Audio playback with error recovery
 */

import { getChannel } from './channels.js';
import * as storage from './storage.js';

let audio = null;
let currentChannelId = null;
let isPlaying = false;
let retryCount = 0;
const MAX_RETRIES = 3;
const RETRY_DELAY = 2000;

// Callbacks
let onStateChange = () => {};
let onError = () => {};

export function init(callbacks = {}) {
  onStateChange = callbacks.onStateChange || onStateChange;
  onError = callbacks.onError || onError;

  audio = new Audio();
  audio.preload = 'none';

  // Set initial volume
  const savedVolume = storage.get('volume');
  audio.volume = savedVolume / 100;

  // Event listeners
  audio.addEventListener('playing', () => {
    isPlaying = true;
    retryCount = 0;
    onStateChange({ isPlaying: true, channelId: currentChannelId });
  });

  audio.addEventListener('pause', () => {
    isPlaying = false;
    onStateChange({ isPlaying: false, channelId: currentChannelId });
  });

  audio.addEventListener('error', handleError);

  audio.addEventListener('waiting', () => {
    onStateChange({ isBuffering: true });
  });

  audio.addEventListener('canplay', () => {
    onStateChange({ isBuffering: false });
  });

  // Restore last channel
  const lastChannel = storage.get('lastChannel');
  if (lastChannel) {
    currentChannelId = lastChannel;
  }

  return { audio, currentChannelId };
}

function handleError(e) {
  console.error('Audio error:', e);

  if (retryCount < MAX_RETRIES && currentChannelId) {
    retryCount++;
    console.log(`Retrying... attempt ${retryCount}`);
    setTimeout(() => {
      if (currentChannelId) {
        loadChannel(currentChannelId, true);
      }
    }, RETRY_DELAY);
  } else {
    onError('Stream unavailable. Please try again.');
    stop();
  }
}

export function loadChannel(channelId, autoplay = false) {
  const channel = getChannel(channelId);
  if (!channel) return;

  currentChannelId = channelId;
  storage.set('lastChannel', channelId);

  // Stop current playback
  audio.pause();
  audio.src = '';

  // Load new stream
  audio.src = channel.stream;
  audio.load();

  if (autoplay) {
    play();
  }

  onStateChange({ channelId, isPlaying: false });
}

export async function play() {
  if (!audio.src && currentChannelId) {
    loadChannel(currentChannelId, true);
    return;
  }

  try {
    await audio.play();
  } catch (err) {
    if (err.name === 'NotAllowedError') {
      onError('Tap play to start audio');
    } else {
      console.error('Play error:', err);
      onError('Could not play stream');
    }
  }
}

export function pause() {
  audio.pause();
}

export function stop() {
  audio.pause();
  audio.src = '';
  isPlaying = false;
  onStateChange({ isPlaying: false });
}

export function toggle() {
  if (isPlaying) {
    pause();
  } else {
    play();
  }
}

export function setVolume(value) {
  const vol = Math.max(0, Math.min(100, value));
  audio.volume = vol / 100;
  storage.set('volume', vol);
}

export function getVolume() {
  return Math.round(audio.volume * 100);
}

export function mute() {
  audio.muted = !audio.muted;
  return audio.muted;
}

export function isMuted() {
  return audio.muted;
}

export function getState() {
  return {
    isPlaying,
    currentChannelId,
    volume: getVolume(),
    muted: isMuted()
  };
}

export function getCurrentChannel() {
  return currentChannelId ? getChannel(currentChannelId) : null;
}
```

### js/sleepTimer.js

```javascript
/**
 * Sleep timer module
 */

let timerId = null;
let endTime = null;
let onTick = () => {};
let onComplete = () => {};

export function init(callbacks = {}) {
  onTick = callbacks.onTick || onTick;
  onComplete = callbacks.onComplete || onComplete;
}

export function set(minutes) {
  clear();

  if (minutes <= 0) {
    onTick(null);
    return;
  }

  endTime = Date.now() + (minutes * 60 * 1000);

  timerId = setInterval(() => {
    const remaining = Math.max(0, endTime - Date.now());

    if (remaining <= 0) {
      clear();
      onComplete();
    } else {
      onTick(remaining);
    }
  }, 1000);

  // Immediate tick
  onTick(minutes * 60 * 1000);
}

export function clear() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
  endTime = null;
}

export function getRemaining() {
  if (!endTime) return null;
  return Math.max(0, endTime - Date.now());
}

export function formatTime(ms) {
  if (ms === null) return '';
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

export function isActive() {
  return timerId !== null;
}
```

### js/mediaSession.js

```javascript
/**
 * Media Session API integration
 * Provides lock screen controls and now playing info
 */

import * as player from './player.js';

export function init() {
  if (!('mediaSession' in navigator)) {
    console.log('Media Session API not supported');
    return;
  }

  // Set action handlers
  navigator.mediaSession.setActionHandler('play', () => {
    player.play();
  });

  navigator.mediaSession.setActionHandler('pause', () => {
    player.pause();
  });

  navigator.mediaSession.setActionHandler('stop', () => {
    player.stop();
  });

  // Note: skip/previous could switch channels
  navigator.mediaSession.setActionHandler('previoustrack', () => {
    // Could implement channel switching here
  });

  navigator.mediaSession.setActionHandler('nexttrack', () => {
    // Could implement channel switching here
  });
}

export function updateMetadata(channel, trackInfo = {}) {
  if (!('mediaSession' in navigator)) return;

  navigator.mediaSession.metadata = new MediaMetadata({
    title: trackInfo.title || channel.name,
    artist: trackInfo.artist || 'The Jazz Groove',
    album: channel.description,
    artwork: [
      { src: channel.artwork || 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: channel.artwork || 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }
    ]
  });
}

export function setPlaybackState(state) {
  if (!('mediaSession' in navigator)) return;
  navigator.mediaSession.playbackState = state; // 'playing', 'paused', 'none'
}
```

### js/visualizer.js

```javascript
/**
 * Simple ambient visualizer
 * Creates subtle animated background based on audio
 */

let canvas = null;
let ctx = null;
let animationId = null;
let particles = [];
const PARTICLE_COUNT = 50;

export function init(canvasElement) {
  canvas = canvasElement;
  ctx = canvas.getContext('2d');

  resize();
  window.addEventListener('resize', resize);

  // Create particles
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(createParticle());
  }
}

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createParticle() {
  return {
    x: Math.random() * (canvas?.width || window.innerWidth),
    y: Math.random() * (canvas?.height || window.innerHeight),
    radius: Math.random() * 2 + 1,
    vx: (Math.random() - 0.5) * 0.5,
    vy: (Math.random() - 0.5) * 0.5,
    alpha: Math.random() * 0.5 + 0.1
  };
}

function animate() {
  if (!ctx) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    // Update position
    p.x += p.vx;
    p.y += p.vy;

    // Wrap around edges
    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width) p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;

    // Draw
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(212, 168, 75, ${p.alpha})`;
    ctx.fill();
  });

  animationId = requestAnimationFrame(animate);
}

export function start() {
  if (!animationId) {
    animate();
  }
}

export function stop() {
  if (animationId) {
    cancelAnimationFrame(animationId);
    animationId = null;
  }
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

export function setIntensity(level) {
  // Could adjust particle speed/count based on audio level
  particles.forEach(p => {
    p.vx = (Math.random() - 0.5) * (0.5 + level);
    p.vy = (Math.random() - 0.5) * (0.5 + level);
  });
}
```

### js/ui.js

```javascript
/**
 * UI module - handles all DOM interactions
 */

import { getAllChannels, getChannel } from './channels.js';
import * as player from './player.js';
import * as sleepTimer from './sleepTimer.js';
import * as storage from './storage.js';

// DOM Elements
let elements = {};

export function init() {
  // Cache DOM elements
  elements = {
    channelGrid: document.getElementById('channelGrid'),
    playerBar: document.getElementById('playerBar'),
    channelIndicator: document.getElementById('channelIndicator'),
    currentChannelName: document.getElementById('currentChannelName'),
    trackTitle: document.getElementById('trackTitle'),
    btnPlay: document.getElementById('btnPlay'),
    btnSleep: document.getElementById('btnSleep'),
    btnMute: document.getElementById('btnMute'),
    volumeSlider: document.getElementById('volumeSlider'),
    sleepModal: document.getElementById('sleepModal'),
    timerOptions: document.getElementById('timerOptions'),
    timerStatus: document.getElementById('timerStatus'),
    closeSleepModal: document.getElementById('closeSleepModal'),
    visualizer: document.getElementById('visualizer')
  };

  renderChannels();
  setupEventListeners();
  restoreState();
}

function renderChannels() {
  const channels = getAllChannels();

  elements.channelGrid.innerHTML = channels.map(channel => `
    <div class="channel-card" data-channel="${channel.id}" style="--channel-color: ${channel.color}">
      <h2>${channel.name}</h2>
      <p>${channel.description}</p>
      <div class="playing-indicator">
        <div class="eq-bars">
          <span></span><span></span><span></span><span></span>
        </div>
        <span>Now Playing</span>
      </div>
    </div>
  `).join('');
}

function setupEventListeners() {
  // Channel selection
  elements.channelGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.channel-card');
    if (card) {
      const channelId = card.dataset.channel;
      player.loadChannel(channelId, true);
    }
  });

  // Play/Pause
  elements.btnPlay.addEventListener('click', () => {
    player.toggle();
  });

  // Volume
  elements.volumeSlider.addEventListener('input', (e) => {
    player.setVolume(parseInt(e.target.value));
  });

  // Mute
  elements.btnMute.addEventListener('click', () => {
    const muted = player.mute();
    elements.btnMute.classList.toggle('active', muted);
  });

  // Sleep timer modal
  elements.btnSleep.addEventListener('click', () => {
    elements.sleepModal.classList.add('open');
  });

  elements.closeSleepModal.addEventListener('click', () => {
    elements.sleepModal.classList.remove('open');
  });

  elements.sleepModal.addEventListener('click', (e) => {
    if (e.target === elements.sleepModal) {
      elements.sleepModal.classList.remove('open');
    }
  });

  // Timer options
  elements.timerOptions.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (btn) {
      const minutes = parseInt(btn.dataset.minutes);
      sleepTimer.set(minutes);

      // Update active state
      elements.timerOptions.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      if (minutes > 0) btn.classList.add('active');
    }
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT') return;

    switch (e.code) {
      case 'Space':
        e.preventDefault();
        player.toggle();
        break;
      case 'KeyM':
        player.mute();
        break;
      case 'ArrowUp':
        e.preventDefault();
        player.setVolume(player.getVolume() + 5);
        elements.volumeSlider.value = player.getVolume();
        break;
      case 'ArrowDown':
        e.preventDefault();
        player.setVolume(player.getVolume() - 5);
        elements.volumeSlider.value = player.getVolume();
        break;
    }
  });
}

function restoreState() {
  // Restore volume
  const volume = storage.get('volume');
  elements.volumeSlider.value = volume;

  // Restore last channel (without autoplay)
  const lastChannel = storage.get('lastChannel');
  if (lastChannel) {
    updateChannelUI(lastChannel);
    elements.btnPlay.disabled = false;
  }
}

export function updatePlayerState({ isPlaying, channelId, isBuffering }) {
  if (channelId !== undefined) {
    updateChannelUI(channelId);
  }

  if (isPlaying !== undefined) {
    elements.btnPlay.querySelector('.icon-play').style.display = isPlaying ? 'none' : 'block';
    elements.btnPlay.querySelector('.icon-pause').style.display = isPlaying ? 'block' : 'none';
    elements.btnPlay.setAttribute('aria-label', isPlaying ? 'Pause' : 'Play');

    // Update channel card active state
    document.querySelectorAll('.channel-card').forEach(card => {
      card.classList.toggle('active', card.dataset.channel === player.getState().currentChannelId && isPlaying);
    });
  }

  if (isBuffering !== undefined) {
    elements.btnPlay.classList.toggle('buffering', isBuffering);
  }
}

function updateChannelUI(channelId) {
  const channel = getChannel(channelId);
  if (!channel) return;

  elements.currentChannelName.textContent = channel.name;
  elements.channelIndicator.style.setProperty('--channel-color', channel.color);
  elements.channelIndicator.classList.add('active');
  elements.btnPlay.disabled = false;

  // Update page theme color
  document.querySelector('meta[name="theme-color"]').content = channel.color;
}

export function updateSleepTimer(remaining) {
  if (remaining === null) {
    elements.timerStatus.textContent = '';
    elements.btnSleep.classList.remove('active');
  } else {
    elements.timerStatus.textContent = `Sleep in ${sleepTimer.formatTime(remaining)}`;
    elements.btnSleep.classList.add('active');
  }
}

export function showError(message) {
  // Create or update error toast
  let toast = document.querySelector('.error-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'error-toast';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

export function getElements() {
  return elements;
}
```

### js/app.js

```javascript
/**
 * Main application entry point
 * Initializes all modules and wires them together
 */

import * as player from './player.js';
import * as ui from './ui.js';
import * as sleepTimer from './sleepTimer.js';
import * as mediaSession from './mediaSession.js';
import * as visualizer from './visualizer.js';

async function init() {
  // Initialize player with callbacks
  player.init({
    onStateChange: (state) => {
      ui.updatePlayerState(state);

      if (state.isPlaying !== undefined) {
        mediaSession.setPlaybackState(state.isPlaying ? 'playing' : 'paused');

        if (state.isPlaying) {
          visualizer.start();
        } else {
          visualizer.stop();
        }
      }

      if (state.channelId) {
        const channel = player.getCurrentChannel();
        if (channel) {
          mediaSession.updateMetadata(channel);
        }
      }
    },
    onError: (message) => {
      ui.showError(message);
    }
  });

  // Initialize UI
  ui.init();

  // Initialize sleep timer
  sleepTimer.init({
    onTick: (remaining) => {
      ui.updateSleepTimer(remaining);
    },
    onComplete: () => {
      player.stop();
      ui.updateSleepTimer(null);
    }
  });

  // Initialize media session
  mediaSession.init();

  // Initialize visualizer
  const canvas = document.getElementById('visualizer');
  visualizer.init(canvas);

  // Register service worker
  if ('serviceWorker' in navigator) {
    try {
      const registration = await navigator.serviceWorker.register('/sw.js');
      console.log('SW registered:', registration.scope);
    } catch (error) {
      console.log('SW registration failed:', error);
    }
  }

  // Handle URL params (deep linking)
  const params = new URLSearchParams(window.location.search);
  const channelParam = params.get('channel');
  if (channelParam) {
    player.loadChannel(channelParam, false);
  }

  console.log('The Jazz Groove PWA initialized');
}

// Start app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
```

### sw.js (Service Worker)

```javascript
/**
 * Service Worker for The Jazz Groove PWA
 * Caches static assets for offline use
 */

const CACHE_NAME = 'jazzgroove-v1';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/css/styles.css',
  '/js/app.js',
  '/js/player.js',
  '/js/channels.js',
  '/js/ui.js',
  '/js/sleepTimer.js',
  '/js/mediaSession.js',
  '/js/visualizer.js',
  '/js/storage.js',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/manifest.json'
];

// Install - cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Caching static assets');
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames
            .filter((name) => name !== CACHE_NAME)
            .map((name) => caches.delete(name))
        );
      })
      .then(() => self.clients.claim())
  );
});

// Fetch - cache-first for static assets, network-only for streams
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Network-only for audio streams
  if (url.hostname.includes('stream') ||
      url.hostname.includes('live365') ||
      url.hostname.includes('radiomast')) {
    return;
  }

  // Cache-first for static assets
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        if (response) {
          return response;
        }

        return fetch(event.request)
          .then((response) => {
            // Don't cache non-successful responses
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }

            // Clone and cache
            const responseToCache = response.clone();
            caches.open(CACHE_NAME)
              .then((cache) => {
                cache.put(event.request, responseToCache);
              });

            return response;
          });
      })
      .catch(() => {
        // Offline fallback for navigation requests
        if (event.request.mode === 'navigate') {
          return caches.match('/index.html');
        }
      })
  );
});
```

---

## Design Specifications

### Color Palette
| Name | Hex | Usage |
|------|-----|-------|
| Background Primary | `#0a0a0f` | Main background |
| Background Secondary | `#12121a` | Player bar, modals |
| Background Card | `#1a1a24` | Channel cards |
| Accent Gold | `#d4a84b` | Logo, active states, buttons |
| Text Primary | `#ffffff` | Headings, main text |
| Text Secondary | `#a0a0b0` | Descriptions, muted text |

### Typography
- Font: System font stack (-apple-system, BlinkMacSystemFont, Segoe UI, Roboto)
- Logo: 1.5rem, weight 600, gold color
- Headings: 1.25rem, weight 500
- Body: 1rem
- Small: 0.875rem

### Spacing Scale
- xs: 0.25rem (4px)
- sm: 0.5rem (8px)
- md: 1rem (16px)
- lg: 1.5rem (24px)
- xl: 2rem (32px)

### Breakpoints
- Mobile: < 480px (hide volume slider, full-width cards)
- Tablet: 480px - 768px
- Desktop: > 768px (max-width container: 800px)

---

## PWA Requirements

### Icons Needed
Create these PNG files (can be simple Jazz Groove logo on dark background):

| File | Size | Purpose |
|------|------|---------|
| `icons/icon-192.png` | 192x192 | Android, PWA |
| `icons/icon-512.png` | 512x512 | Splash screens |
| `icons/favicon.ico` | 32x32 | Browser tab |

### Testing PWA
1. Open Chrome DevTools > Application tab
2. Check "Manifest" section for errors
3. Check "Service Workers" for registration
4. Use Lighthouse to audit PWA score
5. Test "Add to Home Screen" on mobile

---

## Testing Checklist

### Functionality
- [ ] All 5 channels load and play
- [ ] Play/pause toggles correctly
- [ ] Channel switching works
- [ ] Volume slider adjusts audio
- [ ] Mute button works
- [ ] Sleep timer counts down and stops playback
- [ ] Last channel is remembered on reload

### PWA
- [ ] Service worker registers
- [ ] App works offline (UI loads)
- [ ] Install prompt appears
- [ ] App installs to home screen (iOS + Android)
- [ ] Standalone mode works correctly

### Media Controls
- [ ] Lock screen shows now playing (Android)
- [ ] Control Center shows controls (iOS)
- [ ] Bluetooth/headphone controls work
- [ ] Background playback continues

### Responsive
- [ ] Mobile layout (< 480px)
- [ ] Tablet layout (480-768px)
- [ ] Desktop layout (> 768px)
- [ ] Notched device safe areas

### Browser Testing
- [ ] Chrome (Android)
- [ ] Safari (iOS)
- [ ] Firefox
- [ ] Edge

---

## Deployment

### Option 1: Netlify (Recommended - Free)
1. Push code to GitHub
2. Connect repo to Netlify
3. Deploy (auto-detects static site)
4. Custom domain: Add CNAME record

### Option 2: Vercel (Free)
1. Push code to GitHub
2. Import project to Vercel
3. Deploy
4. Custom domain in settings

### Option 3: Cloudflare Pages (Free)
1. Push code to GitHub
2. Create Pages project
3. Deploy
4. Custom domain with Cloudflare DNS

### Option 4: GitHub Pages (Free)
1. Push code to GitHub
2. Settings > Pages > Deploy from branch
3. Custom domain via CNAME file

---

## Post-MVP Enhancements

Future features to consider (not in initial scope):
1. Premium subscription integration
2. Now playing track info (requires API)
3. Favorites system
4. Recently played history
5. Audio quality selector
6. CarPlay / Android Auto deep links
7. Push notifications for special shows
8. Social sharing with preview cards

---

## Important Notes for Implementation

1. **Stream URLs**: The placeholder URLs MUST be replaced with actual Jazz Groove stream endpoints. The owner should provide these.

2. **No Build Step**: This project intentionally has no build process. All files are vanilla HTML/CSS/JS that can be served directly.

3. **CORS**: Audio streams must have proper CORS headers or be served from the same domain. If streams fail, check CORS.

4. **iOS Limitations**:
   - No background audio without user interaction first
   - PWA install is through Safari's "Add to Home Screen"
   - No push notifications in PWA mode

5. **Testing Locally**: Use a local server (e.g., `npx serve` or Python's `http.server`) - service workers require HTTPS or localhost.

---

*Plan created by Claude Opus for implementation by Claude Sonnet*
