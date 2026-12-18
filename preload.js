const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  toggleAlwaysOnTop: (shouldBeOnTop) => ipcRenderer.invoke('toggle-always-on-top', shouldBeOnTop),
  sendNotification: (title, body) => ipcRenderer.invoke('send-notification', { title, body }),
  resizeWindow: (width, height) => ipcRenderer.invoke('resize-window', { width, height }),
  closeWindow: () => ipcRenderer.invoke('close-window'),
  minimizeWindow: () => ipcRenderer.invoke('minimize-window')
});
