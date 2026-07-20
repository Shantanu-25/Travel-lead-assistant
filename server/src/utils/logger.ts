import pino from 'pino';

export const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  formatters: {
    level: (label) => {
      return { level: label };
    },
  },
  redact: {
    paths: [
      '*.phone',
      '*.email',
      'req.body.phone',
      'req.body.email',
      'customer.phone',
      'customer.email',
      'fieldState.phone',
      'fieldState.email',
      'fieldState.phoneRaw',
    ],
    censor: '[MASKED PII]'
  }
});
