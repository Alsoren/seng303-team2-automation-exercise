Below is a proposed QA test suite for Automation Exercise, covering the three requested functional areas, APIs 7–14, browser automation, and Postman API validation.
The test data is fictional, and all email addresses use example.com.

# Automation Exercise – QA Test Suite

**Test Suite ID:** R1  
**Application:** https://automationexercise.com  
**Test Types:** Manual, UI Automation (Playwright), API (Postman)  
**Priority Levels:** High, Medium, Low

## Assumptions

1. The application is accessible and the test environment is operational.
2. Tests requiring an existing account use previously registered test accounts.
3. Registration requires 11 mandatory fields, as specified in the requirements. The exact mandatory-field list will be confirmed against the application's form validation. Title, date of birth, and country are explicitly included in coverage.
4. Company and address2 are populated in test data even if optional.
5. Checkout tests start with at least one product already in the cart. Adding products is a precondition, not a feature under test.
6. Checkout and payment tests use fictional payment information.
7. API requests use `application/x-www-form-urlencoded` for POST, PUT, and DELETE requests, unless otherwise specified.
8. API response codes and messages refer to the documented `responseCode` and `message` fields in the response JSON.
9. API 7 requires a previously registered account.
10. API test execution should use isolated test accounts to avoid conflicts with existing data.

---

# 1. Manual Test Cases

## F1 – Registration and Account Details

### R1-C01 – Validate mandatory registration fields

| Field | Description |
|---|---|
| **ID** | R1-C01 |
| **Feature** | F1 – Registration |
| **Title** | Verify validation of all 11 mandatory registration fields |
| **Preconditions** | User is logged out and is on the registration page. |
| **Test Data** | Name: Alex Morgan; Email: r1.validation@example.com; Password: QaPass!2027. Leave mandatory fields empty. |
| **Steps** | 1. Navigate to Signup / Login. 2. Enter name and email in the signup form. 3. Click Signup. 4. On the account information page, leave mandatory fields empty. 5. Click Create Account. 6. Repeat the test by omitting each mandatory field individually. |
| **Expected Result** | The application prevents registration when a mandatory field is missing. Appropriate validation messages or browser validation are displayed. No account is created. |
| **Priority** | High |

### R1-C02 – Successfully register a new user

| Field | Description |
|---|---|
| **ID** | R1-C02 |
| **Feature** | F1 – Registration |
| **Title** | Verify successful registration with all required information |
| **Preconditions** | User is logged out. The email address has not been registered previously. |
| **Test Data** | Name: Alex Morgan; Email: r1.registration@example.com; Password: QaPass!2027; Title: Mr; DOB: 14/06/1992; First Name: Alex; Last Name: Morgan; Company: QA Solutions; Address1: 25 Test Street; Address2: Suite 4; Country: Canada; State: Ontario; City: Toronto; Zipcode: M5V2T6; Mobile: 4165550123. |
| **Steps** | 1. Open Signup / Login. 2. Enter name and email. 3. Click Signup. 4. Select title. 5. Enter password. 6. Select date, month, and year of birth. 7. Complete personal and address information. 8. Select country. 9. Click Create Account. |
| **Expected Result** | Registration succeeds. The application displays the Account Created confirmation. The user can continue and is logged in successfully. |
| **Priority** | High |

### R1-C03 – Register using an existing email address

| Field | Description |
|---|---|
| **ID** | R1-C03 |
| **Feature** | F1 – Registration |
| **Title** | Verify registration is rejected for an existing email |
| **Preconditions** | An account with `r1.existing@example.com` already exists. User is logged out. |
| **Test Data** | Name: Alex Morgan; Email: r1.existing@example.com; Password: QaPass!2027. |
| **Steps** | 1. Navigate to Signup / Login. 2. Enter the existing name and email. 3. Click Signup. |
| **Expected Result** | Registration is rejected. The application displays an appropriate message, such as "Email Address already exist!". No duplicate account is created. |
| **Priority** | High |

### R1-C04 – Verify account identity after registration

| Field | Description |
|---|---|
| **ID** | R1-C04 |
| **Feature** | F1 – Account Details |
| **Title** | Verify the registered user's identity is displayed after signup |
| **Preconditions** | A new account can be registered. |
| **Test Data** | Name: Taylor Reed; Email: r1.accountdetails@example.com; Password: QaPass!2027. |
| **Steps** | 1. Register a new account with the supplied information. 2. Wait for the Account Created confirmation. 3. Click Continue. 4. Inspect the application header. 5. Verify the logged-in user identity. |
| **Expected Result** | The account is created successfully. The application displays the logged-in user identity, including the registered name. The session remains authenticated. |
| **Priority** | High |

---

## F2 – Login and Logout

### R1-C05 – Login with valid credentials

| Field | Description |
|---|---|
| **ID** | R1-C05 |
| **Feature** | F2 – Login |
| **Title** | Verify login with valid email and password |
| **Preconditions** | An account with valid credentials exists. User is logged out. |
| **Test Data** | Email: r1.login@example.com; Password: QaPass!2027. |
| **Steps** | 1. Navigate to Signup / Login. 2. Locate Login to your account. 3. Enter valid email and password. 4. Click Login. |
| **Expected Result** | Login succeeds. The user is redirected to the application home page. The logged-in username is displayed. |
| **Priority** | High |

### R1-C06 – Login with invalid credentials

| Field | Description |
|---|---|
| **ID** | R1-C06 |
| **Feature** | F2 – Login |
| **Title** | Verify login rejection with invalid credentials |
| **Preconditions** | User is logged out. |
| **Test Data** | Email: r1.invalid@example.com; Password: WrongPass!2027. |
| **Steps** | 1. Navigate to Signup / Login. 2. Enter an invalid email and password. 3. Click Login. |
| **Expected Result** | Login is rejected. The application displays an appropriate error message, such as "Your email or password is incorrect!". The user remains logged out. |
| **Priority** | High |

### R1-C07 – Logout from an authenticated session

| Field | Description |
|---|---|
| **ID** | R1-C07 |
| **Feature** | F2 – Logout |
| **Title** | Verify successful logout |
| **Preconditions** | User is logged in successfully. |
| **Test Data** | Email: r1.login@example.com; Password: QaPass!2027. |
| **Steps** | 1. Log in with valid credentials. 2. Verify the logged-in username. 3. Click Logout. 4. Inspect the resulting page. 5. Attempt to access an authenticated page again. |
| **Expected Result** | The user is logged out. The application displays the login/signup interface. Authenticated access is no longer available without logging in again. |
| **Priority** | High |

### R1-C08 – Verify guest checkout registration prompt

| Field | Description |
|---|---|
| **ID** | R1-C08 |
| **Feature** | F2 – Guest Checkout |
| **Title** | Verify Register/Login prompt for unauthenticated checkout |
| **Preconditions** | User is logged out. At least one product is already in the cart. |
| **Test Data** | Guest session; cart contains one product. |
| **Steps** | 1. Open the cart. 2. Click Proceed To Checkout. 3. Inspect the resulting checkout prompt. |
| **Expected Result** | The application displays a prompt requesting the guest to Register / Login before proceeding with checkout. Both registration and login navigation options are available. |
| **Priority** | High |

---

## F3 – Checkout and Payment

### R1-C09 – Verify checkout address details

| Field | Description |
|---|---|
| **ID** | R1-C09 |
| **Feature** | F3 – Checkout |
| **Title** | Verify delivery and billing addresses against registered account details |
| **Preconditions** | User is logged in. Account has complete address information. At least one product is already in the cart. |
| **Test Data** | Name: Alex Morgan; Address: 25 Test Street, Suite 4; City: Toronto; State: Ontario; Country: Canada; Zipcode: M5V2T6. |
| **Steps** | 1. Open the cart. 2. Click Proceed To Checkout. 3. Inspect the Address Details section. 4. Compare delivery address information with the registered account. 5. Inspect billing address information. |
| **Expected Result** | Delivery and billing address details are displayed correctly. The name, address, city, state, country, and postal code match the registered account information. |
| **Priority** | High |

### R1-C10 – Verify order comment submission

| Field | Description |
|---|---|
| **ID** | R1-C10 |
| **Feature** | F3 – Checkout |
| **Title** | Verify that an order comment can be entered during checkout |
| **Preconditions** | User is logged in and has at least one product in the cart. |
| **Test Data** | Order comment: Please leave the parcel at reception. |
| **Steps** | 1. Open the cart. 2. Click Proceed To Checkout. 3. Locate the order comment field. 4. Enter the supplied comment. 5. Verify the entered text. 6. Continue to Place Order. |
| **Expected Result** | The comment is accepted in the checkout form. The user can continue to the payment page without losing the entered comment during the checkout submission process. |
| **Priority** | Medium |

### R1-C11 – Validate mandatory payment fields

| Field | Description |
|---|---|
| **ID** | R1-C11 |
| **Feature** | F3 – Payment |
| **Title** | Verify validation of all five payment fields |
| **Preconditions** | User has reached the payment page after proceeding through checkout. |
| **Test Data** | Name on Card: Blank; Card Number: Blank; CVC: Blank; Expiration Month: Blank; Expiration Year: Blank. |
| **Steps** | 1. Navigate to the payment page. 2. Leave all five payment fields empty. 3. Click Pay and Confirm Order. 4. Observe the validation response. 5. Repeat by omitting each payment field individually. |
| **Expected Result** | The application prevents payment submission when mandatory payment information is missing. Appropriate validation is displayed, and the order is not confirmed. |
| **Priority** | High |

### R1-C12 – Successfully complete checkout and payment

| Field | Description |
|---|---|
| **ID** | R1-C12 |
| **Feature** | F3 – Payment |
| **Title** | Verify successful payment and order confirmation |
| **Preconditions** | User is logged in and has at least one product in the cart. User has reached the payment page. |
| **Test Data** | Name on Card: Alex Morgan; Card Number: 4111111111111111; CVC: 123; Expiration Month: 12; Expiration Year: 2030. |
| **Steps** | 1. Verify the checkout address and order summary. 2. Click Place Order. 3. Enter the name on the card. 4. Enter the card number. 5. Enter CVC. 6. Enter expiration month and year. 7. Click Pay and Confirm Order. 8. Inspect the confirmation page. |
| **Expected Result** | Payment submission succeeds. The application displays the order confirmation message, such as "Your order has been placed successfully!". The order is confirmed. |
| **Priority** | High |

---

## API Testing – APIs 7–14

**Base URL:** `https://automationexercise.com`

**Content-Type:** `application/x-www-form-urlencoded` for POST, PUT, and DELETE requests.

### R1-C13 – API 7: Verify login with valid credentials

| Field | Description |
|---|---|
| **ID** | R1-C13 |
| **Feature** | API – Login |
| **Title** | Verify API login using valid email and password |
| **Preconditions** | A valid test account exists. |
| **Test Data** | Method: POST; Endpoint: `/api/verifyLogin`; Email: `r1.login@example.com`; Password: `QaPass!2027`. |
| **Steps** | 1. Open Postman. 2. Select POST. 3. Enter the API endpoint. 4. Add email and password as form parameters. 5. Send the request. 6. Inspect the response. |
| **Expected Result** | Response code: `200`. Response message: `"User exists!"`. |
| **Priority** | High |

### R1-C14 – API 8: Verify login without email

| Field | Description |
|---|---|
| **ID** | R1-C14 |
| **Feature** | API – Login Validation |
| **Title** | Verify API response when email is missing |
| **Preconditions** | API is accessible. |
| **Test Data** | Method: POST; Endpoint: `/api/verifyLogin`; Password: `QaPass!2027`; Email: Not provided. |
| **Steps** | 1. Open Postman. 2. Select POST. 3. Enter `/api/verifyLogin`. 4. Add only the password parameter. 5. Send the request. 6. Inspect the response. |
| **Expected Result** | Response code: `400`. Response message: `"Bad request, email or password parameter is missing in POST request."` |
| **Priority** | High |

### R1-C15 – API 9: Verify unsupported DELETE method

| Field | Description |
|---|---|
| **ID** | R1-C15 |
| **Feature** | API – Method Validation |
| **Title** | Verify DELETE is not supported for verifyLogin |
| **Preconditions** | API is accessible. |
| **Test Data** | Method: DELETE; Endpoint: `/api/verifyLogin`; No request parameters. |
| **Steps** | 1. Open Postman. 2. Select DELETE. 3. Enter `/api/verifyLogin`. 4. Send the request. 5. Inspect the response. |
| **Expected Result** | Response code: `405`. Response message: `"This request method is not supported."` |
| **Priority** | High |

### R1-C16 – API 10: Verify login with invalid credentials

| Field | Description |
|---|---|
| **ID** | R1-C16 |
| **Feature** | API – Login Validation |
| **Title** | Verify API response for invalid login credentials |
| **Preconditions** | The supplied account does not exist. |
| **Test Data** | Method: POST; Endpoint: `/api/verifyLogin`; Email: `r1.invalid@example.com`; Password: `WrongPass!2027`. |
| **Steps** | 1. Open Postman. 2. Select POST. 3. Enter the API endpoint. 4. Add invalid email and password. 5. Send the request. 6. Inspect the response. |
| **Expected Result** | Response code: `404`. Response message: `"User not found!"`. |
| **Priority** | High |

### R1-C17 – API 11: Create a user account

| Field | Description |
|---|---|
| **ID** | R1-C17 |
| **Feature** | API – Account Creation |
| **Title** | Verify successful account creation using API |
| **Preconditions** | The supplied email address has not been registered. |
| **Test Data** | Method: POST; Endpoint: `/api/createAccount`. Name: Taylor Reed; Email: `r1.api.create@example.com`; Password: `QaPass!2027`; Title: Mr; Birth Date: 14; Birth Month: 6; Birth Year: 1992; First Name: Taylor; Last Name: Reed; Company: QA Solutions; Address1: 25 Test Street; Address2: Suite 4; Country: Canada; Zipcode: M5V2T6; State: Ontario; City: Toronto; Mobile Number: 4165550123. |
| **Steps** | 1. Open Postman. 2. Select POST. 3. Enter `/api/createAccount`. 4. Add all 17 required API parameters. 5. Send the request. 6. Inspect the response. |
| **Expected Result** | Response code: `201`. Response message: `"User created!"`. A new account is created with the supplied information. |
| **Priority** | High |

### R1-C18 – API 12: Delete a user account

| Field | Description |
|---|---|
| **ID** | R1-C18 |
| **Feature** | API – Account Deletion |
| **Title** | Verify successful account deletion |
| **Preconditions** | An account exists with the supplied email and password. |
| **Test Data** | Method: DELETE; Endpoint: `/api/deleteAccount`; Email: `r1.api.delete@example.com`; Password: `QaPass!2027`. |
| **Steps** | 1. Open Postman. 2. Select DELETE. 3. Enter `/api/deleteAccount`. 4. Add email and password as form parameters. 5. Send the request. 6. Inspect the response. |
| **Expected Result** | Response code: `200`. Response message: `"Account deleted!"`. The account is deleted successfully. |
| **Priority** | High |

### R1-C19 – API 13: Update user account details

| Field | Description |
|---|---|
| **ID** | R1-C19 |
| **Feature** | API – Account Update |
| **Title** | Verify successful account information update |
| **Preconditions** | An account already exists with the supplied email and password. |
| **Test Data** | Method: PUT; Endpoint: `/api/updateAccount`; Name: Taylor Updated; Email: `r1.api.update@example.com`; Password: `QaPass!2027`; Title: Mr; Birth Date: 14; Birth Month: 6; Birth Year: 1992; First Name: Taylor; Last Name: Updated; Company: Updated QA Solutions; Address1: 50 Updated Street; Address2: Suite 8; Country: Canada; Zipcode: M5V2T6; State: Ontario; City: Toronto; Mobile Number: 4165550199. |
| **Steps** | 1. Open Postman. 2. Select PUT. 3. Enter `/api/updateAccount`. 4. Add all 17 required parameters. 5. Send the request. 6. Inspect the response. 7. Use API 14 to verify the updated account details. |
| **Expected Result** | Response code: `200`. Response message: `"User updated!"`. API 14 returns the updated account information. |
| **Priority** | High |

### R1-C20 – API 14: Retrieve user details by email

| Field | Description |
|---|---|
| **ID** | R1-C20 |
| **Feature** | API – User Details |
| **Title** | Verify retrieval of account details using email |
| **Preconditions** | An account exists with the supplied email address. |
| **Test Data** | Method: GET; Endpoint: `/api/getUserDetailByEmail`; Email: `r1.api.update@example.com`. |
| **Steps** | 1. Open Postman. 2. Select GET. 3. Enter `/api/getUserDetailByEmail`. 4. Add the email query parameter. 5. Send the request. 6. Inspect the response JSON. |
| **Expected Result** | Response code: `200`. User details are returned. The response contains the correct email and account information, including the registered name and address. |
| **Priority** | High |

---

# 2. Playwright Tests – TypeScript

**Framework:** Playwright Test  
**Language:** TypeScript  
**Application:** https://automationexercise.com

### Installation and execution

Install Playwright:

```bash
npm init playwright@latest
```

Install the Chromium browser:

```bash
npx playwright install chromium
```

Save the following tests in:

`tests/r1.spec.ts`

Execute:

```bash
npx playwright test tests/r1.spec.ts
```

The following three tests cover registration, login/logout, and guest checkout.

## R1-P1 – Successful user registration

**Objective:** Verify that a new user can register with all required information and that the application displays the account identity after registration.

```typescript
import { test, expect, Page } from '@playwright/test';

const BASE_URL = 'https://automationexercise.com';

const PASSWORD = 'QaPass!2027';

async function registerUser(
  page: Page,
  name: string,
  email: string
) {
  await page.goto(BASE_URL);

  // Navigate to registration
  await page.locator('a[href="/login"]').first().click();

  // Initial signup form
  await page.locator('[data-qa="signup-name"]').fill(name);
  await page.locator('[data-qa="signup-email"]').fill(email);

  await page.locator('[data-qa="signup-button"]').click();

  // Verify account information page
  await expect(
    page.getByText('ENTER ACCOUNT INFORMATION')
  ).toBeVisible();

  // Title
  await page.locator('#id_gender1').check();

  // Password
  await page.locator('#password').fill(PASSWORD);

  // Date of birth
  await page.locator('#days').selectOption('14');
  await page.locator('#months').selectOption('6');
  await page.locator('#years').selectOption('1992');

  // Personal information
  await page.locator('#first_name').fill('Alex');
  await page.locator('#last_name').fill('Morgan');

  // Address information
  await page.locator('#company').fill('QA Solutions');
  await page.locator('#address1').fill('25 Test Street');
  await page.locator('#address2').fill('Suite 4');

  await page.locator('#country').selectOption('Canada');

  await page.locator('#state').fill('Ontario');
  await page.locator('#city').fill('Toronto');
  await page.locator('#zipcode').fill('M5V2T6');
  await page.locator('#mobile_number').fill('4165550123');

  // Create account
  await page.locator('[data-qa="create-account"]').click();

  // Verify account creation
  await expect(
    page.getByText('ACCOUNT CREATED!')
  ).toBeVisible();

  // Continue
  await page.locator('[data-qa="continue-button"]').click();

  // Verify authenticated user identity
  await expect(
    page.locator('a').filter({
      hasText: `Logged in as ${name}`
    })
  ).toBeVisible();
}

test('R1-P1 - Register a new user successfully', async ({ page }) => {

  test.setTimeout(60000);

  const name = 'Alex Morgan';

  const email = `r1.p1.${Date.now()}@example.com`;

  await registerUser(page, name, email);

});
```

**Expected result:**
- Signup form accepts valid information.
- Account is created successfully.
- Account Created confirmation is displayed.
- User is logged in.
- Registered username is visible in the application header.

---

## R1-P2 – Login with valid/invalid credentials and logout

**Objective:** Verify invalid login rejection, successful login, and logout functionality.

```typescript
import { test, expect, Page } from '@playwright/test';

const BASE_URL = 'https://automationexercise.com';

const PASSWORD = 'QaPass!2027';

async function createTestAccount(
  page: Page,
  name: string,
  email: string
) {
  await page.goto(BASE_URL);

  await page.locator('a[href="/login"]').first().click();

  await page.locator('[data-qa="signup-name"]').fill(name);
  await page.locator('[data-qa="signup-email"]').fill(email);

  await page.locator('[data-qa="signup-button"]').click();

  await expect(
    page.getByText('ENTER ACCOUNT INFORMATION')
  ).toBeVisible();

  await page.locator('#id_gender1').check();

  await page.locator('#password').fill(PASSWORD);

  await page.locator('#days').selectOption('14');
  await page.locator('#months').selectOption('6');
  await page.locator('#years').selectOption('1992');

  await page.locator('#first_name').fill('Taylor');
  await page.locator('#last_name').fill('Reed');

  await page.locator('#company').fill('QA Solutions');
  await page.locator('#address1').fill('25 Test Street');
  await page.locator('#address2').fill('Suite 4');

  await page.locator('#country').selectOption('Canada');

  await page.locator('#state').fill('Ontario');
  await page.locator('#city').fill('Toronto');
  await page.locator('#zipcode').fill('M5V2T6');
  await page.locator('#mobile_number').fill('4165550123');

  await page.locator('[data-qa="create-account"]').click();

  await expect(
    page.getByText('ACCOUNT CREATED!')
  ).toBeVisible();

  await page.locator('[data-qa="continue-button"]').click();

  await expect(
    page.locator('a').filter({
      hasText: `Logged in as ${name}`
    })
  ).toBeVisible();

  // Logout so the login scenarios start unauthenticated
  await page.locator('a[href="/logout"]').click();
}

test('R1-P2 - Validate login and logout scenarios', async ({ page }) => {

  test.setTimeout(60000);

  const name = 'Taylor Reed';

  const email = `r1.p2.${Date.now()}@example.com`;

  // Create a valid account for this test
  await createTestAccount(page, name, email);

  // Open login page
  await page.goto(`${BASE_URL}/login`);

  // Scenario 1: Invalid credentials
  const invalidEmail = `r1.invalid.${Date.now()}@example.com`;

  await page.locator('[data-qa="login-email"]').fill(invalidEmail);

  await page.locator('[data-qa="login-password"]').fill('WrongPass!2027');

  await page.locator('[data-qa="login-button"]').click();

  await expect(
    page.getByText('Your email or password is incorrect!')
  ).toBeVisible();

  // Scenario 2: Valid credentials
  await page.locator('[data-qa="login-email"]').fill(email);

  await page.locator('[data-qa="login-password"]').fill(PASSWORD);

  await page.locator('[data-qa="login-button"]').click();

  // Verify successful login
  await expect(
    page.locator('a').filter({
      hasText: `Logged in as ${name}`
    })
  ).toBeVisible();

  // Scenario 3: Logout
  await page.locator('a[href="/logout"]').click();

  // Verify user is logged out
  await expect(
    page.locator('[data-qa="login-email"]')
  ).toBeVisible();

});
```

**Expected result:**
- Invalid credentials are rejected.
- Correct credentials authenticate the user.
- Logged-in username is displayed.
- Logout successfully terminates the authenticated session.
- Login form is displayed after logout.

---

## R1-P3 – Guest checkout registration prompt

**Objective:** Verify that an unauthenticated guest is prompted to register or log in after clicking Proceed To Checkout.

**Precondition:** A product must be available for the cart setup. Adding the product is test preparation only.

```typescript
import { test, expect } from '@playwright/test';

const BASE_URL = 'https://automationexercise.com';

test('R1-P3 - Verify Register/Login prompt for guest checkout', async ({ page }) => {

  test.setTimeout(60000);

  // Start a fresh unauthenticated browser session
  await page.goto(BASE_URL);

  // Navigate directly to an existing product.
  // This is test data preparation, not a product-search test.
  await page.goto(`${BASE_URL}/product_details/1`);

  // Add one product as a checkout precondition
  await page.getByRole('button', {
    name: /Add to cart/i
  }).click();

  // Open cart from the confirmation dialog
  await page.getByRole('link', {
    name: 'View Cart'
  }).click();

  // Verify cart is available
  await expect(
    page.getByText('Shopping Cart')
  ).toBeVisible();

  // Proceed to checkout
  await page.getByRole('link', {
    name: /Proceed To Checkout/i
  }).click();

  // Verify guest registration/login prompt
  await expect(
    page.getByRole('link', {
      name: /Register \/ Login/i
    })
  ).toBeVisible();

});
```

**Expected result:**
- Product is available in the cart.
- Guest can access the cart.
- Clicking Proceed To Checkout displays the registration/login prompt.
- Guest is not allowed to proceed as an authenticated customer without registering or logging in.

---

# 3. Postman API Checks

**Collection Name:** Automation Exercise – R1 API Tests

**Base URL:**

```text
https://automationexercise.com
```

**Common request header:**

```text
Content-Type: application/x-www-form-urlencoded
```

The five Postman checks below cover APIs 7–14. Check R1-A5 also performs the account retrieval, update, and deletion requests through Postman's `pm.sendRequest()`.

## R1-A1 – Verify login with valid credentials

**API:** API 7

| Field | Value |
|---|---|
| ID | R1-A1 |
| Method | POST |
| URL | `{{baseUrl}}/api/verifyLogin` |
| Body Type | x-www-form-urlencoded |

**Request body:**

| Key | Value |
|---|---|
| email | r1.login@example.com |
| password | QaPass!2027 |

**Precondition:** The account must already exist.

**Postman Tests script:**

```javascript
pm.test("R1-A1 - HTTP response is received", function () {
    pm.expect(pm.response.code).to.be.oneOf([200, 201, 400, 404]);
});

pm.test("R1-A1 - Valid login returns User exists", function () {

    const response = pm.response.json();

    pm.expect(response.responseCode).to.eql(200);

    pm.expect(response.message).to.eql("User exists!");

});
```

**Expected result:**

```json
{
    "responseCode": 200,
    "message": "User exists!"
}
```

---

## R1-A2 – Verify login without email

**API:** API 8

| Field | Value |
|---|---|
| ID | R1-A2 |
| Method | POST |
| URL | `{{baseUrl}}/api/verifyLogin` |
| Body Type | x-www-form-urlencoded |

**Request body:**

| Key | Value |
|---|---|
| password | QaPass!2027 |

The email parameter must be omitted.

**Postman Tests script:**

```javascript
pm.test("R1-A2 - Missing email returns bad request", function () {

    const response = pm.response.json();

    pm.expect(response.responseCode).to.eql(400);

    pm.expect(response.message).to.eql(
        "Bad request, email or password parameter is missing in POST request."
    );

});
```

**Expected result:**

```json
{
    "responseCode": 400,
    "message": "Bad request, email or password parameter is missing in POST request."
}
```

---

## R1-A3 – Verify unsupported DELETE method

**API:** API 9

| Field | Value |
|---|---|
| ID | R1-A3 |
| Method | DELETE |
| URL | `{{baseUrl}}/api/verifyLogin` |
| Body | None |

**Request parameters:** None.

**Postman Tests script:**

```javascript
pm.test("R1-A3 - DELETE method is rejected", function () {

    const response = pm.response.json();

    pm.expect(response.responseCode).to.eql(405);

    pm.expect(response.message).to.eql(
        "This request method is not supported."
    );

});
```

**Expected result:**

```json
{
    "responseCode": 405,
    "message": "This request method is not supported."
}
```

---

## R1-A4 – Verify login with invalid credentials

**API:** API 10

| Field | Value |
|---|---|
| ID | R1-A4 |
| Method | POST |
| URL | `{{baseUrl}}/api/verifyLogin` |
| Body Type | x-www-form-urlencoded |

**Request body:**

| Key | Value |
|---|---|
| email | r1.invalid@example.com |
| password | WrongPass!2027 |

**Postman Tests script:**

```javascript
pm.test("R1-A4 - Invalid credentials return User not found", function () {

    const response = pm.response.json();

    pm.expect(response.responseCode).to.eql(404);

    pm.expect(response.message).to.eql("User not found!");

});
```

**Expected result:**

```json
{
    "responseCode": 404,
    "message": "User not found!"
}
```

---

## R1-A5 – Verify account creation, retrieval, update, and deletion

**APIs:** API 11, API 14, API 13, API 12.

This is a sequential API lifecycle check.

The initial request creates an account. The test script then retrieves the account, updates its details, and deletes it.

### Initial request – API 11

| Field | Value |
|---|---|
| ID | R1-A5 |
| Method | POST |
| URL | `{{baseUrl}}/api/createAccount` |
| Body Type | x-www-form-urlencoded |

**Pre-request Script:**

Generate a unique fictional email for each execution:

```javascript
pm.variables.set(
    "r1ApiEmail",
    `r1.api.${Date.now()}@example.com`
);
```

**Request body:**

| Key | Value |
|---|---|
| name | Taylor Reed |
| email | `{{r1ApiEmail}}` |
| password | QaPass!2027 |
| title | Mr |
| birth_date | 14 |
| birth_month | 6 |
| birth_year | 1992 |
| firstname | Taylor |
| lastname | Reed |
| company | QA Solutions |
| address1 | 25 Test Street |
| address2 | Suite 4 |
| country | Canada |
| zipcode | M5V2T6 |
| state | Ontario |
| city | Toronto |
| mobile_number | 4165550123 |

### Postman Tests script

```javascript
const baseUrl =
    pm.environment.get("baseUrl") ||
    "https://automationexercise.com";

const email = pm.variables.get("r1ApiEmail");

const password = "QaPass!2027";

// Helper to create form-urlencoded request bodies
function formBody(data) {

    return {
        mode: "urlencoded",

        urlencoded: Object.entries(data).map(([key, value]) => ({
            key: key,
            value: String(value)
        }))
    };

}

// API 11: Verify account creation
pm.test("R1-A5 - API 11: Account created successfully", function () {

    const response = pm.response.json();

    pm.expect(response.responseCode).to.eql(201);

    pm.expect(response.message).to.eql("User created!");

});

// API 14: Retrieve account details
pm.sendRequest({

    url: `${baseUrl}/api/getUserDetailByEmail?email=${encodeURIComponent(email)}`,

    method: "GET"

}, function (error, response) {

    pm.test("R1-A5 - API 14: Retrieve user details", function () {

        pm.expect(error).to.eql(null);

        const data = response.json();

        pm.expect(data.responseCode).to.eql(200);

        pm.expect(data.user.email).to.eql(email);

        pm.expect(data.user.name).to.eql("Taylor Reed");

    });

    // API 13: Update account details
    pm.sendRequest({

        url: `${baseUrl}/api/updateAccount`,

        method: "PUT",

        header: {
            "Content-Type": "application/x-www-form-urlencoded"
        },

        body: formBody({

            name: "Taylor Updated",

            email: email,

            password: password,

            title: "Mr",

            birth_date: 14,

            birth_month: 6,

            birth_year: 1992,

            firstname: "Taylor",

            lastname: "Updated",

            company: "Updated QA Solutions",

            address1: "50 Updated Street",

            address2: "Suite 8",

            country: "Canada",

            zipcode: "M5V2T6",

            state: "Ontario",

            city: "Toronto",

            mobile_number: "4165550199"

        })

    }, function (updateError, updateResponse) {

        pm.test("R1-A5 - API 13: Update account details", function () {

            pm.expect(updateError).to.eql(null);

            const data = updateResponse.json();

            pm.expect(data.responseCode).to.eql(200);

            pm.expect(data.message).to.eql("User updated!");

        });

        // API 12: Delete the test account
        pm.sendRequest({

            url: `${baseUrl}/api/deleteAccount`,

            method: "DELETE",

            header: {
                "Content-Type": "application/x-www-form-urlencoded"
            },

            body: formBody({

                email: email,

                password: password

            })

        }, function (deleteError, deleteResponse) {

            pm.test("R1-A5 - API 12: Delete account successfully", function () {

                pm.expect(deleteError).to.eql(null);

                const data = deleteResponse.json();

                pm.expect(data.responseCode).to.eql(200);

                pm.expect(data.message).to.eql("Account deleted!");

            });

        });

    });

});
```

**Expected results:**

API 11:

```json
{
    "responseCode": 201,
    "message": "User created!"
}
```

API 14:

```json
{
    "responseCode": 200,
    "user": {
        "name": "Taylor Reed",
        "email": "r1.api@example.com"
    }
}
```

The API 14 response contains additional user details. The email and name shown above illustrate the expected structure.

API 13:

```json
{
    "responseCode": 200,
    "message": "User updated!"
}
```

API 12:

```json
{
    "responseCode": 200,
    "message": "Account deleted!"
}
```

**Important:** The actual API 14 response contains the generated email stored in `r1ApiEmail`, not the illustrative email above.

---

# Test Coverage Summary

| Requirement | Manual Coverage | Playwright Coverage | Postman Coverage |
|---|---|---|---|
| F1 – Registration | R1-C01 to R1-C04 | R1-P1 | R1-A5 |
| F2 – Login and Logout | R1-C05 to R1-C08 | R1-P2, R1-P3 | R1-A1 to R1-A4 |
| F3 – Checkout and Payment | R1-C09 to R1-C12 | R1-P3 (guest checkout only) | N/A |
| API 7 – Verify Login | R1-C13 | N/A | R1-A1 |
| API 8 – Missing Email | R1-C14 | N/A | R1-A2 |
| API 9 – Unsupported DELETE | R1-C15 | N/A | R1-A3 |
| API 10 – Invalid Credentials | R1-C16 | N/A | R1-A4 |
| API 11 – Create Account | R1-C17 | N/A | R1-A5 |
| API 12 – Delete Account | R1-C18 | N/A | R1-A5 |
| API 13 – Update Account | R1-C19 | N/A | R1-A5 |
| API 14 – Get User Details | R1-C20 | N/A | R1-A5 |

### Deliverable Count

| Deliverable | Required | Produced |
|---|---:|---:|
| Manual test cases | 20 | 20 |
| Playwright tests | 3 | 3 |
| Postman checks | 5 | 5 |

**Total: 28 test cases/checks.**

**Execution status:** These are proposed test cases and scripts. They have not been executed. Actual application behavior, selectors, API response structures, and environment-specific validations must be confirmed during execution.

QA recommendation: Before execution, verify the Playwright selectors against the live application and confirm the API response JSON structure, particularly API 14. Also, execute the Postman collection sequentially because R1-A5 creates, updates, and deletes an account.
