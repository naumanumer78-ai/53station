import { test } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import config from '../config';

test.describe('Customer Portal - Login', () => {

  test('PCL001 - Valid credentials should login successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToPortal();
    await loginPage.clickInvestorSignIn();
    await loginPage.enterEmail(config.credentials.validEmail);
    await loginPage.enterPassword(config.credentials.validPassword);
    await loginPage.clickSignIn();
    await loginPage.verifyLoginSuccess();
  });

});
