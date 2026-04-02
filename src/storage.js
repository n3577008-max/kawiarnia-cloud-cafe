window.storage = {
  get: async (key) => {
    const val = localStorage.getItem(key);
    return val ? { key, value: val } : null;
  },
  set: async (key, value) => {
    localStorage.setItem(key, value);
    return { key, value };
  },
  delete: async (key) => {
    localStorage.removeItem(key);
    return { key, deleted: true };
  },
};
