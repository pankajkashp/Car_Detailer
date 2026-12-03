export const READY_EVENT = "ng:ready";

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
