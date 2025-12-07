const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

// Handle creating/removing shortcuts on Windows when installing/uninstalling
if (require('electron-squirrel-startup')) {
  app.quit();
}

let mainWindow;

// Ensure only a single instance runs — focus existing window on second instance
const gotTheLock = app.requestSingleInstanceLock();
console.log('main.js PID:', process.pid, 'argv:', process.argv.slice(1));
if (!gotTheLock) {
  console.log('Another instance already running. Quitting second instance.');
  app.quit();
} else {
  app.on('second-instance', (event, argv, workingDirectory) => {
    console.log('second-instance event received in PID', process.pid, 'argv from second:', argv);
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });
}

// Get user data directory for portable mode
const userDataPath = app.isPackaged 
  ? path.join(path.dirname(app.getPath('exe')), 'FlexAPI-Data')
  : path.join(app.getPath('userData'));

// Ensure data directory exists
if (!fs.existsSync(userDataPath)) {
  fs.mkdirSync(userDataPath, { recursive: true });
}

// Override userData path for truly portable experience
app.setPath('userData', userDataPath);

function createWindow() {
  console.log('createWindow() called in PID', process.pid, 'argv:', process.argv.slice(1));
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1200,
    minHeight: 700,
    title: 'FlexAPI',
    icon: path.join(__dirname, '../assets/icons/logo.png'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
      webSecurity: true,
      enableRemoteModule: false
    },
    backgroundColor: '#f9fafb',
    show: false // Don't show until ready
  });

  // Show window when ready to prevent flickering
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  // Load the app
  if (process.env.VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL);
    // DevTools disabled - debugging window removed
  } else if (process.argv.includes('--dev')) {
    // Fallback for development
    mainWindow.loadURL('http://localhost:5173');
    // DevTools disabled - debugging window removed
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  // Handle window closed
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// App ready
app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Quit when all windows are closed (except on macOS)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// IPC Handlers

// Save collection
ipcMain.handle('save-collection', async (event, collection) => {
  try {
    const collectionsPath = path.join(userDataPath, 'collections');
    if (!fs.existsSync(collectionsPath)) {
      fs.mkdirSync(collectionsPath, { recursive: true });
    }
    
    const filePath = path.join(collectionsPath, `${collection.id}.json`);
    fs.writeFileSync(filePath, JSON.stringify(collection, null, 2));
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Load collections
ipcMain.handle('load-collections', async () => {
  try {
    const collectionsPath = path.join(userDataPath, 'collections');
    if (!fs.existsSync(collectionsPath)) {
      return [];
    }
    
    const files = fs.readdirSync(collectionsPath);
    const collections = files
      .filter(file => file.endsWith('.json'))
      .map(file => {
        const content = fs.readFileSync(path.join(collectionsPath, file), 'utf8');
        return JSON.parse(content);
      });
    
    return collections;
  } catch (error) {
    console.error('Error loading collections:', error);
    return [];
  }
});

// Save environment
ipcMain.handle('save-environment', async (event, environment) => {
  try {
    const envsPath = path.join(userDataPath, 'environments');
    if (!fs.existsSync(envsPath)) {
      fs.mkdirSync(envsPath, { recursive: true });
    }
    
    const filePath = path.join(envsPath, `${environment.id}.json`);
    fs.writeFileSync(filePath, JSON.stringify(environment, null, 2));
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Load environments
ipcMain.handle('load-environments', async () => {
  try {
    const envsPath = path.join(userDataPath, 'environments');
    if (!fs.existsSync(envsPath)) {
      return [];
    }
    
    const files = fs.readdirSync(envsPath);
    const environments = files
      .filter(file => file.endsWith('.json'))
      .map(file => {
        const content = fs.readFileSync(path.join(envsPath, file), 'utf8');
        return JSON.parse(content);
      });
    
    return environments;
  } catch (error) {
    console.error('Error loading environments:', error);
    return [];
  }
});

// Import file dialog
ipcMain.handle('open-file-dialog', async (event, options) => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openFile'],
    filters: options.filters || [
      { name: 'JSON Files', extensions: ['json'] },
      { name: 'All Files', extensions: ['*'] }
    ]
  });
  
  if (result.canceled) {
    return null;
  }
  
  try {
    const content = fs.readFileSync(result.filePaths[0], 'utf8');
    return {
      path: result.filePaths[0],
      content: content
    };
  } catch (error) {
    return { error: error.message };
  }
});

// Export file dialog
ipcMain.handle('save-file-dialog', async (event, options) => {
  const result = await dialog.showSaveDialog(mainWindow, {
    defaultPath: options.defaultPath || 'export.json',
    filters: options.filters || [
      { name: 'JSON Files', extensions: ['json'] },
      { name: 'All Files', extensions: ['*'] }
    ]
  });
  
  if (result.canceled) {
    return null;
  }
  
  try {
    fs.writeFileSync(result.filePath, options.content);
    return { success: true, path: result.filePath };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Get user data path
ipcMain.handle('get-user-data-path', () => {
  return userDataPath;
});

// ===== Theme Persistence =====
ipcMain.handle('get-theme', async () => {
  try {
    const themePath = path.join(userDataPath, 'theme.json');
    if (!fs.existsSync(themePath)) {
      return 'light'; // default
    }
    const data = JSON.parse(fs.readFileSync(themePath, 'utf8'));
    return data.theme || 'light';
  } catch (e) {
    console.warn('Error reading theme:', e);
    return 'light';
  }
});

ipcMain.handle('set-theme', async (event, theme) => {
  try {
    const themePath = path.join(userDataPath, 'theme.json');
    fs.writeFileSync(themePath, JSON.stringify({ theme }, null, 2));
    return { success: true };
  } catch (e) {
    console.warn('Error saving theme:', e);
    return { success: false };
  }
});

// ===== History Persistence =====
ipcMain.handle('get-history', async () => {
  try {
    const historyPath = path.join(userDataPath, 'history.json');
    if (!fs.existsSync(historyPath)) {
      return [];
    }
    const data = JSON.parse(fs.readFileSync(historyPath, 'utf8'));
    return data.history || [];
  } catch (e) {
    console.warn('Error reading history:', e);
    return [];
  }
});

ipcMain.handle('set-history', async (event, historyList) => {
  try {
    const historyPath = path.join(userDataPath, 'history.json');
    // keep only last 500
    const truncated = historyList.slice(0, 500);
    fs.writeFileSync(historyPath, JSON.stringify({ history: truncated }, null, 2));
    return { success: true };
  } catch (e) {
    console.warn('Error saving history:', e);
    return { success: false };
  }
});
