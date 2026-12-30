import * as dotenv from 'dotenv';
dotenv.config();

export const BASE_URL = process.env.BASE_URL ?? 'https://automationexercise.com';

// Orders are placed only on the public demo site, whatever BASE_URL says.
export const DEMO_ORIGIN = 'https://automationexercise.com';

export function requireEnv(name: string): string {
  const v = process.env[name];
  if (!v) {
    throw new Error(`Missing environment variable ${name}. Copy .env.example to .env and fill it in.`);
  }
  return v;
}

export function hasEnv(...names: string[]): boolean {
  return names.every((n) => !!process.env[n]);
}

export const EMAIL_PREFIX = process.env.TEAM2_EMAIL_PREFIX ?? 'team2.pw';
