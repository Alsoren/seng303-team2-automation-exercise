import { EMAIL_PREFIX } from './config';

export interface UserData {
  name: string;
  email: string;
  password: string;
  title: 'Mr' | 'Mrs';
  birth_date: string;
  birth_month: string;
  birth_year: string;
  firstname: string;
  lastname: string;
  company: string;
  address1: string;
  address2: string;
  country: string;
  zipcode: string;
  state: string;
  city: string;
  mobile_number: string;
}

let counter = 0;

/** Unique, fake, team2-prefixed email (Team 8 agreement: team2-prefixed accounts only). */
export function uniqueEmail(tag = 'pw'): string {
  counter += 1;
  const stamp = `${Date.now()}${counter}`;
  return `${EMAIL_PREFIX}.${tag}.${stamp}@example.com`;
}

/** Valid fake user for registration (UI) or API 11. Digits-only mobile and zipcode are the valid class. */
export function buildUser(password: string, overrides: Partial<UserData> = {}): UserData {
  const email = overrides.email ?? uniqueEmail('reg');
  return {
    name: 'Team2 Tester',
    email,
    password,
    title: 'Mr',
    birth_date: '15',
    birth_month: 'June',
    birth_year: '1990',
    firstname: 'Team2',
    lastname: 'Tester',
    company: 'Team2 Test Co',
    address1: '1 Test Street',
    address2: 'Block 2',
    country: 'Canada',
    zipcode: '12345',
    state: 'Test State',
    city: 'Test City',
    mobile_number: '5551234567',
    ...overrides,
  };
}

/** Valid payment data (public Visa test number). Expiry must stay in the future. */
export const validCard = {
  nameOnCard: 'Team2 Tester',
  number: '4111111111111111',
  cvc: '123',
  expiryMonth: '06',
  expiryYear: '2027',
};
