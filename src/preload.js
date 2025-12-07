const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // Collection operations
  saveCollection: (collection) => ipcRenderer.invoke('save-collection', collection),
  loadCollections: () => ipcRenderer.invoke('load-collections'),
  
  // Environment operations
  saveEnvironment: (environment) => ipcRenderer.invoke('save-environment', environment),
  loadEnvironments: () => ipcRenderer.invoke('load-environments'),
  
  // File dialogs
  openFileDialog: (options) => ipcRenderer.invoke('open-file-dialog', options),
  saveFileDialog: (options) => ipcRenderer.invoke('save-file-dialog', options),
  
  // System info
  getUserDataPath: () => ipcRenderer.invoke('get-user-data-path'),
  
  // Theme persistence
  getTheme: () => ipcRenderer.invoke('get-theme'),
  setTheme: (theme) => ipcRenderer.invoke('set-theme', theme),
  
  // History persistence
  getHistory: () => ipcRenderer.invoke('get-history'),
  setHistory: (historyList) => ipcRenderer.invoke('set-history', historyList),
  
  // Platform detection
  platform: process.platform,
  isPackaged: process.env.NODE_ENV === 'production'
});

// Expose a simple API check
contextBridge.exposeInMainWorld('versions', {
  node: () => process.versions.node,
  chrome: () => process.versions.chrome,
  electron: () => process.versions.electron
});
