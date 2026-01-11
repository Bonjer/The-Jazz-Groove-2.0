/**
 * Audio player module
 * Handles HTML5 Audio playback with error recovery and listening tracking
 */

import { getChannel } from './channels.js';
import * as storage from './storage.js';
import * as profile from './profile.js';

let audio = null;
let currentChannelId = null;
let isPlaying = false;
let retryCount = 0;
const MAX_RETRIES = 3;
const RETRY_DELAY = 2000;

// Placeholder track info per channel (since we don't have real stream metadata)
const CHANNEL_TRACKS = {
  mix1: { track: 'Laid-Back Jazz Mix', artist: 'The Jazz Groove' },
  mix2: { track: 'Instrumental Jazz Mix', artist: 'The Jazz Groove' },
  dreams: { track: 'Peaceful Dreams', artist: 'The Jazz Groove' },
  gems: { track: 'Vocal Standards', artist: 'The Jazz Groove' },
  smooth: { track: 'Smooth Jazz Blend', artist: 'The Jazz Groove' }
};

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

    // Start tracking listening time
    if (currentChannelId) {
      const trackInfo = CHANNEL_TRACKS[currentChannelId] || { track: 'Jazz Stream', artist: 'The Jazz Groove' };
      profile.startListening(currentChannelId, trackInfo.track, trackInfo.artist);
    }

    onStateChange({ isPlaying: true, channelId: currentChannelId });
  });

  audio.addEventListener('pause', () => {
    isPlaying = false;

    // End tracking listening time
    profile.endListening();

    onStateChange({ isPlaying: false, channelId: currentChannelId });
  });

  audio.addEventListener('error', handleError);

  audio.addEventListener('waiting', () => {
    onStateChange({ isBuffering: true });
  });

  audio.addEventListener('canplay', () => {
    onStateChange({ isBuffering: false });
  });

  // Handle page unload - save listening progress
  window.addEventListener('beforeunload', () => {
    if (isPlaying) {
      profile.endListening();
    }
  });

  // Handle visibility change - pause tracking when hidden (optional)
  document.addEventListener('visibilitychange', () => {
    // Keep playing in background, but ensure we save state
    if (document.hidden && isPlaying) {
      profile.save();
    }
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

  // End tracking on error
  profile.endListening();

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

  // End tracking for previous channel
  if (isPlaying && currentChannelId !== channelId) {
    profile.endListening();
  }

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
  // End tracking
  profile.endListening();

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

export function getCurrentTrackInfo() {
  if (!currentChannelId) return null;
  return CHANNEL_TRACKS[currentChannelId] || { track: 'Jazz Stream', artist: 'The Jazz Groove' };
}
