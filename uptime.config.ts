// This is a simplified example config file for quickstart
// Some not frequently used features are omitted/commented out here
// For a full-featured example, please refer to `uptime.config.full.ts`

// Don't edit this line
import { MaintenanceConfig, PageConfig, WorkerConfig } from './types/config'

const pageConfig: PageConfig = {
  // Title for your status page
  title: "Chorus Status Page",
  // Links shown at the header of your status page, could set `highlight` to `true`
  links: [
    { link: 'https://chorus.eu.org', label: 'Chorus' },
    { link: 'mailto:thihazaw@chorus.eu.org', label: 'Email Me', highlight: true },
  ],
}

const workerConfig: WorkerConfig = {
  // Define all your monitors here
  monitors: [
    // Example HTTP Monitor
    {
      // `id` should be unique, history will be kept if the `id` remains constant
      id: 'chorus_web',
      // `name` is used at status page and callback message
      name: 'Chorus Website',
      // `method` should be a valid HTTP Method
      method: 'GET',
      // `target` is a valid URL
      target: 'https://chorus.eu.org',
      // [OPTIONAL] `tooltip` is ONLY used at status page to show a tooltip
      tooltip: 'Chorus Website',
      // [OPTIONAL] `statusPageLink` is ONLY used for clickable link at status page
      statusPageLink: 'https://chorus.eu.org',
      // [OPTIONAL] `expectedCodes` is an array of acceptable HTTP response codes, if not specified, default to 2xx
      expectedCodes: [200],
      // [OPTIONAL] `timeout` in millisecond, if not specified, default to 10000
      timeout: 10000,
    },
    {
      id: 'homietv_web',
      name: 'Homie TV',
      method: 'GET',
      target: 'https://homietv.com',
      statusPageLink: 'https://homietv.com',
      expectedCodes: [200],
      timeout: 10000,
    },
    {
      id: 'Teldrive_web',
      name: 'Teldrive',
      method: 'GET',
      target: 'https://teldrive.techpro.eu.org/',
      statusPageLink: 'https://teldrive.techpro.eu.org/',
      expectedCodes: [200],
      timeout: 10000,
    },
    {
      id: 'chdlguard_bot',
      name: 'CHDL Guard Bot',
      method: 'GET',
      target: 'https://api.telegram.org/bot__CHDLGUARD_BOT_TOKEN__/getMe',
      statusPageLink: 'https://t.me/chdlguardbot',
      expectedCodes: [200],
      timeout: 10000,
    },
    {
      id: 'hires_support_bot',
      name: 'Hi-Res Support Bot',
      method: 'GET',
      target: 'https://api.telegram.org/bot__HIRES_SUPPORT_BOT_TOKEN__/getMe',
      statusPageLink: 'https://t.me/HiResSupportBot',
      expectedCodes: [200],
      timeout: 10000,
    },
    {
      id: 'DL_bot',
      name: 'DL Bot',
      method: 'GET',
      target: 'https://api.telegram.org/bot__HIRES_SUPPORT_BOT_TOKEN__/getMe',
      statusPageLink: 'https://t.me/DlZip_bot',
      expectedCodes: [200],
      timeout: 10000,
    },
    {
      id: 'Tidal__User_3_bot',
      name: 'Tidal User 3 Bot',
      method: 'GET',
      target: 'https://api.telegram.org/bot__HIRES_SUPPORT_BOT_TOKEN__/getMe',
      statusPageLink: 'https://t.me/tduser3bot',
      expectedCodes: [200],
      timeout: 10000,
    },
    {
      id: 'Tidal__User_Bot_2_bot',
      name: 'Tidal User Bot 2',
      method: 'GET',
      target: 'https://api.telegram.org/bot__HIRES_SUPPORT_BOT_TOKEN__/getMe',
      statusPageLink: 'https://t.me/TidalUser2_bot',
      expectedCodes: [200],
      timeout: 10000,
    }, 
  ],
  // [Optional] Notification settings
  notification: {
    // [Optional] Notification webhook settings, if not specified, no notification will be sent
    // More info at Wiki: https://github.com/lyc8503/UptimeFlare/wiki/Setup-notification
    webhook: {
      // [Required] webhook URL (example: Telegram Bot API)
      url: 'https://api.telegram.org/bot__TELEGRAM_BOT_TOKEN__/sendMessage',
      // [Optional] HTTP method, default to 'GET' for payloadType=param, 'POST' otherwise
      method: 'POST',
      // [Required] Specify how to encode the payload
      payloadType: 'x-www-form-urlencoded',
      // [Required] payload to be sent
      // $MSG will be replaced with the human-readable notification message
      payload: {
        chat_id: '__TELEGRAM_CHAT_ID__',
        text: '$MSG',
      },
      // [Optional] timeout calling this webhook, in millisecond, default to 5000
      timeout: 10000,
    },
    // [Optional] timezone used in notification messages, default to "Etc/GMT"
    timeZone: 'Asia/Yangon',
    // [Optional] grace period in minutes before sending a notification
    gracePeriod: 3,
  },
}

// You can define multiple maintenances here
const maintenances: MaintenanceConfig[] = []

// Don't edit this line
export { maintenances, pageConfig, workerConfig }
