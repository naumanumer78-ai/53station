import { Page, expect } from '@playwright/test';
import { CommonSteps } from '../common functions/CommonSteps';

export class FundPerformancePage extends CommonSteps {

  constructor(page: Page) {
    super(page);
  }

  // ── Sidebar navigation ────────────────────────────────────────────────────

  async navigateToFundPerformance() {
    await this.waitForButton('Fund Performance');
    await this.clickOnButton('Fund Performance');
    await this.waitForTime(800);
    console.log('Expanded Fund Performance sidebar');
  }

  async navigateToFundI() {
    const isExpanded = await this.page
      .locator('[data-sidebar="menu-sub-button"]').filter({ hasText: /^Fund I$/ })
      .isVisible().catch(() => false);

    if (!isExpanded) {
      await this.waitForButton('Fund Performance');
      await this.clickOnButton('Fund Performance');
      await this.waitForTime(800);
    }

    const fundI = this.page
      .locator('[data-sidebar="menu-sub-button"]')
      .filter({ hasText: /^Fund I$/ });
    await fundI.waitFor({ state: 'visible', timeout: 30000 });
    await fundI.click();
    await this.waitForTime(3000);
    console.log('Navigated to Fund Performance — Fund I');
  }

  async navigateToFundII() {
    const isExpanded = await this.page
      .locator('[data-sidebar="menu-sub-button"]').filter({ hasText: /^Fund II$/ })
      .isVisible().catch(() => false);

    if (!isExpanded) {
      await this.waitForButton('Fund Performance');
      await this.clickOnButton('Fund Performance');
      await this.waitForTime(800);
    }

    const fundII = this.page
      .locator('[data-sidebar="menu-sub-button"]')
      .filter({ hasText: /^Fund II$/ });
    await fundII.waitFor({ state: 'visible', timeout: 30000 });
    await fundII.click();
    await this.waitForTime(3000);
    console.log('Navigated to Fund Performance — Fund II');
  }

  // ── Sidebar sub-link visibility ───────────────────────────────────────────

  async verifyFundISubLinkVisible() {
    const link = this.page.locator('[data-sidebar="menu-sub-button"]').filter({ hasText: /^Fund I$/ });
    await link.waitFor({ state: 'visible', timeout: 20000 });
    console.log('Fund I sub-link is visible');
  }

  async verifyFundIISubLinkVisible() {
    const link = this.page.locator('[data-sidebar="menu-sub-button"]').filter({ hasText: /^Fund II$/ });
    await link.waitFor({ state: 'visible', timeout: 20000 });
    console.log('Fund II sub-link is visible');
  }

  async verifyAddNewFundLinkVisible() {
    const link = this.page.locator('[data-sidebar="menu-sub-button"]').filter({ hasText: /^Add new fund$/ });
    await link.waitFor({ state: 'visible', timeout: 20000 });
    console.log('Add new fund link is visible');
  }

  // ── Page header / breadcrumb ──────────────────────────────────────────────

  async verifyFundPerformanceHeader() {
    await this.page.getByText('Fund Performance').first().waitFor({ state: 'visible', timeout: 20000 });
    console.log('Fund Performance header visible');
  }

  async verifyFundIPageHeader() {
    // Use the h2 heading with exact text to avoid strict mode violation (many elements contain "Fund I")
    await this.page.locator('h2').filter({ hasText: /^Fund I$/ }).first()
      .waitFor({ state: 'visible', timeout: 20000 });
    console.log('Fund I page heading verified');
  }

  async verifyFundIIPageHeader() {
    await this.page.locator('h2').filter({ hasText: /^Fund II$/ }).first()
      .waitFor({ state: 'visible', timeout: 20000 });
    console.log('Fund II page heading verified');
  }

  // ── Reporting period ──────────────────────────────────────────────────────

  async verifyReportingPeriodButton(expectedPeriod: string) {
    // Use data-tour attribute to target the period selector specifically
    const btn = this.page.locator('[data-tour="quarter-selector"]');
    await btn.waitFor({ state: 'visible', timeout: 20000 });
    const text = await btn.innerText();
    expect(text, `Reporting period button should show "${expectedPeriod}"`).toContain(expectedPeriod);
    console.log(`Reporting period button "${expectedPeriod}" visible`);
  }

  async verifyLiveDataDiffers() {
    await this.page.getByText('Live data differs').first().waitFor({ state: 'visible', timeout: 20000 });
    console.log('"Live data differs" indicator visible');
  }

  async verifyReportingPeriodCutoff(cutoffText: string) {
    await this.page.getByText(cutoffText).first().waitFor({ state: 'visible', timeout: 20000 });
    console.log(`Cutoff date "${cutoffText}" visible`);
  }

  // ── Top metrics ───────────────────────────────────────────────────────────

  async verifyTotalFMVMetric() {
    await this.page.getByText('Total FMV').first().waitFor({ state: 'visible', timeout: 20000 });
    console.log('Total FMV metric label visible');
  }

  async verifyPortfolioCountMetric() {
    await this.page.getByText('Portfolio').first().waitFor({ state: 'visible', timeout: 20000 });
    console.log('Portfolio metric label visible');
  }

  async verifyGrossTVPIMetric() {
    await this.page.getByText('Gross TVPI').first().waitFor({ state: 'visible', timeout: 20000 });
    console.log('Gross TVPI metric label visible');
  }

  async verifyNetTVPIMetric() {
    await this.page.getByText('Net TVPI').first().waitFor({ state: 'visible', timeout: 20000 });
    console.log('Net TVPI metric label visible');
  }

  async verifyAllTopMetrics() {
    await this.verifyTotalFMVMetric();
    await this.verifyPortfolioCountMetric();
    await this.verifyGrossTVPIMetric();
    await this.verifyNetTVPIMetric();
    console.log('All top metrics verified');
  }

  async verifyMetricValue(metricLabel: string, expectedValue: string) {
    // Find the metric heading, then look nearby for the value
    const metricEl = this.page.getByText(metricLabel).first();
    await metricEl.waitFor({ state: 'visible', timeout: 20000 });
    const container = metricEl.locator('..').locator('..');
    const text = await container.innerText();
    expect(text, `Metric "${metricLabel}" should show value "${expectedValue}"`).toContain(expectedValue);
    console.log(`${metricLabel}: ${expectedValue} ✓`);
  }

  // ── Fund Overview section ─────────────────────────────────────────────────

  async verifyFundOverviewSection() {
    await this.page.getByText('Fund Overview').first().waitFor({ state: 'visible', timeout: 20000 });
    console.log('Fund Overview section visible');
  }

  async verifyFundOverviewTextContains(partialText: string) {
    const section = this.page.getByText(partialText).first();
    await section.waitFor({ state: 'visible', timeout: 20000 });
    console.log(`Fund Overview text contains: "${partialText}"`);
  }

  // ── Recent Investments section ────────────────────────────────────────────

  async verifyRecentInvestmentsSection() {
    await this.page.getByText('Recent Investments').first().waitFor({ state: 'visible', timeout: 20000 });
    console.log('Recent Investments section visible');
  }

  async verifyNewPortfolioCompaniesSubSection() {
    await this.page.getByText('New Portfolio Companies').first().waitFor({ state: 'visible', timeout: 20000 });
    console.log('New Portfolio Companies sub-section visible');
  }

  async verifyFollowOnInvestmentSubSection() {
    await this.page.getByText('Follow-On Investment').first().waitFor({ state: 'visible', timeout: 20000 });
    console.log('Follow-On Investment sub-section visible');
  }

  async verifyCompanyInRecentInvestments(companyName: string) {
    const el = this.page.getByText(companyName).first();
    await el.waitFor({ state: 'visible', timeout: 20000 });
    console.log(`Company "${companyName}" visible in Recent Investments`);
  }

  // ── Fund Summary table ────────────────────────────────────────────────────

  async verifyFundSummarySection(fundName: string) {
    await this.page.getByText(`${fundName} Summary`).first().waitFor({ state: 'visible', timeout: 20000 });
    console.log(`${fundName} Summary section visible`);
  }

  async verifyTotalFundSize(expectedValue: string) {
    await this.page.getByText('Total Fund Size').first().waitFor({ state: 'visible', timeout: 20000 });
    const row = this.page.locator('tr, [role=row]').filter({ hasText: 'Total Fund Size' }).first();
    const text = await row.innerText();
    expect(text, `Total Fund Size should be "${expectedValue}"`).toContain(expectedValue);
    console.log(`Total Fund Size: ${expectedValue} ✓`);
  }

  async verifyFundSummaryPerformanceSection() {
    await this.page.getByText('Performance').first().waitFor({ state: 'visible', timeout: 20000 });
    console.log('Performance sub-section in Fund Summary visible');
  }

  // ── Direct Investments table ──────────────────────────────────────────────

  async verifyDirectInvestmentsSection() {
    await this.page.getByText('Direct Investments').first().waitFor({ state: 'visible', timeout: 20000 });
    console.log('Direct Investments section visible');
  }

  async verifyDirectInvestmentsColumns() {
    const requiredCols = ['Name', 'Sector', 'Initial Investment Date', 'Stage', 'Capital Committed', 'Fair Market Value', 'MOIC'];
    for (const col of requiredCols) {
      await this.page.getByText(col, { exact: true }).first().waitFor({ state: 'visible', timeout: 20000 });
      console.log(`  Column "${col}" ✓`);
    }
    console.log('All Direct Investments columns verified');
  }

  async verifyCompanyInDirectInvestments(companyName: string) {
    const row = this.page.locator('tr, [role=row]').filter({ hasText: companyName }).first();
    await row.waitFor({ state: 'visible', timeout: 20000 });
    console.log(`Company "${companyName}" visible in Direct Investments`);
  }

  async verifyCompanyMOIC(companyName: string, expectedMOIC: string) {
    const row = this.page.locator('tr, [role=row]').filter({ hasText: companyName }).first();
    await row.waitFor({ state: 'visible', timeout: 20000 });
    const text = await row.innerText();
    expect(text, `${companyName} MOIC should be "${expectedMOIC}"`).toContain(expectedMOIC);
    console.log(`${companyName} MOIC: ${expectedMOIC} ✓`);
  }

  async getDirectInvestmentsCount(): Promise<number> {
    // Skip the header row — count data rows only
    const rows = this.page.locator('table').filter({ hasText: 'Direct Investments' }).locator('tbody tr');
    const count = await rows.count();
    console.log(`Direct Investments row count: ${count}`);
    return count;
  }

  // ── Fund Investments table ────────────────────────────────────────────────

  async verifyFundInvestmentsSection() {
    await this.page.getByText('Fund Investments').first().waitFor({ state: 'visible', timeout: 20000 });
    console.log('Fund Investments section visible');
  }

  async verifyFundInvestmentsColumns() {
    const requiredCols = ['Name', 'Fund', 'Capital Committed', 'Capital Called', 'FMV'];
    for (const col of requiredCols) {
      await this.page.getByText(col, { exact: true }).first().waitFor({ state: 'visible', timeout: 20000 });
      console.log(`  Column "${col}" ✓`);
    }
    console.log('Fund Investments columns verified');
  }

  async verifyCompanyInFundInvestments(companyName: string) {
    const row = this.page.locator('tr, [role=row]').filter({ hasText: companyName }).first();
    await row.waitFor({ state: 'visible', timeout: 20000 });
    console.log(`"${companyName}" visible in Fund Investments`);
  }

  // ── Historical Reports section ────────────────────────────────────────────

  async verifyHistoricalReportsSection() {
    await this.page.getByText('Historical Reports').first().waitFor({ state: 'visible', timeout: 20000 });
    console.log('Historical Reports section visible');
  }

  async verifyReportInHistoricalReports(reportName: string) {
    const el = this.page.getByText(reportName).first();
    await el.waitFor({ state: 'visible', timeout: 20000 });
    console.log(`Report "${reportName}" visible in Historical Reports`);
  }

  async verifyUploadReportButtonVisible() {
    const btn = this.page.getByRole('button', { name: /Upload Fund Report/i });
    await btn.waitFor({ state: 'visible', timeout: 20000 });
    console.log('Upload Fund Report button visible');
  }

  // ── Add new fund — navigation ─────────────────────────────────────────────

  async navigateToAddNewFund() {
    const isExpanded = await this.page
      .locator('[data-sidebar="menu-sub-button"]').filter({ hasText: /^Add new fund$/ })
      .isVisible().catch(() => false);

    if (!isExpanded) {
      await this.waitForButton('Fund Performance');
      await this.clickOnButton('Fund Performance');
      await this.waitForTime(800);
    }

    const link = this.page.locator('[data-sidebar="menu-sub-button"]').filter({ hasText: /^Add new fund$/ });
    await link.waitFor({ state: 'visible', timeout: 10000 });
    await link.click();
    await this.waitForTime(2000);
    console.log('Navigated to Add new fund page');
  }

  // ── Add new fund — Step 1: Basic information ──────────────────────────────

  async verifyAddNewFundPageLoaded() {
    await this.page.getByText('Add new fund').first().waitFor({ state: 'visible', timeout: 20000 });
    console.log('Add new fund page loaded');
  }

  async verifyBasicInformationStep() {
    await this.page.getByText('Basic information').first().waitFor({ state: 'visible', timeout: 20000 });
    console.log('Basic information step visible');
  }

  async verifyFundTermsStepIndicator() {
    await this.page.getByText('Fund terms').first().waitFor({ state: 'visible', timeout: 20000 });
    console.log('Fund terms step indicator visible');
  }

  async fillFundName(fundName: string) {
    const input = this.page.locator('input[name="name"]');
    await input.waitFor({ state: 'visible', timeout: 20000 });
    await input.fill(fundName);
    console.log(`Fund Name filled: "${fundName}"`);
  }

  async fillVintageYear(year: string) {
    const input = this.page.locator('input[name="vintage_year"]');
    await input.waitFor({ state: 'visible', timeout: 20000 });
    await input.fill(year);
    console.log(`Vintage Year filled: ${year}`);
  }

  async fillFundSize(size: string) {
    const input = this.page.locator('input[placeholder="e.g., 50,000,000"]');
    await input.waitFor({ state: 'visible', timeout: 20000 });
    await input.fill(size);
    console.log(`Fund Size filled: ${size}`);
  }

  async clickNext() {
    await this.page.getByRole('button', { name: 'Next' }).click();
    await this.waitForTime(2000);
    console.log('Clicked Next');
  }

  async clickCancel() {
    await this.page.getByRole('button', { name: 'Cancel' }).click();
    await this.waitForTime(2000);
    console.log('Clicked Cancel');
  }

  // ── Add new fund — Step 2: Fund terms ────────────────────────────────────

  async verifyFundTermsStep() {
    await this.page.getByText('Fund terms').first().waitFor({ state: 'visible', timeout: 20000 });
    // Back and Create Fund buttons confirm we're on step 2
    await this.page.getByRole('button', { name: 'Back', exact: true }).waitFor({ state: 'visible', timeout: 10000 });
    console.log('Fund terms step is active');
  }

  async fillManagementFee(value: string) {
    const input = this.page.locator('input[placeholder="e.g., 2"]');
    await input.waitFor({ state: 'visible', timeout: 20000 });
    await input.fill(value);
    console.log(`Management Fee filled: ${value}`);
  }

  async fillFundDuration(years: string) {
    const input = this.page.locator('input[placeholder="e.g., 3"]');
    await input.waitFor({ state: 'visible', timeout: 20000 });
    await input.fill(years);
    console.log(`Fund Duration filled: ${years}`);
  }

  async fillReservePercent(percent: string) {
    const input = this.page.locator('input[placeholder="e.g., 30"]');
    await input.waitFor({ state: 'visible', timeout: 20000 });
    await input.fill(percent);
    console.log(`Reserve Percent filled: ${percent}`);
  }

  async fillInitialCheckPercent(percent: string) {
    const input = this.page.locator('input[placeholder="e.g., 70"]');
    await input.waitFor({ state: 'visible', timeout: 20000 });
    await input.fill(percent);
    console.log(`Initial Check Percent filled: ${percent}`);
  }

  async clickCreateFund() {
    await this.page.getByRole('button', { name: 'Create Fund' }).click();
    await this.waitForTime(4000);
    console.log('Clicked Create Fund');
  }

  async clickBack() {
    await this.page.getByRole('button', { name: 'Back', exact: true }).click();
    await this.waitForTime(1500);
    console.log('Clicked Back');
  }

  // ── Add new fund — post-creation verification ─────────────────────────────

  async verifyFundCreatedSuccessMessage(fundName: string) {
    const msg = this.page.getByText(`Fund "${fundName}" has been created successfully.`);
    await msg.waitFor({ state: 'visible', timeout: 20000 });
    console.log(`Success message verified for fund: "${fundName}"`);
  }

  async verifyNewFundPageLoaded(fundName: string) {
    // After creation the URL changes to /fund/{uuid}
    await this.page.waitForURL('**/fund/**', { timeout: 30000 });
    // Fund name heading appears in the summary section
    const heading = this.page.getByText(`${fundName} Summary`).first();
    await heading.waitFor({ state: 'visible', timeout: 20000 });
    console.log(`New fund page loaded for: "${fundName}"`);
  }

  async verifyFundAppearsInSidebar(fundName: string) {
    const link = this.page.locator('[data-sidebar="menu-sub-button"]').filter({ hasText: fundName });
    await link.waitFor({ state: 'visible', timeout: 20000 });
    console.log(`Fund "${fundName}" visible in sidebar`);
  }

  async verifyNoFundInSidebar(fundName: string) {
    const link = this.page.locator('[data-sidebar="menu-sub-button"]').filter({ hasText: fundName });
    await expect(link).toBeHidden({ timeout: 5000 });
    console.log(`Fund "${fundName}" is NOT in sidebar (as expected)`);
  }

  // ── Delete fund ───────────────────────────────────────────────────────────

  async deleteFund(fundName: string) {
    // Navigate to the fund via sidebar
    const subBtn = this.page.locator('[data-sidebar="menu-sub-button"]').filter({ hasText: fundName }).first();
    const isVisible = await subBtn.isVisible({ timeout: 5000 }).catch(() => false);
    if (!isVisible) {
      await this.waitForButton('Fund Performance');
      await this.clickOnButton('Fund Performance');
      await this.waitForTime(800);
    }
    await subBtn.waitFor({ state: 'visible', timeout: 15000 });
    await subBtn.click();
    await this.waitForTime(3000);

    // Click the Fund Summary Edit button (last Edit button on the page)
    const editBtns = await this.page.getByRole('button', { name: 'Edit' }).all();
    const lastEdit = editBtns[editBtns.length - 1];
    await lastEdit.scrollIntoViewIfNeeded();
    await lastEdit.click();
    await this.waitForTime(1500);

    // Click Delete fund — a confirmation dialog appears next
    const deleteBtn = this.page.getByRole('button', { name: 'Delete fund' });
    await deleteBtn.waitFor({ state: 'visible', timeout: 10000 });
    await deleteBtn.click();
    await this.waitForTime(500);

    // Confirm the deletion
    const confirmBtn = this.page.getByRole('button', { name: 'Confirm delete' });
    await confirmBtn.waitFor({ state: 'visible', timeout: 8000 });
    const successMsg = this.page.getByText(`Fund "${fundName}" has been deleted successfully.`);
    await confirmBtn.click();
    // Toast appears for ~3s — catch it before the redirect
    await successMsg.waitFor({ state: 'visible', timeout: 8000 });
    console.log(`Delete success toast visible for: "${fundName}"`);
    // Wait for redirect back to funds list
    await this.page.waitForURL('**/portfolio/funds', { timeout: 15000 }).catch(() => {});
    await this.waitForTime(1000);
    console.log(`Fund "${fundName}" deleted`);
  }

  async verifyFundDeletedSuccessMessage(fundName: string) {
    // Toast is already verified inside deleteFund(); this is a no-op pass-through for test readability
    console.log(`Delete success already confirmed for: "${fundName}"`);
  }

  // ── Full creation flow helper ─────────────────────────────────────────────

  async createFund(
    fundName: string,
    vintageYear: string,
    fundSize: string,
    managementFee: string,
    duration: string,
    reservePct: string,
    initialCheckPct: string,
  ) {
    await this.fillFundName(fundName);
    await this.fillVintageYear(vintageYear);
    await this.fillFundSize(fundSize);
    await this.clickNext();
    await this.fillManagementFee(managementFee);
    await this.fillFundDuration(duration);
    await this.fillReservePercent(reservePct);
    await this.fillInitialCheckPercent(initialCheckPct);
    await this.clickCreateFund();
    console.log(`Fund creation submitted for: "${fundName}"`);
  }

}
