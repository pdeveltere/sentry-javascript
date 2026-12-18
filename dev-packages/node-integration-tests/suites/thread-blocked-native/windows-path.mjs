import { runInThisContext } from 'node:vm';
import * as Sentry from '@sentry/node';
import { eventLoopBlockIntegration } from '@sentry/node-native';
import { longWork } from './long-work.js';

// Give V8 a Windows ESM script URL on every platform.
const block = runInThisContext(
  `global._sentryDebugIds = { [new Error().stack]: 'aaaaaaaa-aaaa-4aaa-aaaa-aaaaaaaaaa' };
   (work) => work();`,
  { filename: 'file:///C:/my%20app/main.mjs' },
);

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  integrations: [eventLoopBlockIntegration()],
});

setTimeout(() => block(longWork), 2000);
