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
require("./IntakeForm.css");
const IntakeForm = ({ onComplete }) => {
    const [formData, setFormData] = (0, react_1.useState)({
        linux_exp: 2,
        prog_skill: 2,
        windows_internals: 0,
        networking: 2,
        weekly_hours: 15,
        ethicsAccepted: true
    });
    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        onComplete(formData);
    };
    const getSkillLabel = (value) => {
        if (value === 0)
            return 'None';
        if (value <= 3)
            return 'Beginner';
        if (value <= 6)
            return 'Intermediate';
        if (value <= 8)
            return 'Advanced';
        return 'Expert';
    };
    return (react_1.default.createElement("div", { className: "intake-container" },
        react_1.default.createElement("div", { className: "intake-card" },
            react_1.default.createElement("div", { className: "intake-header" },
                react_1.default.createElement("h1", null, "\uD83D\uDCCB Skill Assessment"),
                react_1.default.createElement("p", null, "Help us personalize your learning journey")),
            react_1.default.createElement("form", { onSubmit: handleSubmit, className: "intake-form" },
                react_1.default.createElement("div", { className: "form-section" },
                    react_1.default.createElement("div", { className: "form-group" },
                        react_1.default.createElement("label", { className: "form-label" },
                            "Linux/Unix Command-Line Experience",
                            react_1.default.createElement("span", { className: "skill-badge" }, getSkillLabel(formData.linux_exp))),
                        react_1.default.createElement("input", { type: "range", min: "0", max: "10", value: formData.linux_exp, onChange: (e) => handleChange('linux_exp', parseInt(e.target.value)), className: "range-slider" }),
                        react_1.default.createElement("div", { className: "range-labels" },
                            react_1.default.createElement("span", null, "None (0)"),
                            react_1.default.createElement("span", { className: "text-accent" }, formData.linux_exp),
                            react_1.default.createElement("span", null, "Expert (10)")),
                        react_1.default.createElement("p", { className: "form-help" }, "Rate your comfort with Linux terminal, bash scripting, and command-line tools")),
                    react_1.default.createElement("div", { className: "form-group" },
                        react_1.default.createElement("label", { className: "form-label" },
                            "Programming Skills (C/Python)",
                            react_1.default.createElement("span", { className: "skill-badge" }, getSkillLabel(formData.prog_skill))),
                        react_1.default.createElement("input", { type: "range", min: "0", max: "10", value: formData.prog_skill, onChange: (e) => handleChange('prog_skill', parseInt(e.target.value)), className: "range-slider" }),
                        react_1.default.createElement("div", { className: "range-labels" },
                            react_1.default.createElement("span", null, "None (0)"),
                            react_1.default.createElement("span", { className: "text-accent" }, formData.prog_skill),
                            react_1.default.createElement("span", null, "Expert (10)")),
                        react_1.default.createElement("p", { className: "form-help" }, "Rate your ability to read and write code in C, Python, or similar languages")),
                    react_1.default.createElement("div", { className: "form-group" },
                        react_1.default.createElement("label", { className: "form-label" },
                            "Windows Internals Knowledge",
                            react_1.default.createElement("span", { className: "skill-badge" }, getSkillLabel(formData.windows_internals))),
                        react_1.default.createElement("input", { type: "range", min: "0", max: "10", value: formData.windows_internals, onChange: (e) => handleChange('windows_internals', parseInt(e.target.value)), className: "range-slider" }),
                        react_1.default.createElement("div", { className: "range-labels" },
                            react_1.default.createElement("span", null, "None (0)"),
                            react_1.default.createElement("span", { className: "text-accent" }, formData.windows_internals),
                            react_1.default.createElement("span", null, "Expert (10)")),
                        react_1.default.createElement("p", { className: "form-help" }, "Rate your understanding of Windows architecture, registry, and system internals")),
                    react_1.default.createElement("div", { className: "form-group" },
                        react_1.default.createElement("label", { className: "form-label" },
                            "Networking & Protocols",
                            react_1.default.createElement("span", { className: "skill-badge" }, getSkillLabel(formData.networking))),
                        react_1.default.createElement("input", { type: "range", min: "0", max: "10", value: formData.networking, onChange: (e) => handleChange('networking', parseInt(e.target.value)), className: "range-slider" }),
                        react_1.default.createElement("div", { className: "range-labels" },
                            react_1.default.createElement("span", null, "None (0)"),
                            react_1.default.createElement("span", { className: "text-accent" }, formData.networking),
                            react_1.default.createElement("span", null, "Expert (10)")),
                        react_1.default.createElement("p", { className: "form-help" }, "Rate your knowledge of TCP/IP, OSI model, routing, and network protocols")),
                    react_1.default.createElement("div", { className: "form-group" },
                        react_1.default.createElement("label", { className: "form-label" },
                            "Weekly Study Time Available",
                            react_1.default.createElement("span", { className: "skill-badge" },
                                formData.weekly_hours,
                                " hours/week")),
                        react_1.default.createElement("input", { type: "range", min: "7", max: "40", value: formData.weekly_hours, onChange: (e) => handleChange('weekly_hours', parseInt(e.target.value)), className: "range-slider" }),
                        react_1.default.createElement("div", { className: "range-labels" },
                            react_1.default.createElement("span", null, "7 hrs"),
                            react_1.default.createElement("span", { className: "text-accent" },
                                formData.weekly_hours,
                                " hrs"),
                            react_1.default.createElement("span", null, "40 hrs")),
                        react_1.default.createElement("p", { className: "form-help" }, "How many hours per week can you dedicate to cybersecurity training?"))),
                react_1.default.createElement("div", { className: "intake-summary" },
                    react_1.default.createElement("h3", null, "\uD83D\uDCCA Your Profile Summary"),
                    react_1.default.createElement("div", { className: "summary-grid" },
                        react_1.default.createElement("div", { className: "summary-item" },
                            react_1.default.createElement("span", { className: "summary-label" }, "Linux Experience:"),
                            react_1.default.createElement("span", { className: "summary-value" }, getSkillLabel(formData.linux_exp))),
                        react_1.default.createElement("div", { className: "summary-item" },
                            react_1.default.createElement("span", { className: "summary-label" }, "Programming:"),
                            react_1.default.createElement("span", { className: "summary-value" }, getSkillLabel(formData.prog_skill))),
                        react_1.default.createElement("div", { className: "summary-item" },
                            react_1.default.createElement("span", { className: "summary-label" }, "Windows:"),
                            react_1.default.createElement("span", { className: "summary-value" }, getSkillLabel(formData.windows_internals))),
                        react_1.default.createElement("div", { className: "summary-item" },
                            react_1.default.createElement("span", { className: "summary-label" }, "Networking:"),
                            react_1.default.createElement("span", { className: "summary-value" }, getSkillLabel(formData.networking))),
                        react_1.default.createElement("div", { className: "summary-item" },
                            react_1.default.createElement("span", { className: "summary-label" }, "Weekly Time:"),
                            react_1.default.createElement("span", { className: "summary-value" },
                                formData.weekly_hours,
                                " hours")))),
                react_1.default.createElement("div", { className: "intake-footer" },
                    react_1.default.createElement("button", { type: "submit", className: "btn btn-primary btn-lg w-full" }, "Generate My Learning Plan \u2192")))),
        react_1.default.createElement("div", { className: "page-footer" },
            react_1.default.createElement("p", null, "Developed by VJ \u2022 All data stays local on your device"))));
};
exports.default = IntakeForm;
