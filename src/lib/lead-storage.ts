const STORAGE_KEY = "rs-lead-capture-v1";

type LeadState = {
  dismissedAt?: number;
  submittedAt?: number;
};

function read(): LeadState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as LeadState) : {};
  } catch {
    return {};
  }
}

function write(state: LeadState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage unavailable (private mode etc.) — the popup simply behaves session-only.
  }
}

/** Mark that the visitor closed the popup without submitting. */
export function markLeadDismissed() {
  const state = read();
  if (!state.submittedAt) write({ ...state, dismissedAt: Date.now() });
}

/** Mark that the visitor submitted a lead (from any form on the site). */
export function markLeadSubmitted() {
  write({ ...read(), submittedAt: Date.now() });
}

export function hasLeadSubmitted() {
  return Boolean(read().submittedAt);
}

/**
 * Auto-show the popup only for first-time visitors: never after a submission
 * or a dismissal, and never when the URL already targets a section (e.g. an
 * ad deep-link to #contact).
 */
export function shouldAutoShowLead() {
  const state = read();
  if (state.submittedAt || state.dismissedAt) return false;
  if (window.location.hash) return false;
  return true;
}
