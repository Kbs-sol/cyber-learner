"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
// Expose protected methods that allow the renderer process to use ipcRenderer
electron_1.contextBridge.exposeInMainWorld('electronAPI', {
    // Store operations
    store: {
        get: (key) => electron_1.ipcRenderer.invoke('store:get', key),
        set: (key, value) => electron_1.ipcRenderer.invoke('store:set', key, value),
        delete: (key) => electron_1.ipcRenderer.invoke('store:delete', key)
    },
    // Autopilot operations
    autopilot: {
        generatePlan: (intakeData) => electron_1.ipcRenderer.invoke('autopilot:generate', intakeData)
    },
    // Validator operations
    validator: {
        check: (artifactData, rubric) => electron_1.ipcRenderer.invoke('validator:check', artifactData, rubric)
    },
    // Scenario operations
    scenarios: {
        getAll: () => electron_1.ipcRenderer.invoke('scenarios:get-all'),
        getById: (scenarioId) => electron_1.ipcRenderer.invoke('scenarios:get-by-id', scenarioId),
        validateCommand: (scenarioId, command, step) => electron_1.ipcRenderer.invoke('scenario:validate-command', scenarioId, command, step)
    },
    // User progress operations
    user: {
        getProgress: () => electron_1.ipcRenderer.invoke('user:get-progress'),
        updateProgress: (progressUpdate) => electron_1.ipcRenderer.invoke('user:update-progress', progressUpdate),
        addXP: (xpAmount, reason) => electron_1.ipcRenderer.invoke('user:add-xp', xpAmount, reason)
    }
});
