// SECURITY WARNING: localStorage is not encrypted and is accessible to any
// JavaScript running on the same origin. Sensitive data (mnemonics, keys) stored
// here can be exfiltrated by XSS or malicious browser extensions. The native app
// uses EncryptedStorage which is significantly safer. Consider migrating to the
// Web Crypto API with IndexedDB for the web build.
const storage = {
  getItem: async key => JSON.parse(window.localStorage.getItem(key)),
  setItem: async (key, value) =>
    window.localStorage.setItem(key, JSON.stringify(value)),
  removeItem: async key => window.localStorage.removeItem(key),
  clear: async () => window.localStorage.clear(),
};

export default storage;
