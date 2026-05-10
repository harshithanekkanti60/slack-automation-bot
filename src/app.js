require('dotenv').config();

const { App } = require('@slack/bolt');
const axios = require('axios');
const winston = require('winston');

// Logger setup
const logger = winston.createLogger({
  level: 'info',
  transports: [
    new winston.transports.Console()
  ]
});

// Slack App
const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
  socketMode: true,
  appToken: process.env.SLACK_APP_TOKEN
});

// =============================
// HELLO COMMAND
// =============================
app.message('hello', async ({ message, say }) => {

  logger.info(`hello command by ${message.user}`);

  await say(`Hello <@${message.user}> 👋`);
});

// =============================
// BYE COMMAND
// =============================
app.message('bye', async ({ say }) => {

  await say('Goodbye 👋');
});

// =============================
// HELP COMMAND
// =============================
app.message('help', async ({ say }) => {

  await say(`
Available Commands:

• hello
• bye
• help
• joke
• deploy
• status
`);
});

// =============================
// AUTOMATED REPLY
// =============================
app.message(/error/i, async ({ say }) => {

  await say('⚠ Please share the error screenshot and logs.');
});

// =============================
// API INTEGRATION
// RANDOM JOKE API
// =============================
app.message('joke', async ({ say }) => {

  try {

    const response = await axios.get(
      'https://official-joke-api.appspot.com/random_joke'
    );

    const joke = `${response.data.setup}\n${response.data.punchline}`;

    await say(joke);

  } catch (error) {

    logger.error(error);

    await say('Failed to fetch joke.');
  }
});

// =============================
// WORKFLOW AUTOMATION
// =============================
app.message('deploy', async ({ say }) => {

  await say('🚀 Deployment process started...');
});

// =============================
// STATUS COMMAND
// =============================
app.message('status', async ({ say }) => {

  await say('✅ System is operational.');
});

// =============================
// AI STYLE RESPONSE
// =============================
app.message('ai', async ({ say }) => {

  await say(`
🤖 AI Assistant Response:

System health looks good.
No critical alerts detected.
`);
});

// =============================
// JIRA INTEGRATION PLACEHOLDER
// =============================
app.message('create jira', async ({ say }) => {

  await say('🎫 Jira ticket creation feature coming soon.');
});

// =============================
// SERVICENOW PLACEHOLDER
// =============================
app.message('incident', async ({ say }) => {

  await say('📌 ServiceNow incident creation started.');
});

// =============================
// START APP
// =============================
(async () => {

  await app.start(process.env.PORT || 3000);

  console.log('⚡ Bot is running!');
})();