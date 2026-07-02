function logInfo(...args) {
  console.log('[bidknowledge-client]', ...args);
}

function logError(...args) {
  console.error('[bidknowledge-client]', ...args);
}

module.exports = {
  logError,
  logInfo,
};
