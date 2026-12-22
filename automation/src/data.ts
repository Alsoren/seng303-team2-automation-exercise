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

export function uniqueEmail(tag = 'pw'): string {
  counter += 1;
  const stamp = `${Date.now()}${counter}`;
  return `${EMAIL_PREFIX}.${tag}.${stamp}@example.com`;
}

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

export const validCard = {
  nameOnCard: 'Team2 Tester',
  number: '4111111111111111',
  cvc: '123',
  expiryMonth: '06',
  expiryYear: '2027',
};


export function regCaseInput(
  password: string,
  email: string,
  overrides: Partial<{ zipcode: string; mobile: string }> = {},
) {
  return {
    title: 'Mr' as const,
    name: 'Team2 Reg',
    email,
    password,
    day: '10',
    month: 'January',
    year: '2001',
    firstName: 'Tester01',
    lastName: 'Team2',
    company: 'Team2 QA',
    address1: '101 Test Street',
    address2: 'Apt 1',
    country: 'United States',
    state: 'Texas',
    city: 'Austin',
    zipcode: '73301',
    mobile: '5125550101',
    ...overrides,
  };
}
