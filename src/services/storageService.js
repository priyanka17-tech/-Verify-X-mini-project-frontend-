import { SEED_DOCUMENTS, SEED_NOTIFICATIONS, SEED_USERS } from './demoData';

/**
 * LocalStorage Demo Persistence Layer.
 * Clearly separated from future secure server-side API & object storage.
 */
const KEYS = {
  USERS: 'verifyx_demo_users_v1',
  DOCS: 'verifyx_demo_docs_v1',
  NOTIFICATIONS: 'verifyx_demo_notifications_v1',
  SESSION: 'verifyx_demo_session_v1',
};

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function initializeDemoStorage() {
  if (!localStorage.getItem(KEYS.USERS)) {
    writeJson(KEYS.USERS, SEED_USERS);
  }
  if (!localStorage.getItem(KEYS.DOCS)) {
    writeJson(KEYS.DOCS, SEED_DOCUMENTS);
  }
  if (!localStorage.getItem(KEYS.NOTIFICATIONS)) {
    writeJson(KEYS.NOTIFICATIONS, SEED_NOTIFICATIONS);
  }
}

export const storageService = {
  getUsers() {
    initializeDemoStorage();
    return readJson(KEYS.USERS, SEED_USERS);
  },
  saveUsers(users) {
    return writeJson(KEYS.USERS, users);
  },
  getDocuments() {
    initializeDemoStorage();
    return readJson(KEYS.DOCS, SEED_DOCUMENTS);
  },
  saveDocuments(docs) {
    return writeJson(KEYS.DOCS, docs);
  },
  getNotifications() {
    initializeDemoStorage();
    return readJson(KEYS.NOTIFICATIONS, SEED_NOTIFICATIONS);
  },
  saveNotifications(notifications) {
    return writeJson(KEYS.NOTIFICATIONS, notifications);
  },
  getSession() {
    return readJson(KEYS.SESSION, null);
  },
  saveSession(user) {
    if (!user) {
      localStorage.removeItem(KEYS.SESSION);
      return true;
    }
    const { password: _omitted, ...safeUser } = user;
    return writeJson(KEYS.SESSION, safeUser);
  },
};
