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

export interface SignupForm {
  title: 'Mr' | 'Mrs';
  name: string;
  email: string;
  password: string;
  day: string;
  month: string;
  year: string;
  firstName: string;
  lastName: string;
  company: string;
  address1: string;
  address2: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobile: string;
}

export interface Card {
  nameOnCard: string;
  number: string;
  cvc: string;
  expiryMonth: string;
  expiryYear: string;
}

/** Test ids (data-qa) of the payment fields. */
export type CardField = 'name-on-card' | 'card-number' | 'cvc' | 'expiry-month' | 'expiry-year';

export interface InvalidPayment {
  id: string;
  title: string;
  change: Partial<Card>;
  field: CardField;
  label: RegExp;
  defect: string;
}

let counter = 0;

export function uniqueEmail(tag = 'pw'): string {
  counter += 1;
  const stamp = `${Date.now()}${counter}`;
  return `${EMAIL_PREFIX}.${tag}.${stamp}@example.com`;
}

/** Same data as account T2-01 in Test Data v1.1, so the expected results of the frozen cases stay the same. */
export function buildUser(password: string, overrides: Partial<UserData> = {}): UserData {
  const email = overrides.email ?? uniqueEmail('user');
  return {
    name: 'Team2 Tester01',
    email,
    password,
    title: 'Mr',
    birth_date: '10',
    birth_month: 'January',
    birth_year: '2001',
    firstname: 'Tester01',
    lastname: 'Team2',
    company: 'Team2 QA',
    address1: '101 Test Street',
    address2: 'Apt 1',
    country: 'United States',
    zipcode: '73301',
    state: 'Texas',
    city: 'Austin',
    mobile_number: '5125550101',
    ...overrides,
  };
}

// TC-LOGIN-002 and TC-LOGIN-003 inputs. Neither value belongs to an account.
export const wrongPassword = 'WrongPass!1';
export const unregisteredEmail = 'team2.notregistered@example.com';

// TC-REG-016 input
export const duplicateSignupName = 'Team2 Dup';

export const validCard: Card = {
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
): SignupForm {
  return {
    title: 'Mr',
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

// Risk R1: card data that the payment form should reject. All of these cases fail because of open defects.
// Each case changes one value of validCard.
export const invalidPayments = [
  {
    id: '002',
    title: 'letters in card number',
    change: { number: 'abcd' },
    field: 'card-number',
    label: /card\s*(number|no\b)/i,
    defect: 'DEF-011: letters in card number accepted (manual runs 40, 46)',
  },
  {
    id: '003',
    title: '15-digit Visa number',
    change: { number: '411111111111111' },
    field: 'card-number',
    label: /card\s*(number|no\b)/i,
    defect: 'DEF-012: 15-digit card number accepted (manual runs 47, 48, 119)',
  },
  {
    id: '004',
    title: '17-digit card number',
    change: { number: '41111111111111111' },
    field: 'card-number',
    label: /card\s*(number|no\b)/i,
    defect: 'DEF-012: 17-digit card number accepted (manual runs 49, 50, 120)',
  },
  {
    id: '007',
    title: 'two-digit CVC',
    change: { cvc: '12' },
    field: 'cvc',
    label: /cvc|cvv|security code/i,
    defect: 'DEF-022: 2-digit CVC accepted (manual runs 57, 80)',
  },
  {
    id: '008',
    title: 'four-digit CVC',
    change: { cvc: '1234' },
    field: 'cvc',
    label: /cvc|cvv|security code/i,
    defect: 'DEF-022: 4-digit CVC accepted (manual runs 58, 83)',
  },
  {
    id: '009',
    title: 'letters in CVC',
    change: { cvc: 'abc' },
    field: 'cvc',
    label: /cvc|cvv|security code/i,
    defect: 'DEF-022: letters in CVC accepted (manual runs 59, 85)',
  },
  {
    id: '011',
    title: 'expiry month 00',
    change: { expiryMonth: '00' },
    field: 'expiry-month',
    label: /month|\bmm\b/i,
    defect: 'DEF-013: expiry month 00 accepted (manual runs 41, 81, 115)',
  },
  {
    id: '014',
    title: 'expiry month 13',
    change: { expiryMonth: '13' },
    field: 'expiry-month',
    label: /month|\bmm\b/i,
    defect: 'DEF-013: expiry month 13 accepted (manual runs 44, 82, 96, 116)',
  },
  {
    id: '016',
    title: 'an expired card (06/2025)',
    change: { expiryYear: '2025' },
    field: 'expiry-year',
    label: /year|\byyyy\b|expir/i,
    defect: 'DEF-017: expired card accepted (manual runs 63, 84, 117)',
  },
  {
    id: '018',
    title: 'letters in expiry year',
    change: { expiryYear: 'abcd' },
    field: 'expiry-year',
    label: /year|\byyyy\b|expir/i,
    defect: 'DEF-018: letters in expiry year accepted (manual runs 64, 86, 118)',
  },
  {
    id: '031',
    title: 'a card number that fails the Luhn check',
    change: { number: '4111111111111112' },
    field: 'card-number',
    label: /card\s*(number|no\b)/i,
    defect: 'DEF-020: card number failing the Luhn check accepted (manual runs 76, 111)',
  },
  {
    id: '032',
    title: 'digits only in Name on Card',
    change: { nameOnCard: '12345' },
    field: 'name-on-card',
    label: /name\s*on\s*card|card\s*holder/i,
    defect: 'DEF-021: digits-only name accepted (manual runs 77, 112)',
  },
] as const satisfies readonly InvalidPayment[];

// TC-CHK-021 inputs from the frozen Manual Suite v1.0, except email and password.
export const updatedDetails: Omit<UserData, 'email' | 'password'> = {
  name: 'Team2 Tester02',
  title: 'Mrs',
  birth_date: '11',
  birth_month: '01',
  birth_year: '2002',
  firstname: 'Tester02',
  lastname: 'Team2',
  company: 'Team2 QA',
  address1: '202 Updated Avenue',
  address2: 'Apt 2',
  country: 'United States',
  state: 'Texas',
  city: 'Dallas',
  zipcode: '75201',
  mobile_number: '5125550102',
};
