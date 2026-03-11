export const logger = {
  info(message, meta) {
    this._log('INFO', message, meta)
  },
  warn(message, meta) {
    this._log('WARN', message, meta)
  },
  error(message, meta) {
    this._log('ERROR', message, meta)
  },
  _log(level, message, meta) {
    const time = new Date().toISOString().slice(11, 19) // HH:MM:SS
    const browserName = browser?.capabilities?.browserName ?? ''
    const metaText = meta ? ` | ${JSON.stringify(meta)}` : ''
    // eslint-disable-next-line no-console
    console.log(`${time} ${level}${browserName ? ` [${browserName}]` : ''} - ${message}${metaText}`)
  }
}

