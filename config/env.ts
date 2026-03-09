import { env as dev } from './env.dev';
import { env as prod } from './env.prod';

const target = (process.env.TARGET_ENV || 'dev').toLowerCase();

export const env = target === 'prod' ? prod : dev;
