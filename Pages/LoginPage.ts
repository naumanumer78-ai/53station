import { Page, expect } from '@playwright/test';
import { CommonSteps } from '../common functions/CommonSteps';
import { LoginLocators } from '../locators/LoginLocators';
import config from '../config';

export class LoginPage extends CommonSteps {

  constructor(page: Page) {
    super(page);
  }

  async navigateToPortal() {
    await this.navigateTo(config.customerPortalUrl);
    await this.waitForTime(2000);
  }

  async clickInvestorSignIn() {
    await this.waitForButton(LoginLocators.landingPageLoginButton);
    await this.clickOnButton(LoginLocators.landingPageLoginButton);
    await this.waitForTime(2000);
  }

  async enterEmail(email: string) {
    await this.waitForLocator(LoginLocators.emailInput);
    await this.fillingLocator(LoginLocators.emailInput, email);
  }

  async enterPassword(password: string) {
    await this.waitForPlaceholder(LoginLocators.passwordInputPlaceholder);
    await this.fillingPlaceholder(LoginLocators.passwordInputPlaceholder, password);
  }

  async clickSignIn() {
    await this.waitForLocator(LoginLocators.loginSubmitButton);
    await this.clickOnLocator(LoginLocators.loginSubmitButton);
    await this.waitForTime(3000);
  }

  async clickForgotPassword() {
    await this.waitForButton(LoginLocators.forgotPasswordButton);
    await this.clickOnButton(LoginLocators.forgotPasswordButton);
    await this.waitForTime(2000);
  }

  async verifyLoginSuccess() {
    await this.waitingForURL('**/dashboard**');
  }

  async verifyStillOnLoginModal() {
    await this.page.getByRole('heading', { name: LoginLocators.loginModalHeading }).waitFor({
      state: 'visible',
      timeout: 10000,
    });
  }

  async verifyErrorMessage(errorText: string) {
    await this.waitForText(errorText);
  }

  async loginWithValidCredentials() {
    await this.navigateToPortal();
    await this.clickInvestorSignIn();
    await this.enterEmail(config.credentials.validEmail);
    await this.enterPassword(config.credentials.validPassword);
    await this.clickSignIn();
  }

}
