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
require("./OnboardingWizard.css");
const OnboardingWizard = ({ onComplete }) => {
    const [step, setStep] = (0, react_1.useState)(1);
    const [ethicsChecked, setEthicsChecked] = (0, react_1.useState)(false);
    const totalSteps = 3;
    const handleNext = () => {
        if (step < totalSteps) {
            setStep(step + 1);
        }
    };
    const handleBack = () => {
        if (step > 1) {
            setStep(step - 1);
        }
    };
    const handleComplete = () => {
        if (ethicsChecked) {
            onComplete();
        }
    };
    return (react_1.default.createElement("div", { className: "onboarding-container" },
        react_1.default.createElement("div", { className: "onboarding-card" },
            react_1.default.createElement("div", { className: "onboarding-header" },
                react_1.default.createElement("h1", { className: "onboarding-title" },
                    react_1.default.createElement("span", { className: "title-icon" }, "\uD83D\uDEE1\uFE0F"),
                    "Cyber Trainer"),
                react_1.default.createElement("p", { className: "onboarding-subtitle" }, "Safe, Offline Cybersecurity Learning Platform"),
                react_1.default.createElement("div", { className: "step-indicators" }, Array.from({ length: totalSteps }, (_, i) => (react_1.default.createElement("div", { key: i, className: `step-indicator ${i + 1 === step ? 'active' : ''} ${i + 1 < step ? 'completed' : ''}` }))))),
            react_1.default.createElement("div", { className: "onboarding-content" },
                step === 1 && (react_1.default.createElement("div", { className: "onboarding-step animate-fade-in" },
                    react_1.default.createElement("h2", null, "Welcome to Cyber Trainer! \uD83D\uDC4B"),
                    react_1.default.createElement("p", { className: "step-description" }, "Learn cybersecurity through hands-on practice in a completely safe, simulated environment."),
                    react_1.default.createElement("div", { className: "feature-list" },
                        react_1.default.createElement("div", { className: "feature-item" },
                            react_1.default.createElement("span", { className: "feature-icon" }, "\uD83D\uDCBB"),
                            react_1.default.createElement("div", null,
                                react_1.default.createElement("h3", null, "Simulated Terminal"),
                                react_1.default.createElement("p", null, "Practice commands without any real system access"))),
                        react_1.default.createElement("div", { className: "feature-item" },
                            react_1.default.createElement("span", { className: "feature-icon" }, "\uD83C\uDFAF"),
                            react_1.default.createElement("div", null,
                                react_1.default.createElement("h3", null, "Guided Learning"),
                                react_1.default.createElement("p", null, "Step-by-step scenarios with instant feedback"))),
                        react_1.default.createElement("div", { className: "feature-item" },
                            react_1.default.createElement("span", { className: "feature-icon" }, "\uD83C\uDFC6"),
                            react_1.default.createElement("div", null,
                                react_1.default.createElement("h3", null, "Gamified Progress"),
                                react_1.default.createElement("p", null, "Earn XP, level up, and unlock achievements"))),
                        react_1.default.createElement("div", { className: "feature-item" },
                            react_1.default.createElement("span", { className: "feature-icon" }, "\uD83D\uDCDA"),
                            react_1.default.createElement("div", null,
                                react_1.default.createElement("h3", null, "Offline First"),
                                react_1.default.createElement("p", null, "No internet required - learn at your own pace")))))),
                step === 2 && (react_1.default.createElement("div", { className: "onboarding-step animate-fade-in" },
                    react_1.default.createElement("h2", null, "How It Works \uD83D\uDE80"),
                    react_1.default.createElement("p", { className: "step-description" }, "Your journey to cybersecurity mastery in three simple steps:"),
                    react_1.default.createElement("div", { className: "how-it-works" },
                        react_1.default.createElement("div", { className: "work-step" },
                            react_1.default.createElement("div", { className: "work-step-number" }, "1"),
                            react_1.default.createElement("div", { className: "work-step-content" },
                                react_1.default.createElement("h3", null, "Complete Your Profile"),
                                react_1.default.createElement("p", null, "Tell us about your current skills and available time"))),
                        react_1.default.createElement("div", { className: "work-step-arrow" }, "\u2193"),
                        react_1.default.createElement("div", { className: "work-step" },
                            react_1.default.createElement("div", { className: "work-step-number" }, "2"),
                            react_1.default.createElement("div", { className: "work-step-content" },
                                react_1.default.createElement("h3", null, "Get Personalized Path"),
                                react_1.default.createElement("p", null, "Our AI generates a custom learning plan just for you"))),
                        react_1.default.createElement("div", { className: "work-step-arrow" }, "\u2193"),
                        react_1.default.createElement("div", { className: "work-step" },
                            react_1.default.createElement("div", { className: "work-step-number" }, "3"),
                            react_1.default.createElement("div", { className: "work-step-content" },
                                react_1.default.createElement("h3", null, "Practice & Master"),
                                react_1.default.createElement("p", null, "Complete scenarios, earn XP, and level up your skills")))),
                    react_1.default.createElement("div", { className: "info-box" },
                        react_1.default.createElement("span", { className: "info-icon" }, "\uD83D\uDCA1"),
                        react_1.default.createElement("p", null,
                            react_1.default.createElement("strong", null, "Everything is simulated!"),
                            " All commands and outputs are fake. You cannot damage any real systems or networks.")))),
                step === 3 && (react_1.default.createElement("div", { className: "onboarding-step animate-fade-in" },
                    react_1.default.createElement("h2", null, "Ethics & Safety Commitment \uD83D\uDD12"),
                    react_1.default.createElement("p", { className: "step-description" }, "Before you begin, we need your commitment to ethical cybersecurity practice."),
                    react_1.default.createElement("div", { className: "ethics-box" },
                        react_1.default.createElement("h3", null, "What This Training Includes:"),
                        react_1.default.createElement("ul", { className: "ethics-list include-list" },
                            react_1.default.createElement("li", null, "\u2705 Safe, simulated environments for practice"),
                            react_1.default.createElement("li", null, "\u2705 Learning real cybersecurity concepts and tools"),
                            react_1.default.createElement("li", null, "\u2705 Hands-on experience with ethical hacking techniques"),
                            react_1.default.createElement("li", null, "\u2705 Building skills for defensive security careers")),
                        react_1.default.createElement("h3", null, "What You Must NOT Do:"),
                        react_1.default.createElement("ul", { className: "ethics-list exclude-list" },
                            react_1.default.createElement("li", null, "\u274C Attack or test live systems without authorization"),
                            react_1.default.createElement("li", null, "\u274C Use these skills for unauthorized access"),
                            react_1.default.createElement("li", null, "\u274C Perform penetration tests without written permission"),
                            react_1.default.createElement("li", null, "\u274C Exploit vulnerabilities in production environments"))),
                    react_1.default.createElement("div", { className: "ethics-commitment" },
                        react_1.default.createElement("label", { className: "ethics-checkbox-label" },
                            react_1.default.createElement("input", { type: "checkbox", className: "ethics-checkbox", checked: ethicsChecked, onChange: (e) => setEthicsChecked(e.target.checked) }),
                            react_1.default.createElement("div", { className: "checkbox-content" },
                                react_1.default.createElement("h3", null, "I Will Not Attack Live Systems"),
                                react_1.default.createElement("p", null, "I confirm that I will use these skills, tools, and knowledge solely for lawful, authorized, and defensive security purposes. I will not perform any unauthorized access, testing, or exploitation against systems I do not own or have explicit written permission to test.")))),
                    react_1.default.createElement("div", { className: "warning-box" },
                        react_1.default.createElement("span", { className: "warning-icon" }, "\u26A0\uFE0F"),
                        react_1.default.createElement("p", null,
                            react_1.default.createElement("strong", null, "Legal Notice:"),
                            " Unauthorized computer access is illegal in most jurisdictions and can result in criminal prosecution. Always obtain written authorization before testing any system."))))),
            react_1.default.createElement("div", { className: "onboarding-footer" },
                react_1.default.createElement("button", { className: "btn btn-secondary", onClick: handleBack, disabled: step === 1 }, "\u2190 Back"),
                react_1.default.createElement("div", { className: "step-counter" },
                    "Step ",
                    step,
                    " of ",
                    totalSteps),
                step < totalSteps ? (react_1.default.createElement("button", { className: "btn btn-primary", onClick: handleNext }, "Next \u2192")) : (react_1.default.createElement("button", { className: "btn btn-primary", onClick: handleComplete, disabled: !ethicsChecked }, "Begin Training \u2192")))),
        react_1.default.createElement("div", { className: "page-footer" },
            react_1.default.createElement("p", null, "Developed by VJ \u2022 Version 1.0.0 \u2022 Offline Cyber Training Platform"))));
};
exports.default = OnboardingWizard;
