import { randomUUID } from 'node:crypto';
import * as dotenv from 'dotenv';
dotenv.config();

export const BASE_URL = process.env.BASE_URL ?? 'https://automationexercise.com';

// Orders are placed only on the public demo site, whatever BASE_URL says.
export const DEMO_ORIGIN = 'https://automationexercise.com';

// Every account in this suite is created by a test and deleted after it, so the password is made up for each run.
// The shared team password and the shared accounts T2-01 to T2-07 are not used.
export const THROWAWAY_PASSWORD = `T2-${randomUUID().slice(0, 13)}`;

export const EMAIL_PREFIX = process.env.TEAM2_EMAIL_PREFIX ?? 'team2.pw';
