"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
const path = __importStar(require("path"));
const electron_store_1 = __importDefault(require("electron-store"));
const autopilot_1 = require("./backend/autopilot");
const validator_1 = require("./backend/validator");
const scenario_manager_1 = require("./backend/scenario-manager");
const store = new electron_store_1.default();
const autopilot = new autopilot_1.AutopilotEngine(store);
const validator = new validator_1.ValidatorEngine();
const scenarioManager = new scenario_manager_1.ScenarioManager();
let mainWindow = null;
function createWindow() {
    mainWindow = new electron_1.BrowserWindow({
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
electron_1.app.whenReady().then(() => {
    createWindow();
    electron_1.app.on('activate', () => {
        if (electron_1.BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});
electron_1.app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        electron_1.app.quit();
    }
});
// IPC Handlers
electron_1.ipcMain.handle('store:get', (_event, key) => {
    return store.get(key);
});
electron_1.ipcMain.handle('store:set', (_event, key, value) => {
    store.set(key, value);
    return true;
});
electron_1.ipcMain.handle('store:delete', (_event, key) => {
    store.delete(key);
    return true;
});
electron_1.ipcMain.handle('autopilot:generate', async (_event, intakeData) => {
    try {
        const plan = await autopilot.generateLearningPlan(intakeData);
        return { success: true, data: plan };
    }
    catch (error) {
        return { success: false, error: error.message };
    }
});
electron_1.ipcMain.handle('validator:check', async (_event, artifactData, rubric) => {
    try {
        const result = await validator.validate(artifactData, rubric);
        return { success: true, data: result };
    }
    catch (error) {
        return { success: false, error: error.message };
    }
});
electron_1.ipcMain.handle('scenarios:get-all', async () => {
    try {
        const scenarios = await scenarioManager.getAllScenarios();
        return { success: true, data: scenarios };
    }
    catch (error) {
        return { success: false, error: error.message };
    }
});
electron_1.ipcMain.handle('scenarios:get-by-id', async (_event, scenarioId) => {
    try {
        const scenario = await scenarioManager.getScenarioById(scenarioId);
        return { success: true, data: scenario };
    }
    catch (error) {
        return { success: false, error: error.message };
    }
});
electron_1.ipcMain.handle('scenario:validate-command', async (_event, scenarioId, command, step) => {
    try {
        const result = await scenarioManager.validateCommand(scenarioId, command, step);
        return { success: true, data: result };
    }
    catch (error) {
        return { success: false, error: error.message };
    }
});
electron_1.ipcMain.handle('user:get-progress', async () => {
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
    }
    catch (error) {
        return { success: false, error: error.message };
    }
});
electron_1.ipcMain.handle('user:update-progress', async (_event, progressUpdate) => {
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
    }
    catch (error) {
        return { success: false, error: error.message };
    }
});
electron_1.ipcMain.handle('user:add-xp', async (_event, xpAmount, reason) => {
    try {
        const progress = store.get('user.progress', {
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
    }
    catch (error) {
        return { success: false, error: error.message };
    }
});
