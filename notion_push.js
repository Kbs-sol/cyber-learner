#!/usr/bin/env node
/**
 * notion_push.js
 * Posts daily training tasks to Notion database
 * Respects weekend-free rule and ethics acceptance
 */

const https = require('https');
const fs = require('fs');

// Configuration
const CONFIG = {
  NOTION_TOKEN: process.env.NOTION_TOKEN || 'YOUR_NOTION_INTEGRATION_TOKEN',
  DATABASE_ID: process.env.NOTION_DATABASE_ID || 'YOUR_DATABASE_ID',
  INTAKE_FILE: './intake.json',
  SCHEDULE_FILE: './schedule.csv'
};

/**
 * Check ethics acceptance
 */
function checkEthicsAcceptance() {
  try {
    const intake = JSON.parse(fs.readFileSync(CONFIG.INTAKE_FILE, 'utf8'));
    return intake.learner_responses?.I_WILL_NOT_ATTACK_LIVE_SYSTEMS === true;
  } catch (error) {
    console.error('Error reading intake file:', error.message);
    return false;
  }
}

/**
 * Get today's tasks from schedule
 */
function getTodaysTasks() {
  try {
    const csvContent = fs.readFileSync(CONFIG.SCHEDULE_FILE, 'utf8');
    const lines = csvContent.split('\n');
    const headers = lines[0].split(',');
    
    // Calculate training day
    const today = new Date();
    const startDate = new Date('2025-10-20'); // Should match program start
    const daysSinceStart = Math.floor((today - startDate) / (1000 * 60 * 60 * 24));
    
    const tasks = [];
    for (let i = 1; i < lines.length; i++) {
      const row = lines[i].split(',');
      if (row.length < headers.length) continue;
      
      const task = {};
      headers.forEach((header, index) => {
        task[header.trim()] = row[index]?.trim();
      });
      
      if (parseInt(task.date_offset) === daysSinceStart) {
        tasks.push(task);
      }
    }
    
    return tasks;
  } catch (error) {
    console.error('Error reading schedule:', error.message);
    return [];
  }
}

/**
 * Create Notion page for task
 */
function createNotionPage(task) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({
      parent: { database_id: CONFIG.DATABASE_ID },
      properties: {
        'Task': {
          title: [{ text: { content: task.task_title } }]
        },
        'Domain': {
          select: { name: task.domain }
        },
        'Type': {
          select: { name: task.task_type }
        },
        'Hours': {
          number: parseFloat(task.estimated_hours)
        },
        'Deliverable': {
          rich_text: [{ text: { content: task.deliverable } }]
        },
        'Week': {
          number: parseInt(task.week)
        },
        'Status': {
          select: { name: 'Not Started' }
        }
      }
    });
    
    const options = {
      hostname: 'api.notion.com',
      path: '/v1/pages',
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${CONFIG.NOTION_TOKEN}`,
        'Content-Type': 'application/json',
        'Notion-Version': '2022-06-28'
      }
    };
    
    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        if (res.statusCode === 200) {
          resolve(JSON.parse(body));
        } else {
          reject(new Error(`Notion API error: ${res.statusCode} ${body}`));
        }
      });
    });
    
    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

/**
 * Main function
 */
async function main() {
  console.log('🔄 CyberMastery Notion Integration');
  console.log('='.repeat(50));
  
  // Check ethics
  if (!checkEthicsAcceptance()) {
    console.error('❌ Ethics not accepted - cannot proceed');
    process.exit(1);
  }
  console.log('✅ Ethics acceptance verified');
  
  // Check if weekend
  const today = new Date();
  const dayOfWeek = today.getDay();
  if (dayOfWeek === 0 || dayOfWeek === 6) {
    console.log('ℹ️  Weekend - no tasks to post');
    return;
  }
  
  // Get tasks
  const tasks = getTodaysTasks();
  if (tasks.length === 0) {
    console.log('ℹ️  No tasks scheduled for today');
    return;
  }
  
  console.log(`\n📋 Found ${tasks.length} task(s) for today\n`);
  
  // Post to Notion
  for (const task of tasks) {
    try {
      const page = await createNotionPage(task);
      console.log(`✅ Created: ${task.task_title}`);
    } catch (error) {
      console.error(`❌ Failed to create: ${task.task_title}`);
      console.error(`   Error: ${error.message}`);
    }
  }
  
  console.log('\n' + '='.repeat(50));
  console.log('✅ Notion sync complete');
}

// Run if executed directly
if (require.main === module) {
  main().catch(error => {
    console.error('Fatal error:', error);
    process.exit(1);
  });
}

module.exports = { createNotionPage, getTodaysTasks };
