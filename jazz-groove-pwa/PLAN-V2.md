# The Jazz Groove PWA - Version 2 Plan

> **Purpose**: Update the PWA with jazz.org-inspired design, user profiles, and listening analytics.

---

## Overview of Changes

### 1. Design Refresh (Jazz.org Inspired)
### 2. User Profile System
### 3. Listening Time Tracker
### 4. User Data Page
### 5. Public Deployment

---

## 1. Design Refresh

### Current vs New Design

| Element | Current | New (Jazz.org Style) |
|---------|---------|----------------------|
| Background | Dark (#0a0a0f) | White (#ffffff) |
| Text | White | Dark gray (#333) |
| Accent | Gold (#d4a84b) | Blue (#2ea3f2) |
| Font | System fonts | Open Sans |
| Cards | Dark cards | White cards with subtle shadows |
| Overall | Moody/dark | Clean/professional |

### CSS Changes Required

Update `css/styles.css` with new color palette:

```css
:root {
  /* Colors - Light Theme (Jazz.org inspired) */
  --bg-primary: #ffffff;
  --bg-secondary: #f5f5f5;
  --bg-card: #ffffff;
  --bg-card-hover: #fafafa;

  --text-primary: #333333;
  --text-secondary: #666666;
  --text-muted: #999999;

  --accent-blue: #2ea3f2;
  --accent-blue-dark: #1a8cd8;

  /* Channel Colors - keep for variety */
  --channel-mix1: #1E40AF;
  --channel-mix2: #7C3AED;
  --channel-dreams: #0F766E;
  --channel-gems: #B45309;
  --channel-smooth: #BE185D;

  /* Typography */
  --font-family: 'Open Sans', -apple-system, BlinkMacSystemFont, sans-serif;
}
```

### Add Google Font

In `index.html` head:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;600;700&display=swap" rel="stylesheet">
```

### Visual Elements to Add

1. **Header**: Add Jazz Groove logo image (can use placeholder initially)
2. **Channel Cards**: Add album/channel artwork images
3. **Shadows**: Use subtle box-shadows instead of colored borders
4. **Player Bar**: Light background with blue accent for play button

---

## 2. User Profile System

### Data Structure

```javascript
// In storage.js - add user profile
const defaultUser = {
  id: 'test-user-001',
  name: 'Jazz Listener',
  email: 'listener@jazzgroove.org',
  createdAt: Date.now(),
  isTestAccount: true
};

const defaultProfile = {
  user: defaultUser,
  listeningHistory: [],      // Array of track plays
  totalListeningTime: 0,     // Total seconds listened
  channelStats: {            // Time per channel
    mix1: 0,
    mix2: 0,
    dreams: 0,
    gems: 0,
    smooth: 0
  }
};
```

### Auto Sign-In

On app load, automatically create/load the test user profile:

```javascript
// In app.js init()
import * as profile from './profile.js';
profile.init(); // Creates test user if not exists
```

### New File: js/profile.js

```javascript
/**
 * User profile and listening analytics module
 */

const PROFILE_KEY = 'jazzgroove_profile';

const defaultUser = {
  id: 'test-user-001',
  name: 'Jazz Listener',
  email: 'listener@jazzgroove.org',
  createdAt: null,
  isTestAccount: true
};

let currentProfile = null;

export function init() {
  const stored = localStorage.getItem(PROFILE_KEY);
  if (stored) {
    currentProfile = JSON.parse(stored);
  } else {
    currentProfile = {
      user: { ...defaultUser, createdAt: Date.now() },
      listeningHistory: [],
      totalListeningTime: 0,
      currentSession: {
        startTime: null,
        channel: null,
        trackName: null,
        artistName: null
      }
    };
    save();
  }
  return currentProfile;
}

export function save() {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(currentProfile));
}

export function getProfile() {
  return currentProfile;
}

export function getUser() {
  return currentProfile?.user || null;
}

export function startListening(channel, trackName = 'Unknown Track', artistName = 'Unknown Artist') {
  // End previous session if exists
  if (currentProfile.currentSession.startTime) {
    endListening();
  }

  currentProfile.currentSession = {
    startTime: Date.now(),
    channel: channel,
    trackName: trackName,
    artistName: artistName
  };
  save();
}

export function endListening() {
  const session = currentProfile.currentSession;
  if (!session.startTime) return;

  const duration = Math.floor((Date.now() - session.startTime) / 1000); // seconds

  // Add to history
  currentProfile.listeningHistory.push({
    trackName: session.trackName,
    artistName: session.artistName,
    channel: session.channel,
    duration: duration,
    timestamp: session.startTime
  });

  // Update total time
  currentProfile.totalListeningTime += duration;

  // Reset session
  currentProfile.currentSession = {
    startTime: null,
    channel: null,
    trackName: null,
    artistName: null
  };

  save();
  return duration;
}

export function updateCurrentTrack(trackName, artistName) {
  // End current track, start new one with same channel
  const channel = currentProfile.currentSession.channel;
  if (channel) {
    endListening();
    startListening(channel, trackName, artistName);
  }
}

export function getTotalListeningTime() {
  return currentProfile.totalListeningTime;
}

export function getListeningHistory() {
  return currentProfile.listeningHistory;
}

export function formatDuration(seconds) {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hrs > 0) {
    return `${hrs}h ${mins}m ${secs}s`;
  } else if (mins > 0) {
    return `${mins}m ${secs}s`;
  }
  return `${secs}s`;
}

export function clearHistory() {
  currentProfile.listeningHistory = [];
  currentProfile.totalListeningTime = 0;
  save();
}
```

---

## 3. Listening Time Tracker

### What to Track

| Field | Description | Source |
|-------|-------------|--------|
| `trackName` | Name of track played | From stream metadata (or placeholder) |
| `artistName` | Artist name | From stream metadata (or placeholder) |
| `duration` | Seconds spent listening | Calculated on pause/stop/switch |
| `timestamp` | When track was played | Date.now() on play |
| `channel` | Which channel | Current channel ID |

### Integration with Player

Update `js/player.js` to call profile functions:

```javascript
import * as profile from './profile.js';

// When play starts:
profile.startListening(currentChannelId, 'Track Name', 'Artist Name');

// When pause/stop:
profile.endListening();

// When switching channels:
profile.endListening();
profile.startListening(newChannelId, 'Track Name', 'Artist Name');
```

### Track Metadata

For now, use placeholder track names since we don't have real stream metadata:

```javascript
// Placeholder track info per channel
const PLACEHOLDER_TRACKS = {
  mix1: { track: 'Laid-Back Jazz Mix', artist: 'The Jazz Groove' },
  mix2: { track: 'Instrumental Jazz Mix', artist: 'The Jazz Groove' },
  dreams: { track: 'Peaceful Dreams', artist: 'The Jazz Groove' },
  gems: { track: 'Vocal Standards', artist: 'The Jazz Groove' },
  smooth: { track: 'Smooth Jazz Blend', artist: 'The Jazz Groove' }
};
```

---

## 4. User Data Page

### New HTML Section

Add a user profile/stats page as a modal or separate view:

```html
<!-- User Profile Modal -->
<div class="modal" id="profileModal">
  <div class="modal-content profile-content">
    <div class="profile-header">
      <div class="avatar">JL</div>
      <div class="user-info">
        <h2 id="userName">Jazz Listener</h2>
        <p id="userEmail">listener@jazzgroove.org</p>
      </div>
      <button class="btn-close" id="closeProfileModal">&times;</button>
    </div>

    <div class="stats-summary">
      <div class="stat-card">
        <span class="stat-value" id="totalTime">0h 0m</span>
        <span class="stat-label">Total Listening Time</span>
      </div>
      <div class="stat-card">
        <span class="stat-value" id="trackCount">0</span>
        <span class="stat-label">Tracks Played</span>
      </div>
    </div>

    <div class="listening-history">
      <h3>Recent Listening History</h3>
      <div class="history-list" id="historyList">
        <!-- Populated by JS -->
      </div>
    </div>

    <button class="btn-clear" id="clearHistory">Clear History</button>
  </div>
</div>
```

### Profile Button in Header

Add a user icon button to open the profile:

```html
<header class="header">
  <h1 class="logo">The Jazz Groove</h1>
  <button class="btn-profile" id="btnProfile" aria-label="User Profile">
    <svg viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
  </button>
</header>
```

### CSS for Profile Page

```css
/* Profile Modal */
.profile-content {
  max-width: 500px;
  max-height: 80vh;
  overflow-y: auto;
}

.profile-header {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding-bottom: var(--space-lg);
  border-bottom: 1px solid var(--bg-secondary);
}

.avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: var(--accent-blue);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: 600;
}

.user-info {
  flex: 1;
}

.user-info h2 {
  margin: 0;
  color: var(--text-primary);
}

.user-info p {
  margin: 0;
  color: var(--text-secondary);
  font-size: var(--font-size-sm);
}

.stats-summary {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-md);
  margin: var(--space-lg) 0;
}

.stat-card {
  background: var(--bg-secondary);
  padding: var(--space-lg);
  border-radius: var(--radius-md);
  text-align: center;
}

.stat-value {
  display: block;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--accent-blue);
}

.stat-label {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}

.listening-history h3 {
  margin-bottom: var(--space-md);
}

.history-list {
  max-height: 300px;
  overflow-y: auto;
}

.history-item {
  display: flex;
  justify-content: space-between;
  padding: var(--space-sm) 0;
  border-bottom: 1px solid var(--bg-secondary);
}

.history-item:last-child {
  border-bottom: none;
}

.track-info {
  flex: 1;
}

.track-name {
  font-weight: 500;
}

.artist-name {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
}

.track-duration {
  color: var(--text-muted);
  font-size: var(--font-size-sm);
}

.btn-clear {
  width: 100%;
  margin-top: var(--space-lg);
  padding: var(--space-md);
  background: #dc2626;
  color: white;
  border-radius: var(--radius-md);
}
```

### New File: js/profileUI.js

```javascript
/**
 * Profile UI module
 */

import * as profile from './profile.js';

let elements = {};

export function init() {
  elements = {
    btnProfile: document.getElementById('btnProfile'),
    profileModal: document.getElementById('profileModal'),
    closeProfileModal: document.getElementById('closeProfileModal'),
    userName: document.getElementById('userName'),
    userEmail: document.getElementById('userEmail'),
    totalTime: document.getElementById('totalTime'),
    trackCount: document.getElementById('trackCount'),
    historyList: document.getElementById('historyList'),
    clearHistory: document.getElementById('clearHistory')
  };

  setupEventListeners();
  updateProfileDisplay();
}

function setupEventListeners() {
  elements.btnProfile.addEventListener('click', openProfile);
  elements.closeProfileModal.addEventListener('click', closeProfile);
  elements.profileModal.addEventListener('click', (e) => {
    if (e.target === elements.profileModal) closeProfile();
  });
  elements.clearHistory.addEventListener('click', () => {
    if (confirm('Clear all listening history?')) {
      profile.clearHistory();
      updateProfileDisplay();
    }
  });
}

function openProfile() {
  updateProfileDisplay();
  elements.profileModal.classList.add('open');
}

function closeProfile() {
  elements.profileModal.classList.remove('open');
}

export function updateProfileDisplay() {
  const user = profile.getUser();
  const history = profile.getListeningHistory();
  const totalTime = profile.getTotalListeningTime();

  // Update user info
  elements.userName.textContent = user.name;
  elements.userEmail.textContent = user.email;

  // Update stats
  elements.totalTime.textContent = profile.formatDuration(totalTime);
  elements.trackCount.textContent = history.length;

  // Update history list
  renderHistory(history);
}

function renderHistory(history) {
  if (history.length === 0) {
    elements.historyList.innerHTML = '<p class="no-history">No listening history yet. Start playing!</p>';
    return;
  }

  // Show most recent first, limit to 50
  const recentHistory = [...history].reverse().slice(0, 50);

  elements.historyList.innerHTML = recentHistory.map(item => `
    <div class="history-item">
      <div class="track-info">
        <div class="track-name">${item.trackName}</div>
        <div class="artist-name">${item.artistName}</div>
      </div>
      <div class="track-duration">${profile.formatDuration(item.duration)}</div>
    </div>
  `).join('');
}
```

---

## 5. Public Deployment

### Option: Netlify (Recommended)

1. **Create Netlify Account**: https://netlify.com (free)

2. **Deploy via Drag & Drop**:
   - Go to https://app.netlify.com/drop
   - Drag the `jazz-groove-pwa` folder
   - Get instant public URL

3. **Or Deploy via CLI**:
   ```bash
   npm install -g netlify-cli
   netlify deploy --dir=. --prod
   ```

### Option: Vercel

1. **Create Vercel Account**: https://vercel.com (free)

2. **Deploy via CLI**:
   ```bash
   npm install -g vercel
   cd jazz-groove-pwa
   vercel --prod
   ```

### Option: GitHub Pages

1. Create GitHub repository
2. Push code to repo
3. Settings → Pages → Deploy from main branch
4. Access at `https://username.github.io/repo-name`

---

## Implementation Order

### Phase 1: Design Update
1. Add Open Sans font to index.html
2. Update CSS variables for light theme
3. Update all component styles (header, cards, player, modals)
4. Test responsive layout

### Phase 2: User Profile Backend
1. Create `js/profile.js` with all data functions
2. Update `js/storage.js` if needed
3. Initialize profile on app load
4. Test localStorage persistence

### Phase 3: Player Integration
1. Update `js/player.js` to call profile.startListening/endListening
2. Handle channel switches properly
3. Test time tracking accuracy

### Phase 4: Profile UI
1. Add profile button to header
2. Add profile modal HTML
3. Create `js/profileUI.js`
4. Add profile CSS
5. Wire up to app.js

### Phase 5: Testing & Polish
1. Test all features locally
2. Verify listening time tracking
3. Check history display
4. Test on mobile

### Phase 6: Deployment
1. Choose hosting (Netlify recommended)
2. Deploy
3. Test public URL
4. Share with user

---

## Files to Modify

| File | Changes |
|------|---------|
| `index.html` | Add font, profile button, profile modal |
| `css/styles.css` | Complete theme overhaul (light theme) |
| `js/app.js` | Initialize profile modules |
| `js/player.js` | Add profile tracking calls |
| `js/storage.js` | Minor updates if needed |

## New Files to Create

| File | Purpose |
|------|---------|
| `js/profile.js` | User profile and listening data |
| `js/profileUI.js` | Profile modal UI handling |

---

## Notes for Implementation

1. **Track Metadata**: Currently using placeholder track names. Real track info would require parsing stream metadata (ICY headers) which is complex and may have CORS issues.

2. **Test Account**: The app auto-creates a test user on first load. No login UI needed.

3. **Data Persistence**: All data in localStorage. Clearing browser data will reset everything.

4. **Time Tracking**: Tracks time from play to pause/stop/switch. If user closes browser, current session is lost (could add beforeunload handler).

5. **History Limit**: Consider limiting history to last 500-1000 entries to prevent localStorage bloat.

---

*Plan created for Opus implementation*
