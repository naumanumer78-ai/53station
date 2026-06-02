import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import { FundPerformancePage } from '../Pages/FundPerformancePage';
import config from '../config';

async function loginAndGoTo(page: Parameters<typeof test>[1] extends (args: { page: infer P }) => unknown ? P : never) {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToPortal();
  await loginPage.clickInvestorSignIn();
  await loginPage.enterEmail(config.credentials.validEmail);
  await loginPage.enterPassword(config.credentials.validPassword);
  await loginPage.clickSignIn();
  await loginPage.verifyLoginSuccess();
}

// ─────────────────────────────────────────────────────────────────────────────
// Suite 1 — Navigation
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Fund Performance - Navigation', () => {

  test('FP001 - Navigate to Fund Performance and verify sub-links appear', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundPerformance();
    await fp.verifyFundISubLinkVisible();
    await fp.verifyFundIISubLinkVisible();
    await fp.verifyAddNewFundLinkVisible();
  });

  test('FP002 - Click Fund I and verify page loads', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundI();
    await fp.verifyFundPerformanceHeader();
    await fp.verifyFundIPageHeader();
  });

  test('FP003 - Click Fund II and verify page loads', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundII();
    await fp.verifyFundPerformanceHeader();
    await fp.verifyFundIIPageHeader();
  });

});

// ─────────────────────────────────────────────────────────────────────────────
// Suite 2 — Fund I Metrics & Header
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Fund Performance - Fund I Metrics', () => {

  test('FP004 - Verify reporting period shows 2025 Annual Report', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundI();
    await fp.verifyReportingPeriodButton('2025 Annual Report');
  });

  test('FP005 - Verify Live data differs indicator is visible', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundI();
    await fp.verifyLiveDataDiffers();
  });

  test('FP006 - Verify all top metric labels are displayed on Fund I', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundI();
    await fp.verifyAllTopMetrics();
  });

  test('FP007 - Verify Total FMV value on Fund I', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundI();
    await fp.verifyMetricValue('Total FMV', '$281.8M');
  });

  test('FP008 - Verify Gross TVPI value on Fund I', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundI();
    await fp.verifyMetricValue('Gross TVPI', '2.0x');
  });

  test('FP009 - Verify Net TVPI value on Fund I', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundI();
    await fp.verifyMetricValue('Net TVPI', '2.0x');
  });

});

// ─────────────────────────────────────────────────────────────────────────────
// Suite 3 — Fund I Sections
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Fund Performance - Fund I Sections', () => {

  test('FP010 - Verify Fund Overview section is displayed', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundI();
    await fp.verifyFundOverviewSection();
  });

  test('FP011 - Verify Fund I Overview narrative text is shown', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundI();
    await fp.verifyFundOverviewTextContains('53 Stations');
  });

  test('FP012 - Verify Recent Investments section is visible', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundI();
    await fp.verifyRecentInvestmentsSection();
  });

  test('FP013 - Verify New Portfolio Companies sub-section is visible', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundI();
    await fp.verifyNewPortfolioCompaniesSubSection();
  });

  test('FP014 - Verify Follow-On Investment sub-section is visible', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundI();
    await fp.verifyFollowOnInvestmentSubSection();
  });

  test('FP015 - Verify most recent portfolio company (Range) appears in Recent Investments', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundI();
    await fp.verifyCompanyInRecentInvestments('Range');
  });

});

// ─────────────────────────────────────────────────────────────────────────────
// Suite 4 — Fund I Summary Table
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Fund Performance - Fund I Summary', () => {

  test('FP016 - Verify Fund I Summary section is visible', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundI();
    await fp.verifyFundSummarySection('Fund I');
  });

  test('FP017 - Verify Total Fund Size value in Fund I Summary', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundI();
    await fp.verifyTotalFundSize('$186.9');
  });

  test('FP018 - Verify Performance sub-section in Fund I Summary', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundI();
    await fp.verifyFundSummaryPerformanceSection();
  });

});

// ─────────────────────────────────────────────────────────────────────────────
// Suite 5 — Direct Investments Table
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Fund Performance - Direct Investments', () => {

  test('FP019 - Verify Direct Investments section is visible', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundI();
    await fp.verifyDirectInvestmentsSection();
  });

  test('FP020 - Verify Direct Investments table column headers', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundI();
    await fp.verifyDirectInvestmentsColumns();
  });

  test('FP021 - Verify first company (Black Buffalo) is in Direct Investments', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundI();
    await fp.verifyCompanyInDirectInvestments('Black Buffalo');
  });

  test('FP022 - Verify Altana shows correct MOIC (11.9x) in Direct Investments', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundI();
    await fp.verifyCompanyMOIC('Altana', '11.9x');
  });

  test('FP023 - Verify Function Health appears in Direct Investments', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundI();
    await fp.verifyCompanyInDirectInvestments('Function Health');
  });

});

// ─────────────────────────────────────────────────────────────────────────────
// Suite 6 — Fund Investments Table
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Fund Performance - Fund Investments', () => {

  test('FP024 - Verify Fund Investments section is visible on Fund I', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundI();
    await fp.verifyFundInvestmentsSection();
  });

  test('FP025 - Verify Fund Investments table column headers', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundI();
    await fp.verifyFundInvestmentsColumns();
  });

  test('FP026 - Verify Floating Point appears in Fund Investments', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundI();
    await fp.verifyCompanyInFundInvestments('Floating Point');
  });

});

// ─────────────────────────────────────────────────────────────────────────────
// Suite 7 — Historical Reports
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Fund Performance - Historical Reports', () => {

  test('FP027 - Verify Historical Reports section is visible', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundI();
    await fp.verifyHistoricalReportsSection();
  });

  test('FP028 - Verify 2025 Annual Report is listed in Historical Reports', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundI();
    await fp.verifyReportInHistoricalReports('2025 Annual Report');
  });

  test('FP029 - Verify Upload Fund Report button is visible', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundI();
    await fp.verifyUploadReportButtonVisible();
  });

});

// ─────────────────────────────────────────────────────────────────────────────
// Suite 8 — Fund II Page
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Fund Performance - Fund II', () => {

  test('FP030 - Navigate to Fund II and verify page loads', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundII();
    await fp.verifyFundPerformanceHeader();
    await fp.verifyFundIIPageHeader();
  });

  test('FP031 - Verify all top metric labels are displayed on Fund II', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundII();
    await fp.verifyAllTopMetrics();
  });

  test('FP032 - Verify Fund II reporting period shows 2025 Annual Report', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundII();
    await fp.verifyReportingPeriodButton('2025 Annual Report');
  });

  test('FP033 - Verify Fund II Direct Investments shows Perplexity AI', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundII();
    await fp.verifyDirectInvestmentsSection();
    await fp.verifyCompanyInDirectInvestments('Perplexity AI');
  });

  test('FP034 - Verify Fund II Historical Reports section is visible', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToFundII();
    await fp.verifyHistoricalReportsSection();
  });

});

// ─────────────────────────────────────────────────────────────────────────────
// Suite 9 — Add New Fund
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Fund Performance - Add New Fund', () => {

  test('FP035 - Navigate to Add new fund page and verify it loads', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToAddNewFund();
    await fp.verifyAddNewFundPageLoaded();
    await fp.verifyBasicInformationStep();
    await fp.verifyFundTermsStepIndicator();
  });

  test('FP036 - Verify Step 1 form fields are present', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToAddNewFund();
    // Verify all Step 1 inputs are present
    await page.locator('input[name="name"]').waitFor({ state: 'visible', timeout: 20000 });
    await page.locator('input[name="vintage_year"]').waitFor({ state: 'visible', timeout: 20000 });
    await page.locator('input[placeholder="e.g., 50,000,000"]').waitFor({ state: 'visible', timeout: 20000 });
    await page.getByRole('button', { name: 'Next' }).waitFor({ state: 'visible', timeout: 10000 });
    console.log('All Step 1 fields present: Fund Name, Vintage Year, Fund Size, Next button');
  });

  test('FP037 - Click Next navigates to Fund terms step', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToAddNewFund();
    await fp.fillFundName('Step Navigation Test');
    await fp.fillVintageYear('2025');
    await fp.clickNext();
    await fp.verifyFundTermsStep();
  });

  test('FP038 - Verify Step 2 Fund terms fields are present', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToAddNewFund();
    await fp.fillFundName('Fields Check Test');
    await fp.fillVintageYear('2025');
    await fp.fillFundSize('50000000');
    await fp.clickNext();
    await fp.verifyFundTermsStep(); // wait for Back button — confirms Step 2 is fully loaded
    // Verify all Step 2 inputs
    await page.locator('input[placeholder="e.g., 2"]').waitFor({ state: 'visible', timeout: 20000 });
    await page.locator('input[placeholder="e.g., 3"]').waitFor({ state: 'visible', timeout: 20000 });
    await page.locator('input[placeholder="e.g., 30"]').waitFor({ state: 'visible', timeout: 20000 });
    await page.locator('input[placeholder="e.g., 70"]').waitFor({ state: 'visible', timeout: 20000 });
    await page.getByRole('button', { name: 'Create Fund' }).waitFor({ state: 'visible', timeout: 10000 });
    console.log('All Step 2 fields present: Management Fee, Fund Duration, Reserve %, Initial Check %, Create Fund button');
  });

  test('FP039 - Back button on Step 2 returns to Step 1', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    await fp.navigateToAddNewFund();
    await fp.fillFundName('Back Button Test');
    await fp.fillVintageYear('2025');
    await fp.clickNext();
    await fp.verifyFundTermsStep();
    await fp.clickBack();
    await fp.verifyBasicInformationStep();
    // Fund name should be retained after going back
    const nameValue = await page.locator('input[name="name"]').inputValue();
    expect(nameValue).toBe('Back Button Test');
    console.log('Back navigation verified — Step 1 restored with fund name retained');
  });

  test('FP040 - Create a new fund end-to-end and verify success', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    const fundName = `Auto Fund ${Date.now()}`;
    await fp.navigateToAddNewFund();
    await fp.createFund(fundName, '2025', '75000000', '2', '10', '30', '70');

    await fp.verifyFundCreatedSuccessMessage(fundName);
    await fp.verifyNewFundPageLoaded(fundName);
    await fp.verifyFundAppearsInSidebar(fundName);

    // Clean up — delete the fund created by this test
    await fp.deleteFund(fundName);
    await fp.verifyFundDeletedSuccessMessage(fundName);
  });

  test('FP042 - Delete a fund and verify it is removed from sidebar', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    // Create a fund to delete
    const fundName = `Delete Test ${Date.now()}`;
    await fp.navigateToAddNewFund();
    await fp.createFund(fundName, '2024', '10000000', '2', '5', '20', '80');
    await fp.verifyFundCreatedSuccessMessage(fundName);
    await fp.verifyFundAppearsInSidebar(fundName);

    // Delete it
    await fp.deleteFund(fundName);
    await fp.verifyFundDeletedSuccessMessage(fundName);
    await fp.verifyNoFundInSidebar(fundName);
  });

  test('FP041 - Cancel from Step 1 returns user without creating a fund', async ({ page }) => {
    await loginAndGoTo(page);
    const fp = new FundPerformancePage(page);

    const fundName = `Cancelled Fund ${Date.now()}`;
    await fp.navigateToAddNewFund();
    await fp.fillFundName(fundName);
    await fp.clickCancel();

    // Should navigate away from the create page
    await page.waitForURL((url) => !url.toString().includes('/funds/create'), { timeout: 10000 });
    await fp.verifyNoFundInSidebar(fundName);
    console.log('Cancel confirmed — fund was not created');
  });

});
