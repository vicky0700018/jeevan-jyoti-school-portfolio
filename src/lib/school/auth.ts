// Demo-only sign-in: these credentials ship in the browser bundle and protect nothing.
export const DEMO_USERNAME = "admin";
export const DEMO_PASSWORD = "School@123";
export const SESSION_KEY = "jjgs-admin-session";

export type LoginResult = { ok: true } | { ok: false; error: string };

export function checkLogin(username: string, password: string): LoginResult {
  if (!username.trim()) return { ok: false, error: "Please enter the username." };
  if (!password) return { ok: false, error: "Please enter the password." };
  if (username.trim() !== DEMO_USERNAME || password !== DEMO_PASSWORD) {
    return { ok: false, error: "Incorrect username or password." };
  }
  return { ok: true };
}

export function hasSession(): boolean {
  try {
    return window.localStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}
export function startSession() {
  try {
    window.localStorage.setItem(SESSION_KEY, "1");
  } catch {
    /* storage unavailable: session lasts for this page only */
  }
}
export function endSession() {
  try {
    window.localStorage.removeItem(SESSION_KEY);
  } catch {
    /* nothing to clear */
  }
}
