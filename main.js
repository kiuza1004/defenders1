const { app, BrowserWindow, Menu, dialog, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

function createWindow() {
  Menu.setApplicationMenu(null);

  const mainWindow = new BrowserWindow({
    width: 1280,
    height: 720,
    useContentSize: true,
    resizable: false,
    maximizable: false,
    fullscreenable: false,
    autoHideMenuBar: true,
    backgroundColor: '#0f141e',
    title: 'Defenders 1 - 파티 육성 라인 디펜스 RPG',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  mainWindow.setMenuBarVisibility(false);
  mainWindow.loadFile(path.join(__dirname, 'index.html'));
}

ipcMain.handle('save-png-file', async (event, payload) => {
  try {
    const win = BrowserWindow.fromWebContents(event.sender);
    const rawName = payload && payload.defaultFileName ? String(payload.defaultFileName) : 'character.png';
    const baseName = path.basename(rawName).replace(/[<>:"/\\|?*]/g, '_');
    const safeName = baseName.toLowerCase().endsWith('.png') ? baseName : `${baseName}.png`;

    let defaultDir = app.getPath('downloads');
    try {
      defaultDir = app.getPath('pictures');
    } catch (_) {}

    const result = await dialog.showSaveDialog(win, {
      title: '캐릭터 그림 파일 저장 (.png)',
      defaultPath: path.join(defaultDir, safeName),
      filters: [{ name: 'PNG 그림 파일 (*.png)', extensions: ['png'] }]
    });

    if (result.canceled || !result.filePath) {
      return { canceled: true };
    }

    const rawData = payload && payload.base64Data ? String(payload.base64Data) : '';
    const cleanBase64 = rawData.replace(/^data:image\/png;base64,/i, '');
    const buffer = Buffer.from(cleanBase64, 'base64');
    await fs.promises.writeFile(result.filePath, buffer);
    return { canceled: false, filePath: result.filePath };
  } catch (err) {
    return { canceled: false, error: err && err.message ? err.message : '파일 저장 실패' };
  }
});

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
