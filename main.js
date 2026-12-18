const { app, BrowserWindow, ipcMain, Notification } = require('electron');
const path = require('path');
const fs = require('fs');

let mainWindow;

// Get user data path for storing window state
const userDataPath = app.getPath('userData');
const windowStateFile = path.join(userDataPath, 'window-state.json');

function loadWindowState() {
  try {
    if (fs.existsSync(windowStateFile)) {
      const data = fs.readFileSync(windowStateFile, 'utf8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.error('Error loading window state:', err);
  }
  return { width: 460, height: 650 };
}

function saveWindowState(width, height) {
  try {
    fs.writeFileSync(windowStateFile, JSON.stringify({ width, height }));
  } catch (err) {
    console.error('Error saving window state:', err);
  }
}

function createWindow() {
  const windowState = loadWindowState();
  
  mainWindow = new BrowserWindow({
    width: windowState.width,
    height: windowState.height,
    minWidth: 220,
    minHeight: 100,
    maxWidth: 460,
    maxHeight: 650,
    frame: false,
    transparent: false,
    alwaysOnTop: true,
    resizable: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  mainWindow.loadFile('index.html');

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
  
  mainWindow.on('close', () => {
    const size = mainWindow.getSize();
    saveWindowState(size[0], size[1]);
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});

// IPC handlers
ipcMain.handle('resize-window', (event, { width, height }) => {
  if (mainWindow) {
    mainWindow.setSize(width, height);
    mainWindow.center();
    return true;
  }
  return false;
});

ipcMain.handle('toggle-always-on-top', (event, shouldBeOnTop) => {
  if (mainWindow) {
    mainWindow.setAlwaysOnTop(shouldBeOnTop);
    return shouldBeOnTop;
  }
  return false;
});

// IPC handler for window close
ipcMain.handle('close-window', () => {
  if (mainWindow) {
    app.quit();
  }
  return true;
});

// IPC handler for window minimize
ipcMain.handle('minimize-window', () => {
  if (mainWindow) {
    mainWindow.minimize();
  }
  return true;
});

ipcMain.handle('send-notification', (event, { title, body }) => {
  if (Notification.isSupported()) {
    new Notification({
      title: title,
      body: body
    }).show();
  }
  return true;
});
