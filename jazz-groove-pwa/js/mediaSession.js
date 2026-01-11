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
      { src: channel.artwork || 'icons/icon-192.svg', sizes: '192x192', type: 'image/svg+xml' },
      { src: channel.artwork || 'icons/icon-512.svg', sizes: '512x512', type: 'image/svg+xml' }
    ]
  });
}

export function setPlaybackState(state) {
  if (!('mediaSession' in navigator)) return;
  navigator.mediaSession.playbackState = state; // 'playing', 'paused', 'none'
}
