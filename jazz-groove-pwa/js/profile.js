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
  if (!currentProfile) init();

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
  if (!currentProfile) return 0;

  const session = currentProfile.currentSession;
  if (!session.startTime) return 0;

  const duration = Math.floor((Date.now() - session.startTime) / 1000); // seconds

  // Only record if listened for at least 1 second
  if (duration >= 1) {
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

    // Limit history to 500 entries
    if (currentProfile.listeningHistory.length > 500) {
      currentProfile.listeningHistory = currentProfile.listeningHistory.slice(-500);
    }
  }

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
  if (!currentProfile) return;

  // End current track, start new one with same channel
  const channel = currentProfile.currentSession.channel;
  if (channel && currentProfile.currentSession.startTime) {
    endListening();
    startListening(channel, trackName, artistName);
  }
}

export function getTotalListeningTime() {
  if (!currentProfile) return 0;
  return currentProfile.totalListeningTime;
}

export function getListeningHistory() {
  if (!currentProfile) return [];
  return currentProfile.listeningHistory;
}

export function formatDuration(seconds) {
  if (seconds === null || seconds === undefined) return '0s';

  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hrs > 0) {
    return `${hrs}h ${mins}m`;
  } else if (mins > 0) {
    return `${mins}m ${secs}s`;
  }
  return `${secs}s`;
}

export function clearHistory() {
  if (!currentProfile) return;

  currentProfile.listeningHistory = [];
  currentProfile.totalListeningTime = 0;
  save();
}

export function getCurrentSession() {
  return currentProfile?.currentSession || null;
}

export function isListening() {
  return currentProfile?.currentSession?.startTime !== null;
}
