# Login Test Cases

## Test Suite Information
- **Module:** Login (Investor Portal Authentication)
- **Framework:** Playwright with TypeScript
- **Test File:** `tests/login.spec.ts`
- **Page Object:** `Pages/LoginPage.ts`
- **Locators:** `locators/LoginLocators.ts`
- **Total Test Cases:** 8
- **Environments:** Staging (Vercel)
- **Page URL:** `https://53stations-git-staging-imaginary-space.vercel.app`

---

## Automation Status

| Test ID | Test Name | Priority | Status |
|---------|-----------|----------|--------|
| PCL001 | Valid credentials should login successfully | P0 | ✅ Automated |
| PCL002 | Invalid email should show error and keep modal open | P1 | 📋 Documented |
| PCL003 | Wrong password should show error and keep modal open | P1 | 📋 Documented |
| PCL004 | Both invalid credentials should show error | P1 | 📋 Documented |
| PCL005 | Empty email should not allow login | P1 | 📋 Documented |
| PCL006 | Empty password should not allow login | P1 | 📋 Documented |
| PCL007 | Both fields empty should not allow login | P2 | 📋 Documented |
| PCL008 | Clicking Forgot Password should open password reset flow | P2 | 📋 Documented |

---

## Feature Overview

The Investor Portal login flow consists of:
1. **Landing page** — at the Vercel staging URL, showing an "Investor Sign In" button
2. **Login modal** — opens when clicking "Investor Sign In", contains email + password fields and a "Sign In" submit button
3. **Authentication** — submits credentials; on success redirects to `/dashboard`; on failure shows an inline error message and keeps the modal open
4. **Vercel protection** — the staging environment is protected by Vercel deployment auth (Google SSO). A session is saved to `playwright/.auth/vercel.json` and reused across all test runs via `storageState`

### Login Modal Locators

| Element | Locator |
|---------|---------|
| Landing page "Investor Sign In" button | `button[name="Investor Sign In"]` |
| Email input | `//input[@type='email']` |
| Password input | `placeholder="Enter your password"` |
| Submit button | `[data-testid="login-sign-in-button"]` |
| Forgot Password button | `button` with text "Forgot password?" |
| Modal heading | `h2` with text "Welcome Back" |
| Error message | Text "Invalid email or password" |

---

## Test Cases

---

### TC PCL001 — Valid credentials should login successfully

| Field | Detail |
|-------|--------|
| **Test ID** | PCL001 |
| **Scenario** | Successful login with valid credentials |
| **Description** | Verify that entering valid email and password logs the investor in and redirects to the dashboard |
| **Priority** | P0 |
| **Type** | Functional / Happy Path |

**Pre-conditions:**
- Vercel session is saved (`playwright/.auth/vercel.json` exists and is valid)
- Valid investor credentials are set in `.env` as `APP_EMAIL` and `APP_PASSWORD`

**Testing Steps:**
1. Navigate to the portal landing page
2. Click "Investor Sign In" button
3. Enter valid email in the email field
4. Enter valid password in the password field
5. Click the "Sign In" submit button

**Expected Result:**
- Browser redirects to a URL containing `/dashboard`
- The investor is logged in successfully

---

### TC PCL002 — Invalid email should show error and keep modal open

| Field | Detail |
|-------|--------|
| **Test ID** | PCL002 |
| **Scenario** | Login with an unrecognised email address |
| **Description** | Verify that entering an email address that is not registered shows an error message and does not close the modal |
| **Priority** | P1 |
| **Type** | Functional / Negative |

**Pre-conditions:**
- Vercel session is valid

**Testing Steps:**
1. Navigate to the portal landing page
2. Click "Investor Sign In" button
3. Enter an unregistered email: `invalid-email@notexist.com`
4. Enter the valid password
5. Click the "Sign In" submit button

**Expected Result:**
- "Invalid email or password" error message is displayed
- The login modal remains open (heading "Welcome Back" is still visible)
- No redirect to dashboard

---

### TC PCL003 — Wrong password should show error and keep modal open

| Field | Detail |
|-------|--------|
| **Test ID** | PCL003 |
| **Scenario** | Login with valid email but incorrect password |
| **Description** | Verify that entering a valid registered email with a wrong password shows an error message |
| **Priority** | P1 |
| **Type** | Functional / Negative |

**Pre-conditions:**
- Vercel session is valid

**Testing Steps:**
1. Navigate to the portal landing page
2. Click "Investor Sign In" button
3. Enter the valid registered email
4. Enter an incorrect password: `wrongpassword123`
5. Click the "Sign In" submit button

**Expected Result:**
- "Invalid email or password" error message is displayed
- The login modal remains open
- No redirect to dashboard

---

### TC PCL004 — Both invalid credentials should show error

| Field | Detail |
|-------|--------|
| **Test ID** | PCL004 |
| **Scenario** | Login with both email and password incorrect |
| **Description** | Verify that entering completely wrong credentials shows the standard error message |
| **Priority** | P1 |
| **Type** | Functional / Negative |

**Pre-conditions:**
- Vercel session is valid

**Testing Steps:**
1. Navigate to the portal landing page
2. Click "Investor Sign In" button
3. Enter: `wrong@example.com`
4. Enter: `wrongpassword`
5. Click the "Sign In" submit button

**Expected Result:**
- "Invalid email or password" error message is displayed
- The login modal remains open

---

### TC PCL005 — Empty email should not allow login

| Field | Detail |
|-------|--------|
| **Test ID** | PCL005 |
| **Scenario** | Submit login form with empty email field |
| **Description** | Verify that leaving the email field empty prevents form submission |
| **Priority** | P1 |
| **Type** | Functional / Validation |

**Pre-conditions:**
- Vercel session is valid

**Testing Steps:**
1. Navigate to the portal landing page
2. Click "Investor Sign In" button
3. Leave the email field empty
4. Enter the valid password in the password field
5. Click the "Sign In" submit button

**Expected Result:**
- Form is not submitted
- The login modal remains open (heading "Welcome Back" is still visible)
- No redirect to dashboard

---

### TC PCL006 — Empty password should not allow login

| Field | Detail |
|-------|--------|
| **Test ID** | PCL006 |
| **Scenario** | Submit login form with empty password field |
| **Description** | Verify that leaving the password field empty prevents form submission |
| **Priority** | P1 |
| **Type** | Functional / Validation |

**Pre-conditions:**
- Vercel session is valid

**Testing Steps:**
1. Navigate to the portal landing page
2. Click "Investor Sign In" button
3. Enter the valid email in the email field
4. Leave the password field empty
5. Click the "Sign In" submit button

**Expected Result:**
- Form is not submitted
- The login modal remains open
- No redirect to dashboard

---

### TC PCL007 — Both fields empty should not allow login

| Field | Detail |
|-------|--------|
| **Test ID** | PCL007 |
| **Scenario** | Submit login form with both fields empty |
| **Description** | Verify that clicking "Sign In" with both fields empty does not submit the form |
| **Priority** | P2 |
| **Type** | Functional / Validation |

**Pre-conditions:**
- Vercel session is valid

**Testing Steps:**
1. Navigate to the portal landing page
2. Click "Investor Sign In" button
3. Leave both email and password fields empty
4. Click the "Sign In" submit button

**Expected Result:**
- Form is not submitted
- The login modal remains open
- No redirect to dashboard

---

### TC PCL008 — Clicking Forgot Password should open password reset flow

| Field | Detail |
|-------|--------|
| **Test ID** | PCL008 |
| **Scenario** | Forgot Password link / button interaction |
| **Description** | Verify that clicking "Forgot password?" opens the password reset flow or navigates away from the login modal |
| **Priority** | P2 |
| **Type** | Functional / Navigation |

**Pre-conditions:**
- Vercel session is valid

**Testing Steps:**
1. Navigate to the portal landing page
2. Click "Investor Sign In" button
3. Click the "Forgot password?" button/link in the modal

**Expected Result:**
- The password reset flow is initiated (e.g., a password reset form or confirmation message appears)
- The user is no longer on the sign-in step of the modal

---

## Notes

- **Vercel session management**: The `auth.setup.ts` file handles Vercel's Google SSO automatically. Once the session is saved, all subsequent tests skip the Vercel login and use the saved cookies via `storageState`.
- **Session expiry**: The saved session includes a `_vercel_jwt` cookie. If this cookie expires, the `vercelSessionExists()` check in `utils/VercelAuth.ts` will detect it and trigger a fresh login on the next run.
- **PCL002–PCL008 automation status**: These are currently documented only. To automate them, the negative test cases need `verifyStillOnLoginModal()` which checks that the `h2` heading "Welcome Back" remains visible after a failed submission.
- **Password field locator**: The password input uses placeholder text `"Enter your password"` (not `"Enter password"`).
- **Submit button**: The submit button uses `data-testid="login-sign-in-button"` and has text "Sign in" (lowercase 'i'). The button label is different from the other "Sign In" buttons on the page (Outlook Sign In, Pritzker Sign In) — the testid is used to uniquely identify it.
