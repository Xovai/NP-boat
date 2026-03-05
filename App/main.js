// main.js
const { app, BrowserWindow, dialog, ipcMain, session } = require('electron');
const path = require('path');
const prompt = require('electron-prompt');

let win;
let isAdminUnlocked = false;

function createWindow() {
  win = new BrowserWindow({
    width: 1920,
    height: 1080,
    fullscreen: true,
    resizable: false,
    minimizable: false,
    maximizable: false,
    frame: false,
    icon: path.join(__dirname, 'Logo', 'Xovai Logo.png'),
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  // Auto-allow geolocation
  session.defaultSession.setPermissionRequestHandler((webContents, permission, callback) => {
    if (permission === 'geolocation') {
      console.log('Geolocation permission requested — granting.');
      callback(true);
    } else {
      callback(false);
    }
  });

  // ✅ Required in newer Electron versions
  session.defaultSession.setPermissionCheckHandler((webContents, permission) => {
    if (permission === 'geolocation') return true;
    return false;
  });

  // Load login page
  win.loadFile(path.join(__dirname, 'Login', 'login.html'));
  win.setMenu(null);

  // ✅ Zoom out screen to fit everything
  win.webContents.on('did-finish-load', () => {
    win.webContents.setZoomFactor(0.85); // 85% zoom level
  });

  // Prevent window close unless admin unlocks
  win.on('close', (e) => {
    if (!isAdminUnlocked) {
      e.preventDefault();
      dialog.showMessageBox(win, {
        type: 'warning',
        title: 'Restricted',
        message: 'You must enter the admin password to exit.'
      });
    }
  });
}

// Create window when app is ready
app.whenReady().then(createWindow);

// Handle app close on non-macOS
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// Re-create window when activated (macOS)
app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

// Admin exit handler using electron-prompt
ipcMain.handle('unlock-app', async () => {
  try {
    const result = await prompt({
      title: 'Admin Password',
      label: 'Enter admin password:',
      inputAttrs: { type: 'password' },
      type: 'input',
      alwaysOnTop: true,
      parent: win
    });

    if (result === 'HI') { // ✅ Change your admin password here
      isAdminUnlocked = true;
      app.quit();
    } else if (result !== null) {
      dialog.showMessageBox(win, {
        type: 'error',
        title: 'Access Denied',
        message: 'Incorrect admin password.'
      });
    }
  } catch (err) {
    console.error(err);
  }
});

// ❌ Removed updateClock() since it belongs to the renderer process
// If you want a live clock, handle it in your front-end HTML/JS.
