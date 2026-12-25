/**
 * Simple timestamped logger for beginner-friendly console output.
 */
function formatMessage(level, message) {
  const timestamp = new Date().toISOString();
  return `[${timestamp}] [${level}] ${message}`;
}

const logger = {
  info: (message) => console.log(formatMessage('INFO', message)),
  warn: (message) => console.warn(formatMessage('WARN', message)),
  error: (message) => console.error(formatMessage('ERROR', message)),
};

module.exports = logger;
