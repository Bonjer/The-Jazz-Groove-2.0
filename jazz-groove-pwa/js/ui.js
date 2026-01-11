/**
 * UI module - handles all DOM interactions
 * Updated for Jazz Groove redesign with hero section and station dropdown
 */

import { getAllChannels, getChannel, getSampleTracks } from './channels.js';
import * as player from './player.js';
import * as sleepTimer from './sleepTimer.js';
import * as storage from './storage.js';

// DOM Elements
let elements = {};
let currentChannelId = 'mix1'; // Default channel

export function init() {
  // Cache DOM elements
  elements = {
    // Hero section
    heroSection: document.getElementById('heroSection'),
    heroBackground: document.getElementById('heroBackground'),
    heroImage: document.getElementById('heroImage'),
    heroTitle: document.getElementById('heroTitle'),
    heroChannel: document.getElementById('heroChannel'),
    heroCredit: document.getElementById('heroCredit'),
    heroSource: document.querySelector('.hero-source'),

    // Recently Played
    recentlyPlayed: document.getElementById('recentlyPlayed'),
    albumCarousel: document.getElementById('albumCarousel'),
    channelBadge: document.getElementById('channelBadge'),

    // Player bar
    playerBar: document.getElementById('playerBar'),
    playerAlbumArt: document.getElementById('playerAlbumArt'),
    playerAlbumImg: document.getElementById('playerAlbumImg'),
    trackName: document.getElementById('trackName'),
    artistName: document.getElementById('artistName'),
    btnPlay: document.getElementById('btnPlay'),
    btnInfo: document.getElementById('btnInfo'),
    btnSkip: document.getElementById('btnSkip'),
    btnSettings: document.getElementById('btnSettings'),
    btnMute: document.getElementById('btnMute'),
    btnShare: document.getElementById('btnShare'),

    // Station selector
    stationSelector: document.getElementById('stationSelector'),
    selectorValue: document.getElementById('selectorValue'),
    stationDropdown: document.getElementById('stationDropdown'),

    // Modals
    sleepModal: document.getElementById('sleepModal'),
    timerOptions: document.getElementById('timerOptions'),
    timerStatus: document.getElementById('timerStatus'),
    closeSleepModal: document.getElementById('closeSleepModal'),

    // Visualizer
    visualizer: document.getElementById('visualizer')
  };

  setupEventListeners();
  restoreState();
  renderRecentlyPlayed(currentChannelId);
}

function setupEventListeners() {
  // Play/Pause
  elements.btnPlay.addEventListener('click', () => {
    if (!player.getState().currentChannelId) {
      // Load default channel if none selected
      player.loadChannel(currentChannelId, true);
    } else {
      player.toggle();
    }
  });

  // Skip button (switches to next channel)
  elements.btnSkip.addEventListener('click', () => {
    const channels = getAllChannels();
    const currentIndex = channels.findIndex(c => c.id === currentChannelId);
    const nextIndex = (currentIndex + 1) % channels.length;
    player.loadChannel(channels[nextIndex].id, true);
  });

  // Mute
  elements.btnMute.addEventListener('click', () => {
    const muted = player.mute();
    elements.btnMute.classList.toggle('muted', muted);
  });

  // Station selector dropdown toggle
  elements.stationSelector.addEventListener('click', (e) => {
    e.stopPropagation();
    elements.stationDropdown.classList.toggle('open');
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (!elements.stationDropdown.contains(e.target) && !elements.stationSelector.contains(e.target)) {
      elements.stationDropdown.classList.remove('open');
    }
  });

  // Station option selection
  document.querySelectorAll('.station-option').forEach(option => {
    option.addEventListener('click', () => {
      const channelId = option.dataset.channel;
      player.loadChannel(channelId, true);
      elements.stationDropdown.classList.remove('open');
    });
  });

  // Settings button opens sleep timer
  elements.btnSettings.addEventListener('click', () => {
    elements.sleepModal.classList.add('open');
  });

  // Sleep timer modal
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

  // Share button
  elements.btnShare.addEventListener('click', async () => {
    const channel = getChannel(currentChannelId);
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'The Jazz Groove',
          text: `Listen to ${channel?.name || 'The Jazz Groove'} - Laid-back jazz streaming`,
          url: window.location.href
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      showToast('Link copied to clipboard!');
    }
  });

  // Info button (could show track info modal)
  elements.btnInfo.addEventListener('click', () => {
    const state = player.getState();
    if (state.currentTrack) {
      showToast(`Now Playing: ${state.currentTrack.title} by ${state.currentTrack.artist}`);
    }
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT') return;

    switch (e.code) {
      case 'Space':
        e.preventDefault();
        if (!player.getState().currentChannelId) {
          player.loadChannel(currentChannelId, true);
        } else {
          player.toggle();
        }
        break;
      case 'KeyM':
        player.mute();
        break;
    }
  });
}

function restoreState() {
  // Restore last channel
  const lastChannel = storage.get('lastChannel') || 'gems';
  currentChannelId = lastChannel;
  updateChannelUI(lastChannel);
}

function renderRecentlyPlayed(channelId) {
  const tracks = getSampleTracks(channelId);

  elements.albumCarousel.innerHTML = tracks.map(track => `
    <div class="album-card">
      <div class="album-art">
        <img src="${track.artwork}" alt="${track.album}" loading="lazy" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 120 120%22><rect fill=%22%231a1a24%22 width=%22120%22 height=%22120%22/><circle cx=%2260%22 cy=%2260%22 r=%228%22 fill=%22%23d4a84b%22/></svg>'">
      </div>
      <div class="album-info">
        <span class="album-timestamp">${track.timestamp || ''}</span>
        <span class="album-title">${track.title}</span>
        <span class="album-artist">${track.artist}</span>
      </div>
    </div>
  `).join('');
}

export function updatePlayerState({ isPlaying, channelId, isBuffering, trackInfo }) {
  if (channelId !== undefined) {
    currentChannelId = channelId;
    updateChannelUI(channelId);
    renderRecentlyPlayed(channelId);
  }

  if (isPlaying !== undefined) {
    elements.btnPlay.querySelector('.icon-play').style.display = isPlaying ? 'none' : 'block';
    elements.btnPlay.querySelector('.icon-pause').style.display = isPlaying ? 'block' : 'none';
    elements.btnPlay.setAttribute('aria-label', isPlaying ? 'Pause' : 'Play');
    elements.playerBar.classList.toggle('playing', isPlaying);
  }

  if (isBuffering !== undefined) {
    elements.btnPlay.classList.toggle('buffering', isBuffering);
  }

  if (trackInfo) {
    elements.trackName.textContent = trackInfo.title || 'The Jazz Groove';
    elements.artistName.textContent = trackInfo.artist || '';
  }
}

function updateChannelUI(channelId) {
  const channel = getChannel(channelId);
  if (!channel) return;

  // Update hero section
  elements.heroTitle.textContent = channel.heroTitle || channel.name;
  elements.heroChannel.textContent = channel.name;
  elements.heroCredit.textContent = channel.heroCredit || '';

  // Update hero source attribution
  if (elements.heroSource) {
    elements.heroSource.textContent = channel.heroSource || '';
  }

  // Update hero image with real artist photo
  if (elements.heroImage && channel.heroImage) {
    elements.heroImage.style.opacity = '0';
    elements.heroImage.src = channel.heroImage;
    elements.heroImage.alt = channel.heroArtist || channel.name;
    // Fade in when loaded
    elements.heroImage.onload = () => {
      elements.heroImage.style.opacity = '1';
    };
  }

  // Update channel badge
  elements.channelBadge.textContent = channel.name;

  // Update station selector
  elements.selectorValue.textContent = channel.name;

  // Update player album art with first track's artwork
  const tracks = getSampleTracks(channelId);
  if (elements.playerAlbumImg && tracks.length > 0) {
    elements.playerAlbumImg.src = tracks[0].artwork;
    elements.playerAlbumImg.alt = `${tracks[0].artist} - ${tracks[0].album}`;
  }

  // Update active state in dropdown
  document.querySelectorAll('.station-option').forEach(option => {
    option.classList.toggle('active', option.dataset.channel === channelId);
  });

  // Store as last channel
  storage.set('lastChannel', channelId);
}

export function updateSleepTimer(remaining) {
  if (remaining === null) {
    elements.timerStatus.textContent = '';
    elements.btnSettings.classList.remove('active');
  } else {
    elements.timerStatus.textContent = `Sleep in ${sleepTimer.formatTime(remaining)}`;
    elements.btnSettings.classList.add('active');
  }
}

export function showError(message) {
  showToast(message, 'error');
}

function showToast(message, type = 'info') {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.className = `toast ${type} show`;

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

export function getElements() {
  return elements;
}

export function getCurrentChannelId() {
  return currentChannelId;
}
