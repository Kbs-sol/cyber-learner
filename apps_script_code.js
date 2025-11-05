/**
 * 47_CyberMastery_Reminder - Google Apps Script
 * 
 * Automated daily reminder system for CyberMastery training
 * ETHICS GATE: Refuses to run if I_WILL_NOT_ATTACK_LIVE_SYSTEMS != true
 */

// Configuration
const CONFIG = {
  LEARNER_ID: '47',
  LEARNER_EMAIL: Session.getActiveUser().getEmail(), // Auto-detect
  DRIVE_FOLDER_NAME: '47-CyberMastery',
  INTAKE_FILE_NAME: 'intake.json',
  SCHEDULE_FILE_NAME: 'schedule.csv'
};

/**
 * Main function - runs on daily trigger (Mon-Fri)
 */
function dailyReminder() {
  Logger.log('Starting daily reminder check...');
  
  // Get current day
  const today = new Date();
  const dayOfWeek = today.getDay(); // 0=Sunday, 6=Saturday
  
  // Check if ethics accepted
  if (!checkEthicsAcceptance()) {
    Logger.log('Ethics not accepted - skipping reminder');
    return;
  }
  
  // Check if weekend
  const allowWeekendPersonal = getAllowWeekendPersonal();
  if ((dayOfWeek === 0 || dayOfWeek === 6) && !allowWeekendPersonal) {
    Logger.log('Weekend - no reminders scheduled');
    return;
  }
  
  // Get today's tasks
  const tasks = getTodaysTasks(today);
  
  if (tasks.length === 0) {
    Logger.log('No tasks scheduled for today');
    return;
  }
  
  // Send reminder email
  sendReminderEmail(tasks, today);
  Logger.log('Reminder sent successfully');
}

/**
 * Check if ethics statement has been accepted
 */
function checkEthicsAcceptance() {
  try {
    const folder = getDriveFolder(CONFIG.DRIVE_FOLDER_NAME);
    if (!folder) {
      Logger.log('Drive folder not found');
      return false;
    }
    
    const intakeFile = getFileInFolder(folder, CONFIG.INTAKE_FILE_NAME);
    if (!intakeFile) {
      Logger.log('intake.json not found');
      return false;
    }
    
    const content = intakeFile.getBlob().getDataAsString();
    const intake = JSON.parse(content);
    
    const accepted = intake.learner_responses?.I_WILL_NOT_ATTACK_LIVE_SYSTEMS || false;
    Logger.log('Ethics acceptance: ' + accepted);
    
    return accepted;
  } catch (e) {
    Logger.log('Error checking ethics: ' + e.message);
    return false;
  }
}

/**
 * Get allow_weekend_personal setting
 */
function getAllowWeekendPersonal() {
  try {
    const folder = getDriveFolder(CONFIG.DRIVE_FOLDER_NAME);
    const intakeFile = getFileInFolder(folder, CONFIG.INTAKE_FILE_NAME);
    
    if (!intakeFile) return false;
    
    const content = intakeFile.getBlob().getDataAsString();
    const intake = JSON.parse(content);
    
    return intake.learner_responses?.allow_weekend_personal || false;
  } catch (e) {
    Logger.log('Error getting weekend setting: ' + e.message);
    return false;
  }
}

/**
 * Get tasks scheduled for today
 */
function getTodaysTasks(date) {
  try {
    const folder = getDriveFolder(CONFIG.DRIVE_FOLDER_NAME);
    const scheduleFile = getFileInFolder(folder, CONFIG.SCHEDULE_FILE_NAME);
    
    if (!scheduleFile) {
      Logger.log('schedule.csv not found');
      return [];
    }
    
    const csvContent = scheduleFile.getBlob().getDataAsString();
    const lines = csvContent.split('\n');
    const headers = lines[0].split(',');
    
    // Calculate current training day (days since program start)
    // This is simplified - in production, store start_date in intake.json
    const startDate = new Date('2025-10-20'); // Default start
    const daysSinceStart = Math.floor((date - startDate) / (1000 * 60 * 60 * 24));
    
    const tasks = [];
    for (let i = 1; i < lines.length; i++) {
      const row = lines[i].split(',');
      if (row.length < headers.length) continue;
      
      const task = {};
      headers.forEach((header, index) => {
        task[header.trim()] = row[index]?.trim();
      });
      
      // Check if this task is scheduled for today
      if (parseInt(task.date_offset) === daysSinceStart) {
        tasks.push(task);
      }
    }
    
    return tasks;
  } catch (e) {
    Logger.log('Error getting tasks: ' + e.message);
    return [];
  }
}

/**
 * Send reminder email with today's tasks
 */
function sendReminderEmail(tasks, date) {
  const subject = `🔒 CyberMastery Training - ${date.toDateString()}`;
  
  let body = `Good morning!\n\n`;
  body += `Here are your scheduled training tasks for today:\n\n`;
  
  tasks.forEach((task, index) => {
    body += `${index + 1}. ${task.task_title}\n`;
    body += `   Domain: ${task.domain}\n`;
    body += `   Type: ${task.task_type}\n`;
    body += `   Estimated Time: ${task.estimated_hours} hours\n`;
    body += `   Deliverable: ${task.deliverable}\n\n`;
  });
  
  body += `\nRemember:\n`;
  body += `✅ Complete all tasks before end of day\n`;
  body += `✅ Submit artifacts for validation\n`;
  body += `✅ Log progress in progress_template.csv\n\n`;
  
  body += `Ethics Reminder: All activities must be performed on authorized systems only.\n\n`;
  body += `Good luck with your training!\n`;
  body += `- CyberMastery Automation`;
  
  try {
    MailApp.sendEmail({
      to: CONFIG.LEARNER_EMAIL,
      subject: subject,
      body: body
    });
  } catch (e) {
    Logger.log('Error sending email: ' + e.message);
  }
}

/**
 * Helper: Get Drive folder by name
 */
function getDriveFolder(folderName) {
  const folders = DriveApp.getFoldersByName(folderName);
  return folders.hasNext() ? folders.next() : null;
}

/**
 * Helper: Get file in folder by name
 */
function getFileInFolder(folder, fileName) {
  const files = folder.getFilesByName(fileName);
  return files.hasNext() ? files.next() : null;
}

/**
 * Web endpoint for testing
 */
function doGet(e) {
  return ContentService.createTextOutput(
    JSON.stringify({
      status: 'ok',
      message: 'CyberMastery reminder system is running',
      ethics_accepted: checkEthicsAcceptance()
    })
  ).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Setup function - creates daily trigger (run once)
 */
function setupDailyTrigger() {
  // Delete existing triggers
  const triggers = ScriptApp.getProjectTriggers();
  triggers.forEach(trigger => ScriptApp.deleteTrigger(trigger));
  
  // Create new daily trigger at 9 AM
  ScriptApp.newTrigger('dailyReminder')
    .timeBased()
    .everyDays(1)
    .atHour(9)
    .create();
  
  Logger.log('Daily trigger created for 9:00 AM');
}
