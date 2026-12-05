const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('defendersDesktop', {
  savePngFile: (defaultFileName, base64Data) =>
    ipcRenderer.invoke('save-png-file', { defaultFileName, base64Data })
});
