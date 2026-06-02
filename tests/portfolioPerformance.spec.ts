import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import { PortfolioPerformancePage } from '../Pages/PortfolioPerformancePage';
import { parsePdf } from '../utils/PdfParser';
import config from '../config';

// ─────────────────────────────────────────────────────────────────────────────
// Shared login helper — called at the start of every test
// ─────────────────────────────────────────────────────────────────────────────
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
// Suite 1 — Portfolio Performance Funds Overview
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Portfolio Performance - Funds Overview', () => {

  test('PP001 - Navigate to Portfolio Performance and verify Funds page loads', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToPortfolioPerformance();
    await pp.verifyFundsPageLoaded();
  });

  test('PP002 - Verify Fund I card shows Companies, Fund Size, and Gross TVPI', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToPortfolioPerformance();
    await pp.verifyFundCardExists('Fund I');
    await pp.verifyFundCardMetric('Fund I', 'Companies', '26');
    await pp.verifyFundCardMetric('Fund I', 'Fund Size', '$186.94M');
    await pp.verifyFundCardMetric('Fund I', 'Gross TVPI', '1.1x');
  });

  test('PP003 - Verify Fund II card shows Companies, Fund Size, and Gross TVPI', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToPortfolioPerformance();
    await pp.verifyFundCardExists('Fund II');
    await pp.verifyFundCardMetric('Fund II', 'Companies', '1');
    await pp.verifyFundCardMetric('Fund II', 'Fund Size', '$0.00M');
    await pp.verifyFundCardMetric('Fund II', 'Gross TVPI', '0.0x');
  });

  test('PP004 - Click Explore Portfolio on Fund I and navigate to Fund I page', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToPortfolioPerformance();
    await pp.clickExploreFund('Fund I');
    await pp.verifyFundIPageHeader();
  });

});

// ─────────────────────────────────────────────────────────────────────────────
// Suite 2 — Fund I Page Layout & Header
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Portfolio Performance - Fund I Page Layout', () => {

  test('PP005 - Verify Fund I page header and breadcrumb', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToFund1();
    await pp.verifyFundIPageHeader();
    await pp.verifyFundIBreadcrumb();
  });

  test('PP006 - Verify Updates Feed tab is visible', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToFund1();
    await pp.verifyUpdatesFeedTabVisible();
  });

  test('PP007 - Verify Grid View tab is visible', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToFund1();
    await pp.verifyGridViewTabVisible();
  });

  test('PP008 - Switch to Grid View and verify layout changes', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToFund1();
    await pp.verifyUpdatesFeedActive();
    await pp.switchToGridView();
    await pp.verifyGridViewActive();
  });

  test('PP009 - Switch back from Grid View to Updates Feed', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToFund1();
    await pp.switchToGridView();
    await pp.switchToUpdatesFeed();
    await pp.verifyUpdatesFeedActive();
  });

  test('PP010 - Verify Reporting Period label and default value are shown', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToFund1();
    await pp.verifyReportingPeriodVisible();
    await pp.verifyDefaultReportingPeriod('2025 Annual Report');
  });

  test('PP011 - Verify Download Tear Sheets button is visible', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToFund1();
    await pp.verifyDownloadTearSheetsButtonVisible();
  });

});

// ─────────────────────────────────────────────────────────────────────────────
// Suite 3 — Company List (left panel)
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Portfolio Performance - Company List', () => {

  test('PP012 - Verify company count label shows 20 COMPANIES', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToFund1();
    await pp.verifyCompanyCountLabel('20');
  });

  test('PP013 - Verify Altana is shown as first company in the list', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToFund1();
    await pp.verifyCompanyInList('Altana');
  });

  test('PP014 - Search for a company and verify filtered results', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToFund1();
    await pp.searchCompanyInList('Flux');
    await pp.verifyCompanyInList('Flux');
    await pp.verifyCompanyNotInList('Altana');
  });

  test('PP015 - Clear company search and verify full list is restored', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToFund1();
    await pp.searchCompanyInList('Flux');
    await pp.verifyCompanyNotInList('Altana');
    await pp.clearCompanySearch();
    await pp.verifyCompanyInList('Altana');
  });

  test('PP016 - Click a company in the list and verify right panel updates', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToFund1();
    await pp.clickCompanyInList('Antares');
    await pp.verifyRightPanelShowsCompany('Antares');
  });

  test('PP017 - Verify companies with "No financial rights" warning are flagged', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToFund1();
    await pp.verifyCompanyWarningInList('Function Health', 'No financial rights');
    await pp.verifyCompanyWarningInList('Meter', 'No financial rights');
    await pp.verifyCompanyWarningInList('Whisper Aero', 'No financial rights');
  });

  test('PP018 - Verify company with "Requires priced round for valuation" warning is flagged', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToFund1();
    await pp.verifyCompanyWarningInList('Black Buffalo', 'Requires priced round for valuation');
  });

});

// ─────────────────────────────────────────────────────────────────────────────
// Suite 4 — Company Detail (right panel)
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Portfolio Performance - Company Detail Panel', () => {

  test('PP019 - Verify FMV and MOIC metrics are shown for the default company', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToFund1();
    await pp.verifyFMVMetricVisible();
    await pp.verifyMOICMetricVisible();
  });

  test('PP020 - Verify Company Overview section is displayed', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToFund1();
    await pp.verifyCompanyOverviewSection();
  });

  test('PP021 - Verify Company Update section is displayed', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToFund1();
    await pp.verifyCompanyUpdateSection();
  });

  test('PP022 - Verify Investment Summary section is displayed', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToFund1();
    await pp.verifyInvestmentSummarySection();
  });

  test('PP023 - Verify all Investment Summary fields are present', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToFund1();
    await pp.verifyInvestmentSummaryFields();
  });

  test('PP024 - Verify Most Recent Financing section is displayed', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToFund1();
    await pp.verifyMostRecentFinancingSection();
  });

  test('PP025 - Verify Most Recent Financing fields are present', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToFund1();
    await pp.verifyMostRecentFinancingFields();
  });

  test('PP026 - Verify Financial Summary section is displayed with data columns', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToFund1();
    await pp.verifyFinancialSummarySection();
    await pp.verifyFinancialSummaryColumns();
  });

  test('PP027 - Click second company and verify right panel updates with its detail', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToFund1();
    // Default shows Altana — click Antares and verify panel updates
    await pp.clickCompanyInList('Antares');
    await pp.verifyRightPanelShowsCompany('Antares');
    await pp.verifyInvestmentSummarySection();
  });

});

// ─────────────────────────────────────────────────────────────────────────────
// Suite 5 — Download Tear Sheets & PDF Data Comparison
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Portfolio Performance - Tear Sheet PDF', () => {

  test('PP028 - Download Tear Sheets PDF and verify file is saved', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToFund1();
    const pdfPath = await pp.downloadTearSheets();

    const fs = await import('fs');
    expect(fs.existsSync(pdfPath), 'PDF file should exist on disk').toBe(true);
    const stats = fs.statSync(pdfPath);
    expect(stats.size, 'PDF file should not be empty').toBeGreaterThan(0);
    console.log(`PDF saved at: ${pdfPath} (${stats.size} bytes)`);
  });

  test('PP029 - Compare screen data with downloaded PDF — at least 90% values must match', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToFund1();
    const screenData = await pp.captureFirstCompanyData();
    const pdfPath = await pp.downloadTearSheets();
    const pdfText = await parsePdf(pdfPath);

    console.log(`Screen data points: ${screenData.length} | PDF characters: ${pdfText.length}`);
    await pp.verifyScreenDataInPdf(screenData, pdfText);
  });

});

// ─────────────────────────────────────────────────────────────────────────────
// Suite 6 — Home Search & Company Comparison
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Portfolio Performance - Home Search & Cross-Verification', () => {

  test('PP030 - Save company name from Fund I, search it on Homepage, verify in results', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToFund1();
    const companyName = await pp.getFirstCompanyName();

    await pp.navigateToHomepage();
    await pp.searchForCompany(companyName);
    await pp.verifyCompanyInSearchResults(companyName);
    console.log(`Company "${companyName}" found in homepage search`);
  });

  test('PP031 - Download PDF, navigate to home, search company, verify detail data matches PDF', async ({ page }) => {
    await loginAndGoTo(page);
    const pp = new PortfolioPerformancePage(page);

    await pp.navigateToFund1();
    const companyName = await pp.getFirstCompanyName();
    const pdfPath = await pp.downloadTearSheets();
    const pdfText = await parsePdf(pdfPath);

    await pp.navigateToHomepage();
    await pp.searchForCompany(companyName);
    await pp.verifyCompanyInSearchResults(companyName);

    const companyDetailData = await pp.captureSearchResultCompanyData(companyName);
    await pp.verifyCompanyDetailMatchesPdf(companyDetailData, pdfText);
  });

});
