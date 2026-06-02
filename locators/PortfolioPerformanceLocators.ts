export class PortfolioPerformanceLocators {

  // Sidebar navigation
  static readonly portfolioPerformanceButton = 'Portfolio Performance';
  static readonly fund1SidebarLink = '[data-sidebar="menu-sub-button"]';
  static readonly homepageLink = 'Homepage';

  // Fund I page — Download button (top right)
  static readonly downloadTearSheetsButton = 'Download Tear Sheets';

  // Company list (left panel)
  static readonly companySearchInput = 'Search companies';
  static readonly companyListItem = '[data-sidebar="menu-sub-button"], li a, [class*="company"] a, [class*="list"] a';

  // Right panel — metrics
  static readonly fmvLabel     = 'FMV';
  static readonly moicLabel    = 'MOIC';

  // Investment Summary rows (right panel)
  static readonly investmentSummarySection = 'INVESTMENT SUMMARY';

  // Home page
  static readonly homeSearchInput = '[placeholder="Search for Company"]';
}
