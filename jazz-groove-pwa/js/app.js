/**
 * Main application entry point
 * Initializes all modules and wires them together
 */

import * as player from './player.js';
import * as ui from './ui.js';
import * as sleepTimer from './sleepTimer.js';
import * as mediaSession from './mediaSession.js';
import * as visualizer from './visualizer.js';
import * as profile from './profile.js';
import * as profileUI from './profileUI.js';
import * as router from './router.js';

async function init() {
  // Initialize user profile first (auto-creates test user)
  profile.init();
  console.log('User profile initialized:', profile.getUser().name);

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
          // Update profile display when playback stops
          profileUI.updateProfileDisplay();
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

  // Initialize profile UI
  profileUI.init();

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

  // Initialize SPA router for persistent playback
  router.init();

  console.log('The Jazz Groove PWA initialized');
}

// Start app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
