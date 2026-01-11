/**
 * Profile UI module - handles profile modal interactions
 */

import * as profile from './profile.js';

let elements = {};

export function init() {
  elements = {
    btnProfile: document.getElementById('btnProfile'),
    profileModal: document.getElementById('profileModal'),
    closeProfileModal: document.getElementById('closeProfileModal'),
    userAvatar: document.getElementById('userAvatar'),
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
    if (confirm('Clear all listening history? This cannot be undone.')) {
      profile.clearHistory();
      updateProfileDisplay();
    }
  });

  // Close on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && elements.profileModal.classList.contains('open')) {
      closeProfile();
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

  if (!user) return;

  // Update user info
  elements.userName.textContent = user.name;
  elements.userEmail.textContent = user.email;

  // Update avatar initials
  const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase();
  elements.userAvatar.textContent = initials;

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

  // Show most recent first, limit to 50 for display
  const recentHistory = [...history].reverse().slice(0, 50);

  elements.historyList.innerHTML = recentHistory.map(item => `
    <div class="history-item">
      <div class="track-info">
        <div class="track-name">${escapeHtml(item.trackName)}</div>
        <div class="artist-name">${escapeHtml(item.artistName)}</div>
      </div>
      <div class="track-duration">${profile.formatDuration(item.duration)}</div>
    </div>
  `).join('');
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
