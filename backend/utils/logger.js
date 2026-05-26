import fs from 'fs';

const logDir = './logs';
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir);
}

const logger = {
  info: (message) => {
    const timestamp = new Date().toISOString();
    const log = `[${timestamp}] INFO: ${message}`;
    console.log(log);
    fs.appendFileSync(`${logDir}/aizen.log`, log + '\n');
  },
  error: (message, error) => {
    const timestamp = new Date().toISOString();
    const log = `[${timestamp}] ERROR: ${message} ${error ? error.toString() : ''}`;
    console.error(log);
    fs.appendFileSync(`${logDir}/aizen.log`, log + '\n');
  },
  warn: (message) => {
    const timestamp = new Date().toISOString();
    const log = `[${timestamp}] WARN: ${message}`;
    console.warn(log);
    fs.appendFileSync(`${logDir}/aizen.log`, log + '\n');
  }
};

export default logger;
