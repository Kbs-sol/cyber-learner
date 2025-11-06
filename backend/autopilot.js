"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AutopilotEngine = void 0;
class AutopilotEngine {
    constructor(store) {
        this.store = store;
    }
    async generateLearningPlan(intakeData) {
        // Perform SWOT analysis
        const swot = this.analyzeIntake(intakeData);
        // Generate priority order
        const domainPriority = this.generatePriorityOrder(swot, intakeData.weekly_hours);
        // Determine schedule type
        const scheduleType = intakeData.weekly_hours >= 15 ? 'intensive' : 'gradual';
        // Calculate estimated completion
        let estimatedWeeks = scheduleType === 'intensive' ? 12 : 24;
        // Apply fasttrack reduction
        if (swot.fasttrack_eligible) {
            estimatedWeeks -= 4;
        }
        // Generate personalized message
        const message = this.generatePersonalizedMessage(swot, estimatedWeeks);
        const plan = {
            swot_analysis: swot,
            domain_priority_order: domainPriority,
            recommended_schedule: scheduleType,
            estimated_completion_weeks: estimatedWeeks,
            fasttrack_enabled: swot.fasttrack_eligible,
            personalized_message: message
        };
        // Store the plan
        this.store.set('learning.plan', plan);
        return plan;
    }
    analyzeIntake(data) {
        const swot = {
            strengths: [],
            weaknesses: [],
            opportunities: [],
            threats: [],
            aggregate_score: 0,
            fasttrack_eligible: false,
            remediation_domains: []
        };
        // Calculate aggregate technical score
        const totalScore = data.linux_exp + data.prog_skill + data.windows_internals + data.networking;
        const avgScore = totalScore / 4;
        swot.aggregate_score = avgScore;
        // STRENGTHS identification
        if (data.linux_exp >= 7) {
            swot.strengths.push('Strong Linux/Unix command-line proficiency');
        }
        if (data.prog_skill >= 7) {
            swot.strengths.push('Advanced programming skills');
        }
        if (data.windows_internals >= 7) {
            swot.strengths.push('Deep Windows internals knowledge');
        }
        if (data.networking >= 7) {
            swot.strengths.push('Solid networking and protocol understanding');
        }
        if (data.weekly_hours >= 20) {
            swot.strengths.push('High time commitment capability');
        }
        // WEAKNESSES identification
        if (data.linux_exp < 4) {
            swot.weaknesses.push('Limited Linux/Unix experience');
            swot.remediation_domains.push('linux_fundamentals');
        }
        if (data.prog_skill < 4) {
            swot.weaknesses.push('Basic programming skills need development');
            swot.remediation_domains.push('programming_basics');
        }
        if (data.windows_internals < 4) {
            swot.weaknesses.push('Windows internals knowledge gap');
            swot.remediation_domains.push('windows_basics');
        }
        if (data.networking < 4) {
            swot.weaknesses.push('Networking fundamentals need reinforcement');
            swot.remediation_domains.push('networking_basics');
        }
        if (data.weekly_hours < 10) {
            swot.weaknesses.push('Limited time availability may slow progress');
        }
        // OPPORTUNITIES identification
        if (avgScore >= 6) {
            swot.opportunities.push('Ready for intermediate to advanced topics');
            swot.opportunities.push('Can pursue bug bounty hunting early');
            swot.fasttrack_eligible = true;
        }
        if (data.linux_exp >= 5 && data.prog_skill >= 5) {
            swot.opportunities.push('Strong foundation for binary exploitation');
        }
        if (data.networking >= 6) {
            swot.opportunities.push('Can excel in network security and pentesting');
        }
        if (data.windows_internals >= 5) {
            swot.opportunities.push('Positioned for malware analysis track');
        }
        // THREATS identification
        if (avgScore < 3) {
            swot.threats.push('May struggle with advanced labs without remediation');
        }
        if (swot.remediation_domains.length >= 3) {
            swot.threats.push('Multiple knowledge gaps require structured foundation-building');
        }
        if (data.weekly_hours < 10 && avgScore < 5) {
            swot.threats.push('Combination of low time and skill may lead to frustration');
        }
        return swot;
    }
    generatePriorityOrder(swot, weeklyHours) {
        let domains = [
            'linux_fundamentals',
            'networking_basics',
            'web_app_security',
            'ethical_hacking_basics',
            'python_scripting',
            'network_security_monitoring',
            'binary_exploitation_intro',
            'reverse_engineering',
            'malware_analysis',
            'advanced_exploitation',
            'secure_coding',
            'bug_bounty_methodology',
            'ctf_practice'
        ];
        // Apply fasttrack modifications
        if (swot.fasttrack_eligible) {
            domains = domains.filter(d => !d.includes('basics') && !d.includes('fundamentals'));
            domains = [
                'web_app_security',
                'network_security_monitoring',
                'binary_exploitation_intro',
                'reverse_engineering',
                'malware_analysis',
                'advanced_exploitation',
                'secure_coding',
                'bug_bounty_methodology',
                'ctf_practice'
            ];
        }
        // Insert remediation domains at front if needed
        if (swot.remediation_domains.length > 0) {
            const remediationAtFront = swot.remediation_domains.reverse();
            remediationAtFront.forEach(domain => {
                if (!domains.includes(domain)) {
                    domains.unshift(domain);
                }
            });
        }
        return domains;
    }
    generatePersonalizedMessage(swot, weeks) {
        let message = '';
        if (swot.fasttrack_eligible) {
            message = `🚀 Excellent! Your skills qualify you for our fasttrack program. You'll skip beginner modules and dive straight into intermediate challenges. Complete your mastery in ${weeks} weeks!`;
        }
        else if (swot.aggregate_score >= 4) {
            message = `💪 Great foundation! You have solid fundamentals. With consistent practice, you'll master cybersecurity in ${weeks} weeks.`;
        }
        else {
            message = `🎯 Welcome! We've crafted a comprehensive path starting with fundamentals. Take your time, practice consistently, and you'll be ready in ${weeks} weeks.`;
        }
        if (swot.remediation_domains.length > 0) {
            message += ` We've included extra focus on: ${swot.remediation_domains.join(', ')}.`;
        }
        return message;
    }
}
exports.AutopilotEngine = AutopilotEngine;
