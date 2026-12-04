const READY_EVENT = "ng:ready";

export function isReady() {
  return typeof document !== "undefined" && document.documentElement.dataset.ready === "1";
}

export function markReady() {
  document.documentElement.dataset.ready = "1";
  window.dispatchEvent(new Event(READY_EVENT));
}

export function onReady(fn: () => void) {
  if (isReady()) {
    fn();
    return () => {};
  }
  window.addEventListener(READY_EVENT, fn, { once: true });
  return () => window.removeEventListener(READY_EVENT, fn);
}

const EXIT_EVENT = "ng:exit";

export function markExit() {
  window.dispatchEvent(new Event(EXIT_EVENT));
}

export function onExit(fn: () => void) {
  if (isReady()) return () => {};
  window.addEventListener(EXIT_EVENT, fn, { once: true });
  return () => window.removeEventListener(EXIT_EVENT, fn);
}
