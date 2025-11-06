# 🧪 Test Plan - Cyber Trainer GUI

## Test Scope

This document outlines the comprehensive testing strategy for Cyber Trainer, a GUI-first cybersecurity learning platform.

---

## Test Environments

### Primary Test Environment
- **OS**: Ubuntu 22.04 LTS (Linux)
- **Node.js**: 20.x
- **Electron**: 39.x
- **Display**: 1920x1080

### Secondary Test Environments (Cross-Platform)
- **Windows**: Windows 10/11 (x64)
- **macOS**: macOS 12+ (Intel/Apple Silicon)
- **Linux Variants**: Ubuntu 20.04, Debian 11, Fedora 38

---

## Test Categories

### 1. Functional Testing

#### 1.1 Onboarding Flow
| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|----------------|----------|
| ON-001 | Launch app for first time | Onboarding wizard displays | High |
| ON-002 | Navigate through onboarding steps | Can progress through all 3 steps | High |
| ON-003 | Attempt to proceed without ethics check | Button remains disabled | High |
| ON-004 | Accept ethics commitment | Progresses to intake form | High |
| ON-005 | Click Back button | Returns to previous step | Medium |

#### 1.2 Intake Form
| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|----------------|----------|
| IN-001 | Adjust skill sliders | Values update correctly (0-10) | High |
| IN-002 | Adjust weekly hours slider | Values update correctly (7-40) | High |
| IN-003 | View skill level labels | Display correct level (Beginner/Expert) | Medium |
| IN-004 | Submit intake form | Learning plan generated, navigate to dashboard | High |
| IN-005 | View profile summary | All inputs reflected accurately | Medium |

#### 1.3 Dashboard
| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|----------------|----------|
| DA-001 | View user stats | Level, XP, Streak display correctly | High |
| DA-002 | View progress card | XP bar shows correct percentage | High |
| DA-003 | View scenario cards | All scenarios load and display | High |
| DA-004 | Filter by category | Only selected category scenarios show | Medium |
| DA-005 | Click on available scenario | Launches scenario runner | High |
| DA-006 | Click on locked scenario | Button disabled, shows locked badge | Medium |
| DA-007 | Click on completed scenario | Can replay scenario | Medium |

#### 1.4 Scenario Runner
| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|----------------|----------|
| SR-001 | Start a scenario | Terminal initializes, first step displays | High |
| SR-002 | Type correct command | Success message, XP awarded, next step | High |
| SR-003 | Type incorrect command | Error message, hint offered | High |
| SR-004 | Type "hint" command | Displays hint for current step | Medium |
| SR-005 | Type "clear" command | Terminal screen clears | Low |
| SR-006 | Complete all scenario steps | Completion message, returns to dashboard | High |
| SR-007 | Click Back button | Returns to dashboard without completing | Medium |
| SR-008 | View current objective | Updates for each step | Medium |
| SR-009 | View learning objectives | Displays all objectives correctly | Low |

#### 1.5 Progress Tracking
| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|----------------|----------|
| PR-001 | Earn XP from scenario | XP increases correctly | High |
| PR-002 | Level up | Level increases at 100 XP intervals | High |
| PR-003 | Complete a scenario | Marked as completed, count updates | High |
| PR-004 | View XP progress bar | Fills correctly toward next level | Medium |
| PR-005 | Check streak counter | Updates with daily use | Medium |

### 2. Integration Testing

#### 2.1 IPC Communication
| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|----------------|----------|
| IPC-001 | Store data | electronAPI.store.set works | High |
| IPC-002 | Retrieve data | electronAPI.store.get returns correct data | High |
| IPC-003 | Generate learning plan | autopilot.generatePlan returns valid plan | High |
| IPC-004 | Validate command | scenarios.validateCommand returns result | High |
| IPC-005 | Update user progress | user.updateProgress persists changes | High |

#### 2.2 Backend Modules
| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|----------------|----------|
| BE-001 | AutopilotEngine SWOT analysis | Generates correct strengths/weaknesses | High |
| BE-002 | AutopilotEngine fasttrack | Identifies advanced users correctly | Medium |
| BE-003 | ValidatorEngine command check | Validates commands accurately | High |
| BE-004 | ScenarioManager load scenarios | All scenarios load successfully | High |
| BE-005 | ScenarioManager validate | Returns correct/incorrect appropriately | High |

### 3. UI/UX Testing

#### 3.1 Visual Design
| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|----------------|----------|
| UI-001 | Dark theme consistency | All pages use dark theme | High |
| UI-002 | Typography | Readable fonts, appropriate sizes | High |
| UI-003 | Color scheme | Accent colors (green, blue) consistent | Medium |
| UI-004 | Button states | Hover, active, disabled states work | Medium |
| UI-005 | Animations | Fade-ins, transitions smooth | Low |

#### 3.2 Responsiveness
| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|----------------|----------|
| RE-001 | Minimum size (1024x768) | All content accessible | High |
| RE-002 | Recommended size (1920x1080) | Optimal layout | High |
| RE-003 | Ultra-wide displays | No layout breaks | Medium |
| RE-004 | Resize window | Terminal and content adapt | Medium |

### 4. Terminal Testing

#### 4.1 Terminal Functionality
| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|----------------|----------|
| TE-001 | Terminal initialization | Loads xterm.js correctly | High |
| TE-002 | Text rendering | Monospace font, colors correct | High |
| TE-003 | Command input | Accepts keyboard input | High |
| TE-004 | Command history | Previous outputs preserved | Medium |
| TE-005 | Scrolling | Can scroll through terminal history | Medium |
| TE-006 | FitAddon | Terminal resizes with window | Medium |

### 5. Data Persistence Testing

#### 5.1 Local Storage
| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|----------------|----------|
| ST-001 | Save ethics acceptance | Persists across restarts | High |
| ST-002 | Save intake data | Persists across restarts | High |
| ST-003 | Save user progress | XP, level, streak persist | High |
| ST-004 | Save completed scenarios | Completion state persists | High |
| ST-005 | Clear all data | Reset works correctly | Medium |

### 6. Cross-Platform Testing

#### 6.1 Linux
| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|----------------|----------|
| LX-001 | Launch on Ubuntu 20.04+ | App starts correctly | High |
| LX-002 | AppImage execution | Runs without installation | Medium |
| LX-003 | .deb package installation | Installs and launches | Medium |
| LX-004 | File paths | Correct data directory (~/.config) | High |

#### 6.2 Windows
| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|----------------|----------|
| WIN-001 | Launch on Windows 10 | App starts correctly | High |
| WIN-002 | Launch on Windows 11 | App starts correctly | High |
| WIN-003 | NSIS installer | Installs correctly | Medium |
| WIN-004 | File paths | Correct data directory (%APPDATA%) | High |
| WIN-005 | Fonts rendering | Terminal fonts display correctly | High |

#### 6.3 macOS
| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|----------------|----------|
| MAC-001 | Launch on macOS 12+ | App starts correctly | High |
| MAC-002 | DMG installation | Installs via drag-and-drop | Medium |
| MAC-003 | File paths | Correct data directory (~/Library) | High |
| MAC-004 | Apple Silicon support | Runs natively on M1/M2 | High |

### 7. Error Handling Testing

#### 7.1 Graceful Failures
| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|----------------|----------|
| ER-001 | Corrupted data file | App recovers or shows error | High |
| ER-002 | Missing scenario file | Shows error, doesn't crash | High |
| ER-003 | Invalid command | Clear error message | High |
| ER-004 | Backend IPC failure | Graceful error, retry option | High |

### 8. Performance Testing

#### 8.1 Resource Usage
| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|----------------|----------|
| PE-001 | Memory usage (idle) | < 200MB | Medium |
| PE-002 | Memory usage (active) | < 500MB | Medium |
| PE-003 | CPU usage (idle) | < 5% | Low |
| PE-004 | Launch time | < 3 seconds | Medium |
| PE-005 | Scenario load time | < 1 second | Medium |

### 9. Security Testing

#### 9.1 Safe Operation
| Test ID | Test Case | Expected Result | Priority |
|---------|-----------|----------------|----------|
| SE-001 | No network calls | Verify no outbound traffic | High |
| SE-002 | No system modification | Verify no file system changes outside data dir | High |
| SE-003 | Context isolation | Electron security enabled | High |
| SE-004 | Command sanitization | No code injection possible | High |

---

## Test Execution Plan

### Phase 1: Unit Testing (Developer)
- Test individual components in isolation
- Validate backend logic (autopilot, validator, scenario-manager)
- Test React components

### Phase 2: Integration Testing (Developer)
- Test IPC communication
- Test data flow between frontend and backend
- Test state management

### Phase 3: System Testing (QA)
- Execute all functional test cases
- Cross-platform testing
- UI/UX validation

### Phase 4: User Acceptance Testing (Beta Users)
- Real-world usage scenarios
- Feedback collection
- Edge case discovery

---

## Test Deliverables

1. **Test Execution Log**: Results of all test cases
2. **Bug Reports**: Identified issues with severity levels
3. **QA Report**: Summary of testing with pass/fail metrics
4. **Cross-Platform Notes**: Platform-specific observations

---

## Success Criteria

- ✅ **Critical Path**: 100% pass rate (onboarding, scenario completion, progress tracking)
- ✅ **High Priority**: 95%+ pass rate
- ✅ **Medium Priority**: 90%+ pass rate
- ✅ **Low Priority**: 80%+ pass rate
- ✅ **No Critical Bugs**: Zero showstoppers in production

---

## Test Schedule

- **Unit Testing**: Ongoing during development
- **Integration Testing**: After feature completion
- **System Testing**: Before packaging
- **UAT**: Before public release

---

**Prepared by**: VJ  
**Date**: 2025-11-05  
**Version**: 1.0
