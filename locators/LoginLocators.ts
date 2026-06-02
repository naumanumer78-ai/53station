export class LoginLocators {
  // Login is now a modal on the landing page — no separate /login route
  static readonly loginModalHeading = 'Welcome Back';

  static readonly emailInput = "//input[@type='email']";
  static readonly emailLabel = 'Email address';

  static readonly passwordInput = '//input[@type="password"]';
  static readonly passwordInputPlaceholder = 'Enter your password';
  static readonly passwordLabel = 'Password';

  static readonly landingPageLoginButton = 'Investor Sign In';

  static readonly loginSubmitButton = '[data-testid="login-sign-in-button"]';

  // Forgot password is now a button, not a link
  static readonly forgotPasswordButton = 'Forgot password?';

  static readonly signUpLink = 'Create one here.';

  static readonly invalidCredentialsError = 'Invalid email or password';

  static readonly errorMessage = '//p[contains(@class,"error")] | //span[contains(@class,"error")] | //div[contains(@class,"error")]';
}
