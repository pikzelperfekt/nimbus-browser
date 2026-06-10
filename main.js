// NimbusNet — native macOS browser shell.
// Loads the hosted standalone NimbusNet browser (same-origin with the backend,
// so accounts, the .nim registry, and shared sites all just work).
const { app, BrowserWindow, shell, Menu } = require('electron');
const path = require('path');

const NIMBUSNET_URL = 'https://lumistead.pages.dev/apps/nimbus-os/nimbusnet';

let win = null;

function createWindow() {
  win = new BrowserWindow({
    width: 1040,
    height: 720,
    minWidth: 460,
    minHeight: 360,
    title: 'NimbusNet',
    titleBarStyle: 'hiddenInset',     // native traffic lights overlaid on our chrome
    backgroundColor: '#0f1226',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadURL(NIMBUSNET_URL);

  // links that open a new window (target=_blank) go to the system browser
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });

  win.on('closed', () => { win = null; });
}

// A minimal native menu with the browser basics (⌘L focus address bar, etc.)
function buildMenu() {
  const isMac = process.platform === 'darwin';
  const template = [
    ...(isMac ? [{ role: 'appMenu' }] : []),
    {
      label: 'View',
      submenu: [
        { label: 'NimbusNet Home', accelerator: 'CmdOrCtrl+Shift+H', click: () => win && win.loadURL(NIMBUSNET_URL) },
        { role: 'reload' },
        { type: 'separator' },
        { role: 'togglefullscreen' }
      ]
    },
    { role: 'windowMenu' }
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

app.whenReady().then(() => {
  // dev dock icon (packaged builds use build/icon.icns from the bundle)
  if (process.platform === 'darwin' && app.dock) {
    try { app.dock.setIcon(path.join(__dirname, 'build', 'icon-1024.png')); } catch (e) {}
  }
  buildMenu();
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});

app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
