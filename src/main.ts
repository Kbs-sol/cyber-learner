import { app, BrowserWindow, ipcMain } from 'electron';
import * as path from 'path';
import Store from 'electron-store';
import { AutopilotEngine } from './backend/autopilot';
import { ValidatorEngine } from './backend/validator';
import { ScenarioManager } from './backend/scenario-manager';

const store: any = new Store();
const autopilot = new AutopilotEngine(store);
const validator = new ValidatorEngine();
const scenarioManager = new ScenarioManager();

let mainWindow: BrowserWindow | null = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1024,
    minHeight: 768,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    },
    backgroundColor: '#0a0e1a',
    titleBarStyle: 'hiddenInset',
    frame: true
  });

  // Load the index.html
  mainWindow.loadFile(path.join(__dirname, '../public/index.html'));

  // Open DevTools in development
  if (process.env.NODE_ENV === 'development') {
    mainWindow.webContents.openDevTools();
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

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

// IPC Handlers
ipcMain.handle('store:get', (_event, key: string) => {
  return store.get(key);
});

ipcMain.handle('store:set', (_event, key: string, value: any) => {
  store.set(key, value);
  return true;
});

ipcMain.handle('store:delete', (_event, key: string) => {
  store.delete(key);
  return true;
});

ipcMain.handle('autopilot:generate', async (_event, intakeData: any) => {
  try {
    const plan = await autopilot.generateLearningPlan(intakeData);
    return { success: true, data: plan };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('validator:check', async (_event, artifactData: any, rubric: any) => {
  try {
    const result = await validator.validate(artifactData, rubric);
    return { success: true, data: result };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('scenarios:get-all', async () => {
  try {
    const scenarios = await scenarioManager.getAllScenarios();
    return { success: true, data: scenarios };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('scenarios:get-by-id', async (_event, scenarioId: string) => {
  try {
    const scenario = await scenarioManager.getScenarioById(scenarioId);
    return { success: true, data: scenario };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('scenario:validate-command', async (_event, scenarioId: string, command: string, step: number) => {
  try {
    const result = await scenarioManager.validateCommand(scenarioId, command, step);
    return { success: true, data: result };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('user:get-progress', async () => {
  try {
    const progress = store.get('user.progress', {
      xp: 0,
      level: 1,
      streak: 0,
      lastActive: null,
      completedScenarios: [],
      badges: []
    });
    return { success: true, data: progress };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('user:update-progress', async (_event, progressUpdate: any) => {
  try {
    const currentProgress = store.get('user.progress', {
      xp: 0,
      level: 1,
      streak: 0,
      lastActive: null,
      completedScenarios: [],
      badges: []
    });
    
    const updatedProgress = { ...currentProgress, ...progressUpdate };
    store.set('user.progress', updatedProgress);
    
    return { success: true, data: updatedProgress };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('user:add-xp', async (_event, xpAmount: number, reason: string) => {
  try {
    const progress: any = store.get('user.progress', {
      xp: 0,
      level: 1,
      streak: 0,
      lastActive: null,
      completedScenarios: [],
      badges: []
    });
    
    progress.xp += xpAmount;
    
    // Level up calculation (100 XP per level)
    const newLevel = Math.floor(progress.xp / 100) + 1;
    const leveledUp = newLevel > progress.level;
    progress.level = newLevel;
    
    store.set('user.progress', progress);
    
    return { 
      success: true, 
      data: { 
        progress, 
        leveledUp, 
        xpGained: xpAmount,
        reason 
      } 
    };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
});
