const listeners = new Set();
let loadingCount = 0;

function notify() {
  const isVisible = loadingCount > 0;
  for (const listener of listeners) {
    listener(isVisible);
  }
}

export const loadingManager = {
  show() {
    loadingCount++;
    notify();
  },
  hide() {
    loadingCount = Math.max(0, loadingCount - 1);
    notify();
  },
  subscribe(listener) {
    listeners.add(listener);
    // Immediately notify the new listener with the current state
    listener(loadingCount > 0);
    return () => {
      listeners.delete(listener);
    };
  },
  isVisible() {
    return loadingCount > 0;
  },
};