const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

let mainWindow;

// Storage for persistent data
const userDataPath = app.getPath('userData');
const storageFile = path.join(userDataPath, 'dashboard-storage.json');

// Initialize storage file if it doesn't exist
function initStorage() {
  if (!fs.existsSync(storageFile)) {
    fs.writeFileSync(storageFile, JSON.stringify({}));
  }
}

// Storage operations
function getStorage(key) {
  try {
    const data = JSON.parse(fs.readFileSync(storageFile, 'utf8'));
    return data[key] || null;
  } catch (error) {
    console.error('Error reading storage:', error);
    return null;
  }
}

function setStorage(key, value) {
  try {
    const data = JSON.parse(fs.readFileSync(storageFile, 'utf8'));
    data[key] = value;
    fs.writeFileSync(storageFile, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing storage:', error);
    return false;
  }
}

function deleteStorage(key) {
  try {
    const data = JSON.parse(fs.readFileSync(storageFile, 'utf8'));
    delete data[key];
    fs.writeFileSync(storageFile, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error('Error deleting from storage:', error);
    return false;
  }
}

function listStorage(prefix) {
  try {
    const data = JSON.parse(fs.readFileSync(storageFile, 'utf8'));
    const keys = Object.keys(data);
    if (prefix) {
      return keys.filter(key => key.startsWith(prefix));
    }
    return keys;
  } catch (error) {
    console.error('Error listing storage:', error);
    return [];
  }
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1600,
    height: 1000,
    minWidth: 1200,
    minHeight: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    },
    backgroundColor: '#0a0e27',
    icon: path.join(__dirname, 'icon.png')
  });

  mainWindow.loadFile('index.html');

  // Open DevTools in development
  // mainWindow.webContents.openDevTools();

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  initStorage();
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

// IPC handlers for storage
ipcMain.handle('storage:get', async (event, key) => {
  const value = getStorage(key);
  if (value !== null) {
    return { key, value, shared: false };
  }
  return null;
});

ipcMain.handle('storage:set', async (event, key, value) => {
  const success = setStorage(key, value);
  if (success) {
    return { key, value, shared: false };
  }
  return null;
});

ipcMain.handle('storage:delete', async (event, key) => {
  const success = deleteStorage(key);
  return { key, deleted: success, shared: false };
});

ipcMain.handle('storage:list', async (event, prefix) => {
  const keys = listStorage(prefix);
  return { keys, prefix, shared: false };
});

// File dialog for CSV upload
ipcMain.handle('dialog:openFile', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openFile'],
    filters: [
      { name: 'CSV Files', extensions: ['csv'] },
      { name: 'All Files', extensions: ['*'] }
    ]
  });

  if (!result.canceled && result.filePaths.length > 0) {
    const filePath = result.filePaths[0];
    const fileContent = fs.readFileSync(filePath, 'utf8');
    return { canceled: false, filePath, fileContent };
  }

  return { canceled: true };
});
