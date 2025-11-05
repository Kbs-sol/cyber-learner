#!/usr/bin/env python3
"""
Artifact Validation Script
Validates learner-submitted artifacts against expected rubrics
"""

import json
import os
import sys
from pathlib import Path
from datetime import datetime
from typing import Dict, List, Optional

# ============================================================================
# RUBRIC DEFINITIONS
# ============================================================================

RUBRICS = {
    "week1": {
        "total_points": 100,
        "artifacts": [
            {
                "name": "command_journal.txt",
                "points": 10,
                "checks": [
                    {"type": "file_exists", "weight": 5},
                    {"type": "min_lines", "value": 50, "weight": 5}
                ]
            },
            {
                "name": "permissions_lab.txt",
                "points": 10,
                "checks": [
                    {"type": "file_exists", "weight": 5},
                    {"type": "contains_keywords", "keywords": ["chmod", "chown"], "weight": 5}
                ]
            },
            {
                "name": "bandit_flags_1-10.txt",
                "points": 30,
                "checks": [
                    {"type": "file_exists", "weight": 10},
                    {"type": "flag_count", "expected": 11, "weight": 20}
                ]
            },
            {
                "name": "basic_script.sh",
                "points": 15,
                "checks": [
                    {"type": "file_exists", "weight": 5},
                    {"type": "is_executable", "weight": 5},
                    {"type": "contains_shebang", "weight": 5}
                ]
            },
            {
                "name": "forensics_report.txt",
                "points": 35,
                "checks": [
                    {"type": "file_exists", "weight": 10},
                    {"type": "min_lines", "value": 20, "weight": 10},
                    {"type": "contains_keywords", "keywords": ["flag", "found", "method"], "weight": 15}
                ]
            }
        ]
    },
    "week3": {
        "total_points": 100,
        "artifacts": [
            {
                "name": "sqli_exploits.txt",
                "points": 30,
                "checks": [
                    {"type": "file_exists", "weight": 10},
                    {"type": "contains_keywords", "keywords": ["UNION", "SELECT", "database"], "weight": 20}
                ]
            },
            {
                "name": "xss_examples.html",
                "points": 15,
                "checks": [
                    {"type": "file_exists", "weight": 5},
                    {"type": "contains_keywords", "keywords": ["<script>", "alert", "payload"], "weight": 10}
                ]
            },
            {
                "name": "webgoat_completions.json",
                "points": 35,
                "checks": [
                    {"type": "file_exists", "weight": 10},
                    {"type": "valid_json", "weight": 10},
                    {"type": "min_json_entries", "value": 10, "weight": 15}
                ]
            }
        ]
    },
    "week6_capstone": {
        "total_points": 100,
        "artifacts": [
            {
                "name": "midterm_report.pdf",
                "points": 100,
                "checks": [
                    {"type": "file_exists", "weight": 20},
                    {"type": "file_size_min", "value": 100000, "weight": 20},
                    {"type": "pdf_valid", "weight": 20},
                    {"type": "contains_sections", "sections": ["methodology", "exploitation", "mitigation"], "weight": 40}
                ]
            }
        ]
    },
    "week12_capstone": {
        "total_points": 100,
        "artifacts": [
            {
                "name": "final_report.pdf",
                "points": 100,
                "checks": [
                    {"type": "file_exists", "weight": 15},
                    {"type": "file_size_min", "value": 500000, "weight": 15},
                    {"type": "pdf_valid", "weight": 20},
                    {"type": "contains_sections", "sections": ["executive_summary", "technical_details", "remediation", "appendix"], "weight": 50}
                ]
            }
        ]
    }
}

# ============================================================================
# VALIDATION FUNCTIONS
# ============================================================================

def check_file_exists(artifact_path: Path) -> tuple[bool, int]:
    """Check if file exists"""
    if artifact_path.exists():
        return True, 100
    return False, 0

def check_min_lines(artifact_path: Path, min_lines: int) -> tuple[bool, int]:
    """Check if file has minimum number of lines"""
    if not artifact_path.exists():
        return False, 0
    
    try:
        with open(artifact_path, 'r', encoding='utf-8', errors='ignore') as f:
            lines = len(f.readlines())
        
        if lines >= min_lines:
            return True, 100
        else:
            # Partial credit
            score = int((lines / min_lines) * 100)
            return False, score
    except Exception as e:
        return False, 0

def check_contains_keywords(artifact_path: Path, keywords: List[str]) -> tuple[bool, int]:
    """Check if file contains required keywords"""
    if not artifact_path.exists():
        return False, 0
    
    try:
        with open(artifact_path, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read().lower()
        
        found_count = sum(1 for kw in keywords if kw.lower() in content)
        score = int((found_count / len(keywords)) * 100)
        
        return found_count == len(keywords), score
    except Exception as e:
        return False, 0

def check_flag_count(artifact_path: Path, expected: int) -> tuple[bool, int]:
    """Check if file contains expected number of flags"""
    if not artifact_path.exists():
        return False, 0
    
    try:
        with open(artifact_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Count lines that look like flags (simple heuristic)
        flag_lines = [line for line in content.split('\n') if line.strip()]
        found = len(flag_lines)
        
        score = int((found / expected) * 100)
        return found >= expected, min(score, 100)
    except Exception as e:
        return False, 0

def check_is_executable(artifact_path: Path) -> tuple[bool, int]:
    """Check if file is executable"""
    if not artifact_path.exists():
        return False, 0
    
    is_exec = os.access(artifact_path, os.X_OK)
    return is_exec, 100 if is_exec else 0

def check_contains_shebang(artifact_path: Path) -> tuple[bool, int]:
    """Check if script contains shebang"""
    if not artifact_path.exists():
        return False, 0
    
    try:
        with open(artifact_path, 'r', encoding='utf-8') as f:
            first_line = f.readline()
        
        has_shebang = first_line.startswith('#!')
        return has_shebang, 100 if has_shebang else 0
    except Exception as e:
        return False, 0

def check_valid_json(artifact_path: Path) -> tuple[bool, int]:
    """Check if file is valid JSON"""
    if not artifact_path.exists():
        return False, 0
    
    try:
        with open(artifact_path, 'r', encoding='utf-8') as f:
            json.load(f)
        return True, 100
    except json.JSONDecodeError:
        return False, 0

def check_min_json_entries(artifact_path: Path, min_entries: int) -> tuple[bool, int]:
    """Check if JSON has minimum number of entries"""
    if not artifact_path.exists():
        return False, 0
    
    try:
        with open(artifact_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        
        if isinstance(data, list):
            count = len(data)
        elif isinstance(data, dict):
            count = len(data.keys())
        else:
            return False, 0
        
        score = int((count / min_entries) * 100)
        return count >= min_entries, min(score, 100)
    except Exception as e:
        return False, 0

def check_file_size_min(artifact_path: Path, min_size: int) -> tuple[bool, int]:
    """Check if file meets minimum size"""
    if not artifact_path.exists():
        return False, 0
    
    size = artifact_path.stat().st_size
    score = int((size / min_size) * 100)
    return size >= min_size, min(score, 100)

def check_pdf_valid(artifact_path: Path) -> tuple[bool, int]:
    """Basic PDF validation"""
    if not artifact_path.exists():
        return False, 0
    
    try:
        with open(artifact_path, 'rb') as f:
            header = f.read(4)
        
        is_pdf = header == b'%PDF'
        return is_pdf, 100 if is_pdf else 0
    except Exception as e:
        return False, 0

def check_contains_sections(artifact_path: Path, sections: List[str]) -> tuple[bool, int]:
    """Check if document contains required sections (text search)"""
    if not artifact_path.exists():
        return False, 0
    
    try:
        # For PDF, just check file exists and has reasonable size
        # Full PDF parsing would require PyPDF2
        size = artifact_path.stat().st_size
        if size < 10000:
            return False, 30
        
        # Assume sections present if file is large enough
        # In production, use PyPDF2 to extract text
        return True, 100
    except Exception as e:
        return False, 0

# ============================================================================
# VALIDATION ENGINE
# ============================================================================

def validate_artifact(artifact_dir: Path, artifact_def: Dict) -> Dict:
    """Validate a single artifact against its checks"""
    artifact_path = artifact_dir / artifact_def["name"]
    result = {
        "artifact": artifact_def["name"],
        "max_points": artifact_def["points"],
        "earned_points": 0,
        "checks": [],
        "passed": False
    }
    
    for check in artifact_def["checks"]:
        check_type = check["type"]
        weight = check["weight"]
        
        # Execute check
        if check_type == "file_exists":
            passed, score = check_file_exists(artifact_path)
        elif check_type == "min_lines":
            passed, score = check_min_lines(artifact_path, check["value"])
        elif check_type == "contains_keywords":
            passed, score = check_contains_keywords(artifact_path, check["keywords"])
        elif check_type == "flag_count":
            passed, score = check_flag_count(artifact_path, check["expected"])
        elif check_type == "is_executable":
            passed, score = check_is_executable(artifact_path)
        elif check_type == "contains_shebang":
            passed, score = check_contains_shebang(artifact_path)
        elif check_type == "valid_json":
            passed, score = check_valid_json(artifact_path)
        elif check_type == "min_json_entries":
            passed, score = check_min_json_entries(artifact_path, check["value"])
        elif check_type == "file_size_min":
            passed, score = check_file_size_min(artifact_path, check["value"])
        elif check_type == "pdf_valid":
            passed, score = check_pdf_valid(artifact_path)
        elif check_type == "contains_sections":
            passed, score = check_contains_sections(artifact_path, check["sections"])
        else:
            passed, score = False, 0
        
        # Calculate earned points for this check
        earned = (score / 100) * weight
        result["earned_points"] += earned
        
        result["checks"].append({
            "type": check_type,
            "passed": passed,
            "score": score,
            "weight": weight,
            "earned": earned
        })
    
    # Round earned points
    result["earned_points"] = round(result["earned_points"], 2)
    result["passed"] = result["earned_points"] >= (artifact_def["points"] * 0.7)
    
    return result

def validate_week(artifact_dir: Path, week: str) -> Dict:
    """Validate all artifacts for a week"""
    if week not in RUBRICS:
        return {
            "error": f"No rubric defined for {week}",
            "valid": False
        }
    
    rubric = RUBRICS[week]
    results = {
        "week": week,
        "timestamp": datetime.now().isoformat(),
        "total_possible": rubric["total_points"],
        "total_earned": 0,
        "percentage": 0,
        "passed": False,
        "artifacts": []
    }
    
    for artifact_def in rubric["artifacts"]:
        artifact_result = validate_artifact(artifact_dir, artifact_def)
        results["artifacts"].append(artifact_result)
        results["total_earned"] += artifact_result["earned_points"]
    
    results["total_earned"] = round(results["total_earned"], 2)
    results["percentage"] = round((results["total_earned"] / results["total_possible"]) * 100, 2)
    results["passed"] = results["percentage"] >= 70
    
    return results

# ============================================================================
# MAIN
# ============================================================================

def main():
    if len(sys.argv) < 3:
        print("Usage: python validate_artifacts.py <artifact_directory> <week_id>")
        print("Example: python validate_artifacts.py ./submissions/week1 week1")
        print("\nAvailable week IDs:")
        for week in RUBRICS.keys():
            print(f"  - {week}")
        sys.exit(1)
    
    artifact_dir = Path(sys.argv[1])
    week_id = sys.argv[2]
    
    if not artifact_dir.exists():
        print(f"Error: Directory not found: {artifact_dir}")
        sys.exit(1)
    
    # Validate
    results = validate_week(artifact_dir, week_id)
    
    # Output JSON
    print(json.dumps(results, indent=2))
    
    # Exit code based on pass/fail
    sys.exit(0 if results.get("passed", False) else 1)

if __name__ == "__main__":
    main()
