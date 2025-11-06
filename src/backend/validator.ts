interface ValidationCheck {
  type: string;
  weight: number;
  value?: any;
  keywords?: string[];
  expected?: any;
}

interface ArtifactDefinition {
  name: string;
  points: number;
  checks: ValidationCheck[];
}

interface ValidationResult {
  artifact: string;
  max_points: number;
  earned_points: number;
  checks: Array<{
    type: string;
    passed: boolean;
    score: number;
    weight: number;
    earned: number;
    message?: string;
  }>;
  passed: boolean;
}

export class ValidatorEngine {
  async validate(artifactData: any, rubric: ArtifactDefinition): Promise<ValidationResult> {
    const result: ValidationResult = {
      artifact: rubric.name,
      max_points: rubric.points,
      earned_points: 0,
      checks: [],
      passed: false
    };

    for (const check of rubric.checks) {
      const { passed, score, message } = await this.executeCheck(check, artifactData);
      
      const earned = (score / 100) * check.weight;
      result.earned_points += earned;
      
      result.checks.push({
        type: check.type,
        passed,
        score,
        weight: check.weight,
        earned,
        message
      });
    }

    result.earned_points = Math.round(result.earned_points * 100) / 100;
    result.passed = result.earned_points >= (rubric.points * 0.7);

    return result;
  }

  private async executeCheck(
    check: ValidationCheck, 
    data: any
  ): Promise<{ passed: boolean; score: number; message?: string }> {
    switch (check.type) {
      case 'command_sequence':
        return this.checkCommandSequence(data, check);
      
      case 'contains_keywords':
        return this.checkContainsKeywords(data, check.keywords || []);
      
      case 'flag_format':
        return this.checkFlagFormat(data, check.expected);
      
      case 'min_length':
        return this.checkMinLength(data, check.value);
      
      case 'correct_output':
        return this.checkCorrectOutput(data, check.expected);
      
      default:
        return { passed: false, score: 0, message: 'Unknown check type' };
    }
  }

  private checkCommandSequence(
    data: any, 
    check: ValidationCheck
  ): { passed: boolean; score: number; message?: string } {
    if (!data || !data.command) {
      return { passed: false, score: 0, message: 'No command provided' };
    }

    const expectedCommands = check.expected || [];
    const userCommand = data.command.trim();
    
    // Check if command matches any expected pattern
    for (const expected of expectedCommands) {
      if (this.commandMatches(userCommand, expected)) {
        return { passed: true, score: 100, message: 'Command correct!' };
      }
    }

    return { 
      passed: false, 
      score: 0, 
      message: `Expected one of: ${expectedCommands.join(' or ')}` 
    };
  }

  private commandMatches(userCommand: string, expectedPattern: string): boolean {
    // Simple pattern matching - can be enhanced with regex
    const userParts = userCommand.toLowerCase().split(/\s+/);
    const expectedParts = expectedPattern.toLowerCase().split(/\s+/);

    // Check if main command matches
    if (userParts[0] !== expectedParts[0]) {
      return false;
    }

    // Check if expected flags/arguments are present (order-agnostic for flags)
    for (let i = 1; i < expectedParts.length; i++) {
      if (expectedParts[i].startsWith('-')) {
        // It's a flag, check if it exists anywhere
        if (!userParts.includes(expectedParts[i])) {
          return false;
        }
      } else {
        // It's an argument, check if it exists
        if (!userParts.includes(expectedParts[i])) {
          return false;
        }
      }
    }

    return true;
  }

  private checkContainsKeywords(
    data: any, 
    keywords: string[]
  ): { passed: boolean; score: number; message?: string } {
    if (!data || !data.content) {
      return { passed: false, score: 0, message: 'No content provided' };
    }

    const content = data.content.toLowerCase();
    const foundKeywords = keywords.filter(kw => content.includes(kw.toLowerCase()));
    const score = Math.round((foundKeywords.length / keywords.length) * 100);
    
    return {
      passed: foundKeywords.length === keywords.length,
      score,
      message: `Found ${foundKeywords.length}/${keywords.length} keywords`
    };
  }

  private checkFlagFormat(
    data: any, 
    expectedFlag: string
  ): { passed: boolean; score: number; message?: string } {
    if (!data || !data.flag) {
      return { passed: false, score: 0, message: 'No flag provided' };
    }

    const userFlag = data.flag.trim();
    const passed = userFlag === expectedFlag;
    
    return {
      passed,
      score: passed ? 100 : 0,
      message: passed ? 'Flag correct!' : 'Flag incorrect'
    };
  }

  private checkMinLength(
    data: any, 
    minLength: number
  ): { passed: boolean; score: number; message?: string } {
    if (!data || !data.content) {
      return { passed: false, score: 0, message: 'No content provided' };
    }

    const length = data.content.length;
    const passed = length >= minLength;
    const score = passed ? 100 : Math.round((length / minLength) * 100);
    
    return {
      passed,
      score: Math.min(score, 100),
      message: `Length: ${length}/${minLength} characters`
    };
  }

  private checkCorrectOutput(
    data: any, 
    expectedOutput: any
  ): { passed: boolean; score: number; message?: string } {
    if (!data || !data.output) {
      return { passed: false, score: 0, message: 'No output provided' };
    }

    const userOutput = data.output.trim().toLowerCase();
    const expected = expectedOutput.toLowerCase();
    
    // Fuzzy match - check if expected output is contained
    const passed = userOutput.includes(expected) || expected.includes(userOutput);
    
    return {
      passed,
      score: passed ? 100 : 0,
      message: passed ? 'Output matches!' : 'Output does not match expected'
    };
  }
}
