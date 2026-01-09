const { contextBridge, ipcRenderer } = require('electron');

// Expose storage API to renderer process
contextBridge.exposeInMainWorld('storage', {
  get: async (key, shared = false) => {
    return await ipcRenderer.invoke('storage:get', key);
  },
  set: async (key, value, shared = false) => {
    return await ipcRenderer.invoke('storage:set', key, value);
  },
  delete: async (key, shared = false) => {
    return await ipcRenderer.invoke('storage:delete', key);
  },
  list: async (prefix = '', shared = false) => {
    return await ipcRenderer.invoke('storage:list', prefix);
  }
});

// Expose file dialog API
contextBridge.exposeInMainWorld('electronAPI', {
  openFile: async () => {
    return await ipcRenderer.invoke('dialog:openFile');
  }
});
