import { contextBridge, ipcRenderer } from 'electron';

// Expose protected methods that allow the renderer process to use ipcRenderer
contextBridge.exposeInMainWorld('electronAPI', {
  // Store operations
  store: {
    get: (key: string) => ipcRenderer.invoke('store:get', key),
    set: (key: string, value: any) => ipcRenderer.invoke('store:set', key, value),
    delete: (key: string) => ipcRenderer.invoke('store:delete', key)
  },
  
  // Autopilot operations
  autopilot: {
    generatePlan: (intakeData: any) => ipcRenderer.invoke('autopilot:generate', intakeData)
  },
  
  // Validator operations
  validator: {
    check: (artifactData: any, rubric: any) => ipcRenderer.invoke('validator:check', artifactData, rubric)
  },
  
  // Scenario operations
  scenarios: {
    getAll: () => ipcRenderer.invoke('scenarios:get-all'),
    getById: (scenarioId: string) => ipcRenderer.invoke('scenarios:get-by-id', scenarioId),
    validateCommand: (scenarioId: string, command: string, step: number) => 
      ipcRenderer.invoke('scenario:validate-command', scenarioId, command, step)
  },
  
  // User progress operations
  user: {
    getProgress: () => ipcRenderer.invoke('user:get-progress'),
    updateProgress: (progressUpdate: any) => ipcRenderer.invoke('user:update-progress', progressUpdate),
    addXP: (xpAmount: number, reason: string) => ipcRenderer.invoke('user:add-xp', xpAmount, reason)
  }
});

// Type definitions for TypeScript
export interface ElectronAPI {
  store: {
    get: (key: string) => Promise<any>;
    set: (key: string, value: any) => Promise<boolean>;
    delete: (key: string) => Promise<boolean>;
  };
  autopilot: {
    generatePlan: (intakeData: any) => Promise<any>;
  };
  validator: {
    check: (artifactData: any, rubric: any) => Promise<any>;
  };
  scenarios: {
    getAll: () => Promise<any>;
    getById: (scenarioId: string) => Promise<any>;
    validateCommand: (scenarioId: string, command: string, step: number) => Promise<any>;
  };
  user: {
    getProgress: () => Promise<any>;
    updateProgress: (progressUpdate: any) => Promise<any>;
    addXP: (xpAmount: number, reason: string) => Promise<any>;
  };
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}
