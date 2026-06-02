import { Page, Download, expect } from '@playwright/test';
import * as path from 'path';
import { CommonSteps } from '../common functions/CommonSteps';
import { parsePdf, pdfContains, ensureDownloadDir } from '../utils/PdfParser';

const DOWNLOAD_DIR = path.join(process.cwd(), 'downloads');

// Company list buttons: <button class="flex w-full items-center gap-2.5 border-l-2 ...">
const COMPANY_LIST_BTN = 'button[class*="border-l-2"]';
// Company name headings in right panel: <h2 class="text-xl font-semibold text-foreground">
const COMPANY_NAME_H2  = 'h2[class*="text-xl"][class*="font-semibold"]';

export class PortfolioPerformancePage extends CommonSteps {

  constructor(page: Page) {
    super(page);
  }

  // ── Sidebar navigation ────────────────────────────────────────────────────

  async navigateToPortfolioPerformance() {
    // Opens the Funds overview page (shows Fund I + Fund II cards)
    await this.waitForButton('Portfolio Performance');
    await this.clickOnButton('Portfolio Performance');
    await this.waitForTime(1500);
    console.log('Navigated to Portfolio Performance (Funds overview)');
  }

  async navigateToFund1() {
    // Expand sidebar if needed and click Fund I sub-link
    const isExpanded = await this.page
      .locator('[data-sidebar="menu-sub-button"]').filter({ hasText: /^Fund I$/ })
      .isVisible().catch(() => false);

    if (!isExpanded) {
      await this.waitForButton('Portfolio Performance');
      await this.clickOnButton('Portfolio Performance');
      await this.waitForTime(800);
    }

    const fund1 = this.page
      .locator('[data-sidebar="menu-sub-button"]')
      .filter({ hasText: /^Fund I$/ });
    await fund1.waitFor({ state: 'visible', timeout: 30000 });
    await fund1.click();
    await this.waitForTime(2000);
    console.log('Navigated to Portfolio Performance — Fund I');
  }

  async navigateToFund2() {
    const isExpanded = await this.page
      .locator('[data-sidebar="menu-sub-button"]').filter({ hasText: /^Fund II$/ })
      .isVisible().catch(() => false);

    if (!isExpanded) {
      await this.waitForButton('Portfolio Performance');
      await this.clickOnButton('Portfolio Performance');
      await this.waitForTime(800);
    }

    const fund2 = this.page
      .locator('[data-sidebar="menu-sub-button"]')
      .filter({ hasText: /^Fund II$/ });
    await fund2.waitFor({ state: 'visible', timeout: 30000 });
    await fund2.click();
    await this.waitForTime(2000);
    console.log('Navigated to Portfolio Performance — Fund II');
  }

  async navigateToHomepage() {
    await this.waitForLinkButton('Homepage');
    await this.clickOnLinkButton('Homepage');
    await this.waitForTime(2000);
    console.log('Navigated to Homepage');
  }

  // ── Funds overview page ───────────────────────────────────────────────────

  async verifyFundsPageLoaded() {
    await this.waitForHeading('Funds');
    console.log('Funds overview page loaded');
  }

  async verifyFundCardExists(fundName: string) {
    await this.waitForText(fundName);
    console.log(`Fund card "${fundName}" is visible`);
  }

  async verifyFundCardMetric(fundName: string, label: string, expectedValue: string) {
    // Find the fund card containing fundName, then verify a metric label+value pair
    const card = this.page.locator('a, [class*="card"]').filter({ hasText: fundName }).first();
    await card.waitFor({ state: 'visible', timeout: 20000 });
    const cardText = await card.textContent();
    expect(cardText, `Fund card "${fundName}" should show ${label}: ${expectedValue}`)
      .toContain(expectedValue);
    console.log(`${fundName} — ${label}: ${expectedValue} ✓`);
  }

  async clickExploreFund(fundName: string) {
    // Click "Explore Portfolio" link on the fund card
    const card = this.page.locator('a').filter({ hasText: fundName }).first();
    await card.waitFor({ state: 'visible', timeout: 20000 });
    await card.click();
    await this.waitForTime(2000);
    console.log(`Clicked Explore Portfolio for ${fundName}`);
  }

  // ── Fund I page — header / breadcrumb ─────────────────────────────────────

  async verifyFundIBreadcrumb() {
    await this.waitForText('Fund I');
    console.log('Fund I breadcrumb visible');
  }

  async verifyFundIPageHeader() {
    // Breadcrumb shows "Portfolio Performance  Fund I · 2022"
    await this.waitForText('Portfolio Performance');
    await this.waitForText('Fund I');
    console.log('Fund I page header verified');
  }

  // ── Tabs ──────────────────────────────────────────────────────────────────

  async verifyUpdatesFeedTabVisible() {
    await this.page.getByText('Updates Feed', { exact: true }).waitFor({ state: 'visible', timeout: 20000 });
    console.log('Updates Feed tab visible');
  }

  async verifyGridViewTabVisible() {
    await this.page.getByText('Grid View', { exact: true }).waitFor({ state: 'visible', timeout: 20000 });
    console.log('Grid View tab visible');
  }

  async switchToGridView() {
    await this.page.getByText('Grid View', { exact: true }).click();
    await this.waitForTime(1500);
    console.log('Switched to Grid View');
  }

  async switchToUpdatesFeed() {
    await this.page.getByText('Updates Feed', { exact: true }).click();
    await this.waitForTime(1500);
    console.log('Switched to Updates Feed');
  }

  async verifyGridViewActive() {
    // Grid view shows company cards in a grid layout (not the side-by-side feed)
    const gridContent = this.page.locator('[class*="grid"], table').first();
    await gridContent.waitFor({ state: 'visible', timeout: 20000 });
    console.log('Grid View layout verified');
  }

  async verifyUpdatesFeedActive() {
    // Updates Feed shows left panel company list + right panel detail
    await this.page.locator(COMPANY_LIST_BTN).first().waitFor({ state: 'visible', timeout: 20000 });
    console.log('Updates Feed layout verified');
  }

  // ── Reporting Period ──────────────────────────────────────────────────────

  async verifyReportingPeriodVisible() {
    await this.page.getByText('REPORTING PERIOD').first().waitFor({ state: 'visible', timeout: 20000 });
    console.log('Reporting Period label visible');
  }

  async verifyDefaultReportingPeriod(expectedPeriod: string) {
    await this.page.getByText(expectedPeriod).first().waitFor({ state: 'visible', timeout: 20000 });
    console.log(`Default reporting period "${expectedPeriod}" confirmed`);
  }

  // ── Download button ───────────────────────────────────────────────────────

  async verifyDownloadTearSheetsButtonVisible() {
    const btn = this.page.getByRole('button', { name: 'Download Tear Sheets' });
    await btn.waitFor({ state: 'visible', timeout: 20000 });
    console.log('Download Tear Sheets button visible');
  }

  // ── Company list (left panel) ─────────────────────────────────────────────

  async verifyCompanyCountLabel(expectedCount: string) {
    // "20 COMPANIES" appears as a label in the left panel above the company list.
    // Use a regex-based locator with .first() to avoid strict mode issues.
    const label = this.page.locator('*').filter({ hasText: new RegExp(`^${expectedCount}\\s+COMPANIES$`) }).first();
    await label.waitFor({ state: 'visible', timeout: 20000 });
    console.log(`Company count "${expectedCount} COMPANIES" verified`);
  }

  async verifyCompanyInList(companyName: string) {
    const btn = this.page.locator(COMPANY_LIST_BTN).filter({ hasText: companyName }).first();
    await btn.waitFor({ state: 'visible', timeout: 20000 });
    console.log(`Company "${companyName}" is visible in the list`);
  }

  async verifyCompanyNotInList(companyName: string) {
    const btn = this.page.locator(COMPANY_LIST_BTN).filter({ hasText: companyName });
    await expect(btn).toBeHidden({ timeout: 5000 });
    console.log(`Company "${companyName}" is NOT visible (correctly filtered)`);
  }

  async searchCompanyInList(searchText: string) {
    const input = this.page.getByPlaceholder('Search companies');
    await input.waitFor({ state: 'visible', timeout: 20000 });
    await input.fill(searchText);
    await this.waitForTime(1000);
    console.log(`Searched company list for: "${searchText}"`);
  }

  async clearCompanySearch() {
    const input = this.page.getByPlaceholder('Search companies');
    await input.clear();
    await this.waitForTime(1000);
    console.log('Company search cleared');
  }

  async clickCompanyInList(companyName: string) {
    const btn = this.page.locator(COMPANY_LIST_BTN).filter({ hasText: companyName }).first();
    await btn.waitFor({ state: 'visible', timeout: 20000 });
    await btn.click();
    await this.waitForTime(1500);
    console.log(`Clicked company "${companyName}" in list`);
  }

  async verifyCompanyWarningInList(companyName: string, warningText: string) {
    const btn = this.page.locator(COMPANY_LIST_BTN).filter({ hasText: companyName }).first();
    await btn.waitFor({ state: 'visible', timeout: 20000 });
    const text = await btn.textContent();
    expect(text, `Company "${companyName}" should show warning "${warningText}"`).toContain(warningText);
    console.log(`Warning "${warningText}" confirmed on "${companyName}"`);
  }

  // ── Company detail (right panel) ──────────────────────────────────────────

  async verifyRightPanelShowsCompany(companyName: string) {
    const heading = this.page.locator(COMPANY_NAME_H2).filter({ hasText: companyName }).first();
    await heading.waitFor({ state: 'visible', timeout: 30000 });
    console.log(`Right panel shows company: "${companyName}"`);
  }

  async verifyFMVMetricVisible() {
    // "FMV" appears once per company in the feed — use .first()
    await this.page.getByText('FMV', { exact: true }).first().waitFor({ state: 'visible', timeout: 20000 });
    console.log('FMV metric label visible');
  }

  async verifyMOICMetricVisible() {
    await this.page.getByText('MOIC', { exact: true }).first().waitFor({ state: 'visible', timeout: 20000 });
    console.log('MOIC metric label visible');
  }

  async verifyInvestmentSummarySection() {
    // "INVESTMENT SUMMARY" appears in every company section — use .first()
    await this.page.getByText('INVESTMENT SUMMARY').first().waitFor({ state: 'visible', timeout: 20000 });
    console.log('Investment Summary section visible');
  }

  async verifyInvestmentSummaryFields() {
    const requiredFields = [
      'Initial Investment Date',
      'Lead / Participate',
      'Board Seat',
      'Initial Investment Amount',
      'Initial Investment Stage',
      'Follow On Capital',
      'Current Valuation',
      'Fully Diluted Ownership',
    ];
    for (const field of requiredFields) {
      await this.page.getByText(field).first().waitFor({ state: 'visible', timeout: 20000 });
      console.log(`  Field "${field}" ✓`);
    }
    console.log('All Investment Summary fields verified');
  }

  async verifyMostRecentFinancingSection() {
    await this.page.getByText('MOST RECENT FINANCING').first().waitFor({ state: 'visible', timeout: 20000 });
    console.log('Most Recent Financing section visible');
  }

  async verifyMostRecentFinancingFields() {
    const requiredFields = ['Close Date', 'Lead Investor', 'Stage', 'Total Capital Raised', 'Post-Money Valuation'];
    for (const field of requiredFields) {
      await this.page.getByText(field).first().waitFor({ state: 'visible', timeout: 20000 });
      console.log(`  Field "${field}" ✓`);
    }
    console.log('All Most Recent Financing fields verified');
  }

  async verifyFinancialSummarySection() {
    await this.page.getByText('Financial Summary').first().waitFor({ state: 'visible', timeout: 20000 });
    console.log('Financial Summary section visible');
  }

  async verifyFinancialSummaryColumns() {
    const columns = ['Revenue', 'COGS', 'Gross Profit', 'Net Income', 'Cash'];
    for (const col of columns) {
      await this.page.getByText(col, { exact: true }).first().waitFor({ state: 'visible', timeout: 20000 });
      console.log(`  Column "${col}" ✓`);
    }
    console.log('Financial Summary columns verified');
  }

  async verifyCompanyOverviewSection() {
    await this.page.getByText('COMPANY OVERVIEW').first().waitFor({ state: 'visible', timeout: 20000 });
    console.log('Company Overview section visible');
  }

  async verifyCompanyUpdateSection() {
    await this.page.getByText('COMPANY UPDATE').first().waitFor({ state: 'visible', timeout: 20000 });
    console.log('Company Update section visible');
  }

  // ── First company helpers ─────────────────────────────────────────────────

  async getFirstCompanyName(): Promise<string> {
    await this.page.locator(COMPANY_LIST_BTN).first().waitFor({ state: 'visible', timeout: 30000 });

    const name = await this.page.evaluate((selector: string) => {
      const headings = Array.from(document.querySelectorAll<HTMLElement>(selector))
        .filter((el) => el.textContent?.trim() !== 'Command Palette');
      return headings[0]?.textContent?.trim() ?? null;
    }, COMPANY_NAME_H2);

    if (!name) throw new Error('Could not find first company name on Fund I page');
    console.log(`First company name: "${name}"`);
    return name;
  }

  async captureFirstCompanyData(): Promise<string[]> {
    const values = await this.page.evaluate((h2Selector: string) => {
      const allH2 = Array.from(document.querySelectorAll<HTMLElement>(h2Selector))
        .filter((el) => el.textContent?.trim() !== 'Command Palette');

      if (!allH2.length) return [];

      const root = allH2[0].closest('section, article, [class*="company"], [class*="feed"], main') ?? document.body;
      const stopH2 = allH2[1] ?? null;

      const results: string[] = [];
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: (node) => {
          const parent = node.parentElement;
          if (!parent) return NodeFilter.FILTER_REJECT;
          const tag = parent.tagName.toLowerCase();
          if (tag === 'style' || tag === 'script') return NodeFilter.FILTER_REJECT;
          const text = (node.textContent ?? '').trim();
          if (!text || text.length < 2) return NodeFilter.FILTER_SKIP;
          return NodeFilter.FILTER_ACCEPT;
        },
      });

      let node: Node | null;
      while ((node = walker.nextNode())) {
        if (stopH2 && node.parentElement === stopH2) break;
        const text = (node.textContent ?? '').trim();
        if (text.length >= 2 && text.length <= 120) results.push(text);
        if (results.length >= 300) break;
      }

      return [...new Set(results)];
    }, COMPANY_NAME_H2);

    console.log(`Captured ${values.length} data points for first company`);
    return values;
  }

  // ── PDF download & verification ───────────────────────────────────────────

  async downloadTearSheets(): Promise<string> {
    ensureDownloadDir(DOWNLOAD_DIR);

    const btn = this.page.getByRole('button', { name: 'Download Tear Sheets' });
    await btn.waitFor({ state: 'visible', timeout: 30000 });

    const [download]: [Download] = await Promise.all([
      this.page.waitForEvent('download'),
      btn.click(),
    ]);

    const fileName = download.suggestedFilename() || 'tear-sheet.pdf';
    const filePath = path.join(DOWNLOAD_DIR, fileName);
    await download.saveAs(filePath);
    console.log(`PDF downloaded: ${filePath}`);
    return filePath;
  }

  async verifyScreenDataInPdf(screenValues: string[], pdfText: string) {
    const mismatches: string[] = [];
    for (const val of screenValues) {
      if (val.length < 3) continue;
      if (!pdfContains(pdfText, val)) mismatches.push(val);
    }

    if (mismatches.length > 0) {
      console.warn(`Values NOT found in PDF (${mismatches.length}/${screenValues.length}):`);
      mismatches.slice(0, 10).forEach((m) => console.warn(`  - "${m}"`));
    }

    const threshold = Math.ceil(screenValues.length * 0.1);
    expect(mismatches.length, 'Too many screen values missing from PDF').toBeLessThanOrEqual(threshold);
    console.log(`PDF check: ${screenValues.length - mismatches.length}/${screenValues.length} matched`);
  }

  // ── Home page search ──────────────────────────────────────────────────────

  async searchForCompany(companyName: string) {
    const input = this.page.locator('[placeholder="Search for Company"]');
    await input.waitFor({ state: 'visible', timeout: 30000 });
    await input.fill(companyName);
    await this.waitForTime(2000);
    console.log(`Searched for: "${companyName}"`);
  }

  async verifyCompanyInSearchResults(companyName: string) {
    const option = this.page.getByRole('option', { name: companyName, exact: true });
    await option.waitFor({ state: 'visible', timeout: 20000 });
    console.log(`"${companyName}" found in search results`);
  }

  async captureSearchResultCompanyData(companyName: string): Promise<string[]> {
    await this.page.getByRole('option', { name: companyName, exact: true }).click();
    await this.waitForTime(2000);

    const values = await this.page.evaluate(() => {
      const targetSections = ['Investment Summary', 'Most Recent Financing', 'Financial Summary'];
      const targetLower = targetSections.map((s) => s.toLowerCase());
      const results: string[] = [];

      // Locate target section headings (case-insensitive, any h1-h6)
      const allHeadings = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6'));
      const sectionHeadings = targetSections
        .map((name) =>
          allHeadings.find((h) => h.textContent?.trim().toLowerCase() === name.toLowerCase()) ?? null,
        )
        .filter((h): h is Element => h !== null);

      if (sectionHeadings.length === 0) return results;

      // Walk the full document body so the walker crosses sibling containers
      // (section headers and section bodies are siblings, not parent/child)
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode: (node) => {
          const parent = node.parentElement;
          if (!parent) return NodeFilter.FILTER_REJECT;
          const tag = parent.tagName.toLowerCase();
          if (tag === 'style' || tag === 'script') return NodeFilter.FILTER_REJECT;
          // Exclude UI control buttons (Edit, Configure, etc.)
          if (tag === 'button' || parent.closest('button')) return NodeFilter.FILTER_REJECT;
          const text = (node.textContent ?? '').trim();
          if (!text || text.length < 2) return NodeFilter.FILTER_SKIP;
          return NodeFilter.FILTER_ACCEPT;
        },
      });

      let node: Node | null;
      let inTargetSection = false;
      let foundCount = 0;

      while ((node = walker.nextNode())) {
        const el = node.parentElement;
        if (!el) continue;

        // Entering one of the three target section headings
        const enteredSection = sectionHeadings.find((h) => h === el || h.contains(el));
        if (enteredSection) {
          inTargetSection = true;
          foundCount++;
          continue; // skip the heading text itself
        }

        // At any other heading element: skip its text and stop if all sections are done
        const tagName = el.tagName.toLowerCase();
        if (/^h[1-6]$/.test(tagName)) {
          const headingText = el.textContent?.trim().toLowerCase() ?? '';
          if (!targetLower.includes(headingText) && foundCount >= sectionHeadings.length) break;
          continue;
        }

        if (inTargetSection) {
          const text = (node.textContent ?? '').trim();
          if (text.length >= 2 && text.length <= 100) results.push(text);
          if (results.length >= 300) break;
        }
      }

      return [...new Set(results)];
    });

    console.log(`Captured ${values.length} data points from company detail`);
    return values;
  }

  async verifyCompanyDetailMatchesPdf(companyDetailValues: string[], pdfText: string) {
    // Compare all values from Investment Summary, Most Recent Financing, and Financial Summary
    // against the PDF, excluding only the section heading labels themselves
    const sectionHeadings = new Set([
      'investment summary',
      'most recent financing',
      'financial summary',
    ]);
    const valuesToCheck = companyDetailValues.filter(
      (v) => v.length >= 3 && v.length <= 80 && !sectionHeadings.has(v.toLowerCase()),
    );

    if (valuesToCheck.length === 0) {
      console.warn('No values captured from company detail sections — skipping PDF comparison');
      return;
    }

    const mismatches: string[] = [];
    for (const val of valuesToCheck) {
      if (!pdfContains(pdfText, val)) mismatches.push(val);
    }

    if (mismatches.length > 0) {
      console.warn(`Values NOT in PDF (${mismatches.length}/${valuesToCheck.length}):`);
      mismatches.slice(0, 15).forEach((m) => console.warn(`  - "${m}"`));
    }

    const threshold = Math.ceil(valuesToCheck.length * 0.2);
    expect(mismatches.length, 'Too many company detail values missing from PDF').toBeLessThanOrEqual(threshold);
    console.log(`Company detail vs PDF: ${valuesToCheck.length - mismatches.length}/${valuesToCheck.length} values matched`);
  }

}
