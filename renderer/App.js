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
const react_1 = __importStar(require("react"));
const OnboardingWizard_1 = __importDefault(require("./pages/OnboardingWizard"));
const Dashboard_1 = __importDefault(require("./pages/Dashboard"));
const ScenarioRunner_1 = __importDefault(require("./pages/ScenarioRunner"));
const IntakeForm_1 = __importDefault(require("./pages/IntakeForm"));
require("./styles/App.css");
const App = () => {
    const [appState, setAppState] = (0, react_1.useState)('onboarding');
    const [ethicsAccepted, setEthicsAccepted] = (0, react_1.useState)(false);
    const [intakeCompleted, setIntakeCompleted] = (0, react_1.useState)(false);
    const [currentScenario, setCurrentScenario] = (0, react_1.useState)(null);
    const [userProgress, setUserProgress] = (0, react_1.useState)({
        xp: 0,
        level: 1,
        streak: 0,
        lastActive: null,
        completedScenarios: [],
        badges: []
    });
    (0, react_1.useEffect)(() => {
        // Load saved state on mount
        loadAppState();
    }, []);
    const loadAppState = async () => {
        try {
            // Check if ethics already accepted
            const savedEthics = await window.electronAPI.store.get('ethics.accepted');
            if (savedEthics) {
                setEthicsAccepted(true);
            }
            // Check if intake completed
            const savedIntake = await window.electronAPI.store.get('intake.completed');
            if (savedIntake) {
                setIntakeCompleted(true);
            }
            // Load user progress
            const progressResult = await window.electronAPI.user.getProgress();
            if (progressResult.success) {
                setUserProgress(progressResult.data);
            }
            // Determine initial state
            if (savedEthics && savedIntake) {
                setAppState('dashboard');
            }
            else if (savedEthics) {
                setAppState('intake');
            }
            else {
                setAppState('onboarding');
            }
        }
        catch (error) {
            console.error('Error loading app state:', error);
        }
    };
    const handleEthicsAccepted = async () => {
        await window.electronAPI.store.set('ethics.accepted', true);
        setEthicsAccepted(true);
        setAppState('intake');
    };
    const handleIntakeCompleted = async (intakeData) => {
        try {
            // Generate learning plan
            const planResult = await window.electronAPI.autopilot.generatePlan(intakeData);
            if (planResult.success) {
                await window.electronAPI.store.set('intake.completed', true);
                await window.electronAPI.store.set('intake.data', intakeData);
                await window.electronAPI.store.set('learning.plan', planResult.data);
                setIntakeCompleted(true);
                setAppState('dashboard');
            }
        }
        catch (error) {
            console.error('Error completing intake:', error);
        }
    };
    const handleStartScenario = (scenarioId) => {
        setCurrentScenario(scenarioId);
        setAppState('scenario');
    };
    const handleScenarioComplete = async (scenarioId, earnedXP) => {
        try {
            // Update progress
            const xpResult = await window.electronAPI.user.addXP(earnedXP, `Completed scenario: ${scenarioId}`);
            if (xpResult.success) {
                setUserProgress(xpResult.data.progress);
                // Mark scenario as completed
                const updatedCompletedScenarios = [...userProgress.completedScenarios, scenarioId];
                await window.electronAPI.user.updateProgress({
                    completedScenarios: updatedCompletedScenarios
                });
            }
            setCurrentScenario(null);
            setAppState('dashboard');
        }
        catch (error) {
            console.error('Error completing scenario:', error);
        }
    };
    const handleBackToDashboard = () => {
        setCurrentScenario(null);
        setAppState('dashboard');
    };
    return (react_1.default.createElement("div", { className: "app-container" },
        appState === 'onboarding' && (react_1.default.createElement(OnboardingWizard_1.default, { onComplete: handleEthicsAccepted })),
        appState === 'intake' && (react_1.default.createElement(IntakeForm_1.default, { onComplete: handleIntakeCompleted })),
        appState === 'dashboard' && (react_1.default.createElement(Dashboard_1.default, { userProgress: userProgress, onStartScenario: handleStartScenario })),
        appState === 'scenario' && currentScenario && (react_1.default.createElement(ScenarioRunner_1.default, { scenarioId: currentScenario, onComplete: handleScenarioComplete, onBack: handleBackToDashboard }))));
};
exports.default = App;
