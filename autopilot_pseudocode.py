#!/usr/bin/env python3
"""
Autopilot Adaptive Learning Algorithm
Analyzes learner intake, generates SWOT, and produces personalized training path
"""

import json
from typing import Dict, List, Tuple

# ============================================================================
# SWOT ANALYSIS GENERATOR
# ============================================================================

def analyze_intake(intake_data: Dict) -> Dict:
    """
    Generate SWOT analysis from intake responses
    
    Args:
        intake_data: Dictionary containing learner responses
        
    Returns:
        SWOT analysis with strengths, weaknesses, opportunities, threats
    """
    linux_exp = intake_data.get('linux_exp', 0)
    prog_skill = intake_data.get('prog_skill', 0)
    windows_internals = intake_data.get('windows_internals', 0)
    networking = intake_data.get('networking', 0)
    weekly_hours = intake_data.get('weekly_hours', 15)
    
    swot = {
        'strengths': [],
        'weaknesses': [],
        'opportunities': [],
        'threats': [],
        'aggregate_score': 0,
        'fasttrack_eligible': False,
        'remediation_domains': []
    }
    
    # Calculate aggregate technical score
    total_score = linux_exp + prog_skill + windows_internals + networking
    avg_score = total_score / 4
    swot['aggregate_score'] = avg_score
    
    # STRENGTHS identification
    if linux_exp >= 7:
        swot['strengths'].append("Strong Linux/Unix command-line proficiency")
    if prog_skill >= 7:
        swot['strengths'].append("Advanced programming skills in C/Python")
    if windows_internals >= 7:
        swot['strengths'].append("Deep Windows internals knowledge")
    if networking >= 7:
        swot['strengths'].append("Solid networking and protocol understanding")
    if weekly_hours >= 20:
        swot['strengths'].append("High time commitment capability")
        
    # WEAKNESSES identification
    if linux_exp < 4:
        swot['weaknesses'].append("Limited Linux/Unix experience")
        swot['remediation_domains'].append('linux_fundamentals')
    if prog_skill < 4:
        swot['weaknesses'].append("Basic programming skills need development")
        swot['remediation_domains'].append('programming_basics')
    if windows_internals < 4:
        swot['weaknesses'].append("Windows internals knowledge gap")
        swot['remediation_domains'].append('windows_basics')
    if networking < 4:
        swot['weaknesses'].append("Networking fundamentals need reinforcement")
        swot['remediation_domains'].append('networking_basics')
    if weekly_hours < 10:
        swot['weaknesses'].append("Limited time availability may slow progress")
        swot['threats'].append("Risk of incomplete learning cycles due to time constraints")
        
    # OPPORTUNITIES identification
    if avg_score >= 6:
        swot['opportunities'].append("Ready for intermediate to advanced topics")
        swot['opportunities'].append("Can pursue bug bounty hunting early")
        swot['fasttrack_eligible'] = True
    if linux_exp >= 5 and prog_skill >= 5:
        swot['opportunities'].append("Strong foundation for binary exploitation")
    if networking >= 6:
        swot['opportunities'].append("Can excel in network security and pentesting")
    if windows_internals >= 5:
        swot['opportunities'].append("Positioned for malware analysis track")
        
    # THREATS identification
    if avg_score < 3:
        swot['threats'].append("May struggle with advanced labs without remediation")
    if len(swot['remediation_domains']) >= 3:
        swot['threats'].append("Multiple knowledge gaps require structured foundation-building")
    if weekly_hours < 10 and avg_score < 5:
        swot['threats'].append("Combination of low time and skill may lead to frustration")
        
    return swot


# ============================================================================
# ADAPTIVE PATH GENERATOR
# ============================================================================

def generate_priority_order(swot: Dict, schedule_type: str = "intensive") -> List[str]:
    """
    Generate domain study priority based on SWOT analysis
    
    Args:
        swot: SWOT analysis dictionary
        schedule_type: "intensive" (12 weeks) or "gradual" (24 weeks)
        
    Returns:
        Ordered list of domain identifiers
    """
    # Default domain order (standard progression)
    domains = [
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
    ]
    
    # Apply fasttrack modifications
    if swot['fasttrack_eligible']:
        # Remove basic modules
        domains = [d for d in domains if 'basics' not in d and 'fundamentals' not in d]
        # Start with intermediate content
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
        ]
    
    # Insert remediation domains at front if needed
    if swot['remediation_domains']:
        for remediation_domain in reversed(swot['remediation_domains']):
            if remediation_domain not in domains:
                domains.insert(0, remediation_domain)
    
    return domains


def rule_fasttrack(swot: Dict) -> Dict:
    """
    Apply fasttrack rules for advanced learners
    
    Args:
        swot: SWOT analysis
        
    Returns:
        Fasttrack configuration
    """
    config = {
        'enabled': swot['fasttrack_eligible'],
        'skip_modules': [],
        'accelerated_labs': [],
        'time_reduction_weeks': 0
    }
    
    if not config['enabled']:
        return config
    
    # Skip beginner modules
    config['skip_modules'] = [
        'linux_fundamentals',
        'networking_basics',
        'programming_basics'
    ]
    
    # Enable advanced labs immediately
    config['accelerated_labs'] = [
        'buffer_overflow_exploitation',
        'heap_exploitation',
        'kernel_exploitation',
        'advanced_web_attacks'
    ]
    
    # Reduce schedule length
    config['time_reduction_weeks'] = 4
    
    return config


def rule_remediate(swot: Dict, weekly_score: float, threshold: int = 70) -> Dict:
    """
    Determine remediation requirements based on performance
    
    Args:
        swot: SWOT analysis
        weekly_score: Latest weekly assessment score (0-100)
        threshold: Minimum passing score
        
    Returns:
        Remediation plan
    """
    remediation = {
        'required': weekly_score < threshold,
        'micro_sprints': [],
        'block_progression': False,
        'additional_resources': [],
        'estimated_delay_days': 0
    }
    
    if not remediation['required']:
        return remediation
    
    # Block progression until remediation complete
    remediation['block_progression'] = True
    
    # Generate 3 targeted micro-sprints
    score_gap = threshold - weekly_score
    
    if score_gap >= 30:
        # Critical gap - extensive remediation
        remediation['micro_sprints'] = [
            {
                'id': 1,
                'title': 'Core Concept Review',
                'duration_hours': 6,
                'activities': [
                    'Re-watch foundational lectures',
                    'Review notes and documentation',
                    'Complete concept quiz (10 questions)'
                ]
            },
            {
                'id': 2,
                'title': 'Guided Practice',
                'duration_hours': 8,
                'activities': [
                    'Complete 3 simplified lab variants',
                    'Follow step-by-step walkthroughs',
                    'Document each step in learning journal'
                ]
            },
            {
                'id': 3,
                'title': 'Assessment Retry',
                'duration_hours': 4,
                'activities': [
                    'Attempt original lab again',
                    'Complete alternate challenge',
                    'Achieve minimum 70% on rubric'
                ]
            }
        ]
        remediation['estimated_delay_days'] = 5
        
    elif score_gap >= 15:
        # Moderate gap - focused remediation
        remediation['micro_sprints'] = [
            {
                'id': 1,
                'title': 'Weak Area Focus',
                'duration_hours': 4,
                'activities': [
                    'Identify specific failed rubric items',
                    'Study targeted resources',
                    'Practice weak skills in isolation'
                ]
            },
            {
                'id': 2,
                'title': 'Lab Retry with Support',
                'duration_hours': 5,
                'activities': [
                    'Review lab hints and tips',
                    'Attempt lab with partial guidance',
                    'Submit improved artifacts'
                ]
            },
            {
                'id': 3,
                'title': 'Validation',
                'duration_hours': 2,
                'activities': [
                    'Complete alternate similar challenge',
                    'Achieve passing score',
                    'Document lessons learned'
                ]
            }
        ]
        remediation['estimated_delay_days'] = 3
        
    else:
        # Minor gap - light remediation
        remediation['micro_sprints'] = [
            {
                'id': 1,
                'title': 'Gap Analysis',
                'duration_hours': 2,
                'activities': [
                    'Review rubric feedback',
                    'Identify specific shortcomings',
                    'Create focused study plan'
                ]
            },
            {
                'id': 2,
                'title': 'Targeted Practice',
                'duration_hours': 3,
                'activities': [
                    'Practice specific failed techniques',
                    'Review relevant documentation',
                    'Test understanding with mini-challenges'
                ]
            },
            {
                'id': 3,
                'title': 'Quick Reassessment',
                'duration_hours': 2,
                'activities': [
                    'Retry lab or submit improved artifacts',
                    'Achieve passing threshold',
                    'Continue to next module'
                ]
            }
        ]
        remediation['estimated_delay_days'] = 2
    
    # Add resources based on remediation domains
    for domain in swot['remediation_domains']:
        if domain == 'linux_fundamentals':
            remediation['additional_resources'].extend([
                'OverTheWire: Bandit (complete all levels)',
                'Linux Journey interactive tutorials',
                'SANS Linux CLI cheat sheet'
            ])
        elif domain == 'programming_basics':
            remediation['additional_resources'].extend([
                'Python for Everybody (Coursera)',
                'C Programming Absolute Beginner Guide',
                'Codecademy Python track'
            ])
        elif domain == 'networking_basics':
            remediation['additional_resources'].extend([
                'SANS Cyber Aces Networking tutorials',
                'Professor Messer Network+ videos',
                'Practical Packet Analysis book'
            ])
    
    return remediation


# ============================================================================
# RUNNABLE AUTOPILOT FUNCTION
# ============================================================================

def autopilot_remediate(intake_file: str, weekly_score: float) -> Dict:
    """
    RUNNABLE FUNCTION: Analyze intake and generate remediation plan
    
    Args:
        intake_file: Path to intake.json file
        weekly_score: Current weekly assessment score (0-100)
        
    Returns:
        Complete adaptive learning plan with remediation
    """
    # Load intake data
    with open(intake_file, 'r') as f:
        intake_raw = json.load(f)
    
    intake_data = intake_raw.get('learner_responses', {})
    
    # Generate SWOT
    swot = analyze_intake(intake_data)
    
    # Check fasttrack eligibility
    fasttrack_config = rule_fasttrack(swot)
    
    # Determine remediation needs
    remediation_plan = rule_remediate(swot, weekly_score)
    
    # Generate priority order
    schedule_type = "intensive" if intake_data.get('weekly_hours', 15) >= 15 else "gradual"
    domain_priority = generate_priority_order(swot, schedule_type)
    
    # Compile full plan
    plan = {
        'learner_id': intake_raw.get('learner_id'),
        'generated_timestamp': '2025-10-17T00:00:00Z',
        'swot_analysis': swot,
        'fasttrack_config': fasttrack_config,
        'remediation_plan': remediation_plan,
        'domain_priority_order': domain_priority,
        'recommended_schedule': schedule_type,
        'estimated_completion_weeks': 12 if schedule_type == "intensive" else 24
    }
    
    # Apply fasttrack time reduction
    if fasttrack_config['enabled']:
        plan['estimated_completion_weeks'] -= fasttrack_config['time_reduction_weeks']
    
    # Apply remediation delays
    if remediation_plan['required']:
        delay_weeks = remediation_plan['estimated_delay_days'] / 7
        plan['estimated_completion_weeks'] += delay_weeks
    
    return plan


# ============================================================================
# EXAMPLE USAGE
# ============================================================================

if __name__ == "__main__":
    # Example: High-skill learner
    print("=" * 80)
    print("EXAMPLE 1: High-skill learner (Fasttrack scenario)")
    print("=" * 80)
    
    high_skill_intake = {
        'learner_responses': {
            'learner_id': '47',
            'linux_exp': 8,
            'prog_skill': 9,
            'windows_internals': 7,
            'networking': 8,
            'weekly_hours': 20
        }
    }
    
    # Simulate intake file
    with open('/tmp/high_skill_intake.json', 'w') as f:
        json.dump(high_skill_intake, f, indent=2)
    
    plan_high = autopilot_remediate('/tmp/high_skill_intake.json', weekly_score=85)
    print(json.dumps(plan_high, indent=2))
    
    print("\n\n")
    print("=" * 80)
    print("EXAMPLE 2: Beginner learner needing remediation")
    print("=" * 80)
    
    beginner_intake = {
        'learner_responses': {
            'learner_id': '47',
            'linux_exp': 2,
            'prog_skill': 3,
            'windows_internals': 1,
            'networking': 2,
            'weekly_hours': 10
        }
    }
    
    with open('/tmp/beginner_intake.json', 'w') as f:
        json.dump(beginner_intake, f, indent=2)
    
    plan_beginner = autopilot_remediate('/tmp/beginner_intake.json', weekly_score=55)
    print(json.dumps(plan_beginner, indent=2))
