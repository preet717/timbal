/**
 * Safe localStorage wrapper. Works in private mode / sandboxes / Node (tests),
 * where storage may be missing or throw.
 *
 * NOTE: keys are unchanged from earlier versions of the site so returning
 * visitors keep their saved progress.
 */
export const KEYS = {
  theme: 'timbal_theme',
  dod: 'timbal_dod_v1',
  jobs: 'timbal_jobs_v1',
  timetable: 'timbal_timetable_mode',
  pyChecks: 'timbal_py_checks_v1',
  leftCollapsed: 'timbal_left_collapsed',
  rightCollapsed: 'timbal_right_collapsed',
  navGroups: 'timbal_nav_groups_v1',
};

function store() {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch (_) {
    return null; // access denied (e.g. blocked cookies)
  }
}

export function readRaw(key, fallback = null) {
  try {
    const v = store()?.getItem(key);
    return v ?? fallback;
  } catch (_) {
    return fallback;
  }
}

export function writeRaw(key, value) {
  try {
    store()?.setItem(key, value);
  } catch (_) {
    /* quota exceeded or storage blocked — ignore */
  }
}

export function read(key, fallback) {
  try {
    const raw = store()?.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (_) {
    return fallback;
  }
}

export function write(key, value) {
  writeRaw(key, JSON.stringify(value));
}
