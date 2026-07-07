/**
 * Robust helper to open external URLs. Handles the common failure modes:
 *  - Sandboxed iframes that silently swallow `target="_blank"` clicks
 *  - Popup blockers requiring an explicit user-gesture `window.open`
 *  - Referrer/opener leaks (uses `noopener,noreferrer`)
 *
 * Fallback chain:
 *   1. window.open(url, '_blank')      — preferred (opens a new tab)
 *   2. window.top.location.assign(url) — if popups are fully blocked (e.g. sandboxed iframe)
 *   3. window.location.assign(url)     — last resort (same tab)
 */
export function openExternal(url: string): void {
  try {
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (win) return;
  } catch {
    /* swallow — sandboxed iframes throw */
  }
  try {
    const top = window.top;
    if (top && top !== window.self) {
      top.location.assign(url);
      return;
    }
  } catch {
    /* cross-origin top access blocked — fall through */
  }
  window.location.assign(url);
}

/** Convenience: React onClick handler that opens the URL externally. */
export function openExternalHandler(url: string) {
  return (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Let the user open in a new tab via middle-click / ctrl+click / cmd+click.
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    openExternal(url);
  };
}
