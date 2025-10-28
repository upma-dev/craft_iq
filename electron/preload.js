const { contextBridge, ipcRenderer } = require("electron");

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld("electronAPI", {
  // Window controls
  minimizeWindow: () => ipcRenderer.invoke("minimize-window"),
  maximizeWindow: () => ipcRenderer.invoke("maximize-window"),
  closeWindow: () => ipcRenderer.invoke("close-window"),

  // App info
  getAppVersion: () => ipcRenderer.invoke("get-app-version"),

  // Platform info
  platform: process.platform,

  // Development mode
  isDev: process.env.NODE_ENV === "development",
});
