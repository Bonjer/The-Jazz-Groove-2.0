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
