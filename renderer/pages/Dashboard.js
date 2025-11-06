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
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importStar(require("react"));
require("./Dashboard.css");
const Dashboard = ({ userProgress, onStartScenario }) => {
    const [scenarios, setScenarios] = (0, react_1.useState)([]);
    const [selectedCategory, setSelectedCategory] = (0, react_1.useState)('all');
    (0, react_1.useEffect)(() => {
        loadScenarios();
    }, []);
    const loadScenarios = async () => {
        try {
            const result = await window.electronAPI.scenarios.getAll();
            if (result.success) {
                setScenarios(result.data);
            }
        }
        catch (error) {
            console.error('Error loading scenarios:', error);
        }
    };
    const categories = ['all', 'Linux Fundamentals', 'Network Security', 'Web Application Security'];
    const filteredScenarios = selectedCategory === 'all'
        ? scenarios
        : scenarios.filter(s => s.category === selectedCategory);
    const xpForNextLevel = (userProgress.level + 1) * 100;
    const xpProgress = (userProgress.xp % 100) / 100 * 100;
    return (react_1.default.createElement("div", { className: "dashboard-container" },
        react_1.default.createElement("header", { className: "dashboard-header" },
            react_1.default.createElement("div", { className: "header-left" },
                react_1.default.createElement("h1", null, "\uD83D\uDEE1\uFE0F Cyber Trainer"),
                react_1.default.createElement("p", { className: "subtitle" }, "Safe Cybersecurity Learning Platform")),
            react_1.default.createElement("div", { className: "header-right" },
                react_1.default.createElement("div", { className: "user-stats" },
                    react_1.default.createElement("div", { className: "stat-item" },
                        react_1.default.createElement("span", { className: "stat-label" }, "Level"),
                        react_1.default.createElement("span", { className: "stat-value" }, userProgress.level)),
                    react_1.default.createElement("div", { className: "stat-item" },
                        react_1.default.createElement("span", { className: "stat-label" }, "XP"),
                        react_1.default.createElement("span", { className: "stat-value" }, userProgress.xp)),
                    react_1.default.createElement("div", { className: "stat-item" },
                        react_1.default.createElement("span", { className: "stat-label" }, "Streak"),
                        react_1.default.createElement("span", { className: "stat-value" },
                            userProgress.streak,
                            " \uD83D\uDD25"))))),
        react_1.default.createElement("div", { className: "dashboard-content" },
            react_1.default.createElement("div", { className: "progress-section" },
                react_1.default.createElement("div", { className: "progress-card" },
                    react_1.default.createElement("div", { className: "progress-header" },
                        react_1.default.createElement("h3", null, "Your Progress"),
                        react_1.default.createElement("span", { className: "level-badge" },
                            "Level ",
                            userProgress.level)),
                    react_1.default.createElement("div", { className: "xp-progress" },
                        react_1.default.createElement("div", { className: "progress-bar" },
                            react_1.default.createElement("div", { className: "progress-bar-fill", style: { width: `${xpProgress}%` } })),
                        react_1.default.createElement("div", { className: "progress-text" },
                            userProgress.xp,
                            " / ",
                            xpForNextLevel,
                            " XP")),
                    react_1.default.createElement("div", { className: "stats-grid" },
                        react_1.default.createElement("div", { className: "stat-box" },
                            react_1.default.createElement("span", { className: "stat-icon" }, "\u2705"),
                            react_1.default.createElement("div", null,
                                react_1.default.createElement("div", { className: "stat-number" }, userProgress.completedScenarios.length),
                                react_1.default.createElement("div", { className: "stat-label" }, "Completed"))),
                        react_1.default.createElement("div", { className: "stat-box" },
                            react_1.default.createElement("span", { className: "stat-icon" }, "\uD83C\uDFAF"),
                            react_1.default.createElement("div", null,
                                react_1.default.createElement("div", { className: "stat-number" }, scenarios.length - userProgress.completedScenarios.length),
                                react_1.default.createElement("div", { className: "stat-label" }, "Available"))),
                        react_1.default.createElement("div", { className: "stat-box" },
                            react_1.default.createElement("span", { className: "stat-icon" }, "\uD83C\uDFC6"),
                            react_1.default.createElement("div", null,
                                react_1.default.createElement("div", { className: "stat-number" }, userProgress.badges.length),
                                react_1.default.createElement("div", { className: "stat-label" }, "Badges")))))),
            react_1.default.createElement("div", { className: "scenarios-section" },
                react_1.default.createElement("div", { className: "scenarios-header" },
                    react_1.default.createElement("h2", null, "Training Scenarios"),
                    react_1.default.createElement("div", { className: "category-filters" }, categories.map(cat => (react_1.default.createElement("button", { key: cat, className: `filter-btn ${selectedCategory === cat ? 'active' : ''}`, onClick: () => setSelectedCategory(cat) }, cat === 'all' ? 'All' : cat))))),
                react_1.default.createElement("div", { className: "scenarios-grid" }, filteredScenarios.map(scenario => {
                    const isCompleted = userProgress.completedScenarios.includes(scenario.id);
                    const isLocked = scenario.prerequisiteScenarios &&
                        scenario.prerequisiteScenarios.some((prereq) => !userProgress.completedScenarios.includes(prereq));
                    return (react_1.default.createElement("div", { key: scenario.id, className: `scenario-card ${isCompleted ? 'completed' : ''} ${isLocked ? 'locked' : ''}` },
                        react_1.default.createElement("div", { className: "scenario-header" },
                            react_1.default.createElement("h3", null, scenario.title),
                            isCompleted && react_1.default.createElement("span", { className: "completed-badge" }, "\u2713 Completed"),
                            isLocked && react_1.default.createElement("span", { className: "locked-badge" }, "\uD83D\uDD12 Locked")),
                        react_1.default.createElement("p", { className: "scenario-description" }, scenario.description),
                        react_1.default.createElement("div", { className: "scenario-meta" },
                            react_1.default.createElement("span", { className: `difficulty-badge difficulty-${scenario.difficulty}` }, scenario.difficulty),
                            react_1.default.createElement("span", { className: "time-badge" },
                                "\u23F1\uFE0F ",
                                scenario.estimatedMinutes,
                                " min"),
                            react_1.default.createElement("span", { className: "xp-badge" },
                                "\u2B50 ",
                                scenario.totalXP,
                                " XP")),
                        react_1.default.createElement("div", { className: "scenario-objectives" },
                            react_1.default.createElement("strong", null, "You'll learn:"),
                            react_1.default.createElement("ul", null, scenario.learningObjectives.slice(0, 3).map((obj, idx) => (react_1.default.createElement("li", { key: idx }, obj))))),
                        react_1.default.createElement("button", { className: "btn btn-primary w-full", onClick: () => onStartScenario(scenario.id), disabled: isLocked }, isCompleted ? 'Practice Again' : isLocked ? 'Locked' : 'Start Training')));
                })))),
        react_1.default.createElement("footer", { className: "page-footer" },
            react_1.default.createElement("p", null, "Developed by VJ \u2022 Version 1.0.0 \u2022 Offline Training Platform"))));
};
exports.default = Dashboard;
