# Portfolio Performance Test Cases

## Test Suite Information
- **Module:** Portfolio Performance (Funds Overview, Fund I Page, Company Detail, Tear Sheet PDF)
- **Framework:** Playwright with TypeScript
- **Test File:** `tests/portfolioPerformance.spec.ts`
- **Page Object:** `Pages/PortfolioPerformancePage.ts`
- **Total Test Cases:** 31
- **Environments:** Staging (Vercel)
- **Page URL:** `/portfolio/funds`

---

## Automation Status

| Test ID | Test Name | Priority | Status |
|---------|-----------|----------|--------|
| PP001 | Navigate to Portfolio Performance and verify Funds page loads | P0 | ✅ Automated |
| PP002 | Verify Fund I card shows Companies, Fund Size, and Gross TVPI | P0 | ✅ Automated |
| PP003 | Verify Fund II card shows Companies, Fund Size, and Gross TVPI | P1 | ✅ Automated |
| PP004 | Click Explore Portfolio on Fund I and navigate to Fund I page | P0 | ✅ Automated |
| PP005 | Verify Fund I page header and breadcrumb | P1 | ✅ Automated |
| PP006 | Verify Updates Feed tab is visible | P1 | ✅ Automated |
| PP007 | Verify Grid View tab is visible | P1 | ✅ Automated |
| PP008 | Switch to Grid View and verify layout changes | P1 | ✅ Automated |
| PP009 | Switch back from Grid View to Updates Feed | P1 | ✅ Automated |
| PP010 | Verify Reporting Period label and default value are shown | P1 | ✅ Automated |
| PP011 | Verify Download Tear Sheets button is visible | P0 | ✅ Automated |
| PP012 | Verify company count label shows 20 COMPANIES | P1 | ✅ Automated |
| PP013 | Verify Altana is shown as first company in the list | P1 | ✅ Automated |
| PP014 | Search for a company and verify filtered results | P1 | ✅ Automated |
| PP015 | Clear company search and verify full list is restored | P1 | ✅ Automated |
| PP016 | Click a company in the list and verify right panel updates | P0 | ✅ Automated |
| PP017 | Verify companies with "No financial rights" warning are flagged | P1 | ✅ Automated |
| PP018 | Verify company with "Requires priced round for valuation" warning is flagged | P1 | ✅ Automated |
| PP019 | Verify FMV and MOIC metrics are shown for the default company | P0 | ✅ Automated |
| PP020 | Verify Company Overview section is displayed | P1 | ✅ Automated |
| PP021 | Verify Company Update section is displayed | P1 | ✅ Automated |
| PP022 | Verify Investment Summary section is displayed | P0 | ✅ Automated |
| PP023 | Verify all Investment Summary fields are present | P0 | ✅ Automated |
| PP024 | Verify Most Recent Financing section is displayed | P1 | ✅ Automated |
| PP025 | Verify Most Recent Financing fields are present | P1 | ✅ Automated |
| PP026 | Verify Financial Summary section is displayed with data columns | P1 | ✅ Automated |
| PP027 | Click second company and verify right panel updates with its detail | P1 | ✅ Automated |
| PP028 | Download Tear Sheets PDF and verify file is saved | P0 | ✅ Automated |
| PP029 | Compare screen data with downloaded PDF — at least 90% values must match | P0 | ✅ Automated |
| PP030 | Save company name from Fund I, search it on Homepage, verify in results | P1 | ✅ Automated |
| PP031 | Download PDF, navigate to home, search company, verify detail data matches PDF | P1 | ✅ Automated |

---

## Feature Overview

The Portfolio Performance section allows investors to view and analyse fund portfolios. It consists of:
- **Funds Overview** — shows all funds (Fund I, Fund II) with key metrics
- **Fund I / Fund II Page** — shows a company list (left panel) and selected company detail (right panel)
- **Company Detail** — shows FMV, MOIC, Investment Summary, Most Recent Financing, Financial Summary, Company Update narrative
- **Download Tear Sheets** — generates a PDF of all companies in the fund for the selected reporting period
- **Homepage Search** — allows searching by company name to cross-reference data

---

## Test Cases

---

### TC PP001 — Navigate to Portfolio Performance and verify Funds page loads

| Field | Detail |
|-------|--------|
| **Test ID** | PP001 |
| **Scenario** | Navigate to Portfolio Performance and verify Funds page loads |
| **Description** | Confirm the Portfolio Performance sidebar button expands and the Funds overview page renders correctly |
| **Priority** | P0 |
| **Type** | Functional / Navigation |

**Pre-conditions:**
- User is logged in with valid credentials

**Testing Steps:**
1. Login to the application
2. Click "Portfolio Performance" in the left sidebar
3. Observe the Funds overview page

**Expected Result:**
- Page heading "Funds" is displayed
- Fund I and Fund II cards are visible

---

### TC PP002 — Verify Fund I card shows Companies, Fund Size, and Gross TVPI

| Field | Detail |
|-------|--------|
| **Test ID** | PP002 |
| **Scenario** | Verify Fund I card metrics |
| **Description** | Validate that the Fund I card displays correct Companies count, Fund Size, and Gross TVPI values |
| **Priority** | P0 |
| **Type** | Functional / Data Validation |

**Pre-conditions:**
- User is on the Portfolio Performance Funds overview page

**Testing Steps:**
1. Login and navigate to Portfolio Performance
2. Locate the Fund I card
3. Verify Companies value
4. Verify Fund Size value
5. Verify Gross TVPI value

**Expected Result:**
- Fund I card shows: Companies = 26, Fund Size = $186.94M, Gross TVPI = 1.1x

---

### TC PP003 — Verify Fund II card shows Companies, Fund Size, and Gross TVPI

| Field | Detail |
|-------|--------|
| **Test ID** | PP003 |
| **Scenario** | Verify Fund II card metrics |
| **Description** | Validate that the Fund II card displays correct Companies count, Fund Size, and Gross TVPI values |
| **Priority** | P1 |
| **Type** | Functional / Data Validation |

**Pre-conditions:**
- User is on the Portfolio Performance Funds overview page

**Testing Steps:**
1. Login and navigate to Portfolio Performance
2. Locate the Fund II card
3. Verify Companies value
4. Verify Fund Size value
5. Verify Gross TVPI value

**Expected Result:**
- Fund II card shows: Companies = 1, Fund Size = $0.00M, Gross TVPI = 0.0x

---

### TC PP004 — Click Explore Portfolio on Fund I and navigate to Fund I page

| Field | Detail |
|-------|--------|
| **Test ID** | PP004 |
| **Scenario** | Explore Portfolio navigation |
| **Description** | Clicking "Explore Portfolio" on the Fund I card navigates to the Fund I detail page |
| **Priority** | P0 |
| **Type** | Functional / Navigation |

**Pre-conditions:**
- User is on the Portfolio Performance Funds overview page

**Testing Steps:**
1. Login and navigate to Portfolio Performance
2. Click "Explore Portfolio" on the Fund I card

**Expected Result:**
- User is taken to the Fund I page
- "Portfolio Performance" and "Fund I" text are visible in the header/breadcrumb

---

### TC PP005 — Verify Fund I page header and breadcrumb

| Field | Detail |
|-------|--------|
| **Test ID** | PP005 |
| **Scenario** | Fund I page header verification |
| **Description** | Verify the breadcrumb and page title correctly identify the Fund I · 2022 context |
| **Priority** | P1 |
| **Type** | Functional / UI |

**Pre-conditions:**
- User is logged in

**Testing Steps:**
1. Login and navigate to Portfolio Performance → Fund I (via sidebar)
2. Observe the page header area

**Expected Result:**
- "Portfolio Performance" text is visible in the breadcrumb
- "Fund I" text is visible in the breadcrumb

---

### TC PP006 — Verify Updates Feed tab is visible

| Field | Detail |
|-------|--------|
| **Test ID** | PP006 |
| **Scenario** | Updates Feed tab visibility |
| **Description** | The "Updates Feed" tab is present on the Fund I page |
| **Priority** | P1 |
| **Type** | Functional / UI |

**Pre-conditions:**
- User is on the Fund I page

**Testing Steps:**
1. Login and navigate to Portfolio Performance → Fund I
2. Observe the tabs at the top of the content area

**Expected Result:**
- "Updates Feed" tab is visible

---

### TC PP007 — Verify Grid View tab is visible

| Field | Detail |
|-------|--------|
| **Test ID** | PP007 |
| **Scenario** | Grid View tab visibility |
| **Description** | The "Grid View" tab is present on the Fund I page |
| **Priority** | P1 |
| **Type** | Functional / UI |

**Pre-conditions:**
- User is on the Fund I page

**Testing Steps:**
1. Login and navigate to Portfolio Performance → Fund I
2. Observe the tabs at the top of the content area

**Expected Result:**
- "Grid View" tab is visible alongside "Updates Feed"

---

### TC PP008 — Switch to Grid View and verify layout changes

| Field | Detail |
|-------|--------|
| **Test ID** | PP008 |
| **Scenario** | Switch to Grid View layout |
| **Description** | Clicking Grid View switches the layout from the side-by-side feed to a grid/table layout |
| **Priority** | P1 |
| **Type** | Functional |

**Pre-conditions:**
- User is on the Fund I page in Updates Feed view

**Testing Steps:**
1. Login and navigate to Portfolio Performance → Fund I
2. Confirm Updates Feed layout is active (left company list visible)
3. Click "Grid View" tab

**Expected Result:**
- Layout changes to a grid or table view
- Company list side panel is no longer the primary layout

---

### TC PP009 — Switch back from Grid View to Updates Feed

| Field | Detail |
|-------|--------|
| **Test ID** | PP009 |
| **Scenario** | Toggle back to Updates Feed |
| **Description** | After switching to Grid View, clicking Updates Feed restores the feed layout |
| **Priority** | P1 |
| **Type** | Functional |

**Pre-conditions:**
- User is on the Fund I page

**Testing Steps:**
1. Login and navigate to Fund I
2. Click "Grid View"
3. Click "Updates Feed"

**Expected Result:**
- Updates Feed layout restored — left company list panel is visible again

---

### TC PP010 — Verify Reporting Period label and default value are shown

| Field | Detail |
|-------|--------|
| **Test ID** | PP010 |
| **Scenario** | Reporting Period default value |
| **Description** | The Reporting Period label and dropdown default to "2025 Annual Report" on the Fund I page |
| **Priority** | P1 |
| **Type** | Functional / Data Validation |

**Pre-conditions:**
- User is on the Fund I page

**Testing Steps:**
1. Login and navigate to Portfolio Performance → Fund I
2. Observe the top right area of the content pane

**Expected Result:**
- "REPORTING PERIOD" label is visible
- "2025 Annual Report" is displayed as the selected value

---

### TC PP011 — Verify Download Tear Sheets button is visible

| Field | Detail |
|-------|--------|
| **Test ID** | PP011 |
| **Scenario** | Download Tear Sheets button presence |
| **Description** | The "Download Tear Sheets" button is present in the top right corner of the Fund I page |
| **Priority** | P0 |
| **Type** | Functional / UI |

**Pre-conditions:**
- User is on the Fund I page

**Testing Steps:**
1. Login and navigate to Portfolio Performance → Fund I
2. Observe the top right area

**Expected Result:**
- "Download Tear Sheets" button is visible and enabled

---

### TC PP012 — Verify company count label shows 20 COMPANIES

| Field | Detail |
|-------|--------|
| **Test ID** | PP012 |
| **Scenario** | Company count label |
| **Description** | The left panel displays "20 COMPANIES" as the count header for Fund I |
| **Priority** | P1 |
| **Type** | Functional / Data Validation |

**Pre-conditions:**
- User is on the Fund I page in Updates Feed view

**Testing Steps:**
1. Login and navigate to Portfolio Performance → Fund I
2. Observe the left panel company list header

**Expected Result:**
- "20 COMPANIES" label is displayed above the company list

---

### TC PP013 — Verify Altana is shown as first company in the list

| Field | Detail |
|-------|--------|
| **Test ID** | PP013 |
| **Scenario** | First company in list |
| **Description** | Altana appears as the first company in the Fund I company list |
| **Priority** | P1 |
| **Type** | Functional / Data Validation |

**Pre-conditions:**
- User is on the Fund I page in Updates Feed view

**Testing Steps:**
1. Login and navigate to Portfolio Performance → Fund I
2. Observe the first item in the left panel company list

**Expected Result:**
- "Altana" is visible at the top of the company list

---

### TC PP014 — Search for a company and verify filtered results

| Field | Detail |
|-------|--------|
| **Test ID** | PP014 |
| **Scenario** | Company search filter |
| **Description** | Typing a company name in the "Search companies" input filters the list to matching companies only |
| **Priority** | P1 |
| **Type** | Functional |

**Pre-conditions:**
- User is on the Fund I page

**Testing Steps:**
1. Login and navigate to Portfolio Performance → Fund I
2. Click the "Search companies" input in the left panel
3. Type "Flux"

**Expected Result:**
- "Flux" is shown in the company list
- Other companies (e.g., Altana) are no longer visible

---

### TC PP015 — Clear company search and verify full list is restored

| Field | Detail |
|-------|--------|
| **Test ID** | PP015 |
| **Scenario** | Clear company search |
| **Description** | Clearing the search input restores all 20 companies in the list |
| **Priority** | P1 |
| **Type** | Functional |

**Pre-conditions:**
- User has typed a search query in the "Search companies" input

**Testing Steps:**
1. Login and navigate to Portfolio Performance → Fund I
2. Type "Flux" in the search input — verify Altana is hidden
3. Clear the search input

**Expected Result:**
- The full company list is restored
- "Altana" is visible again

---

### TC PP016 — Click a company in the list and verify right panel updates

| Field | Detail |
|-------|--------|
| **Test ID** | PP016 |
| **Scenario** | Company selection updates right panel |
| **Description** | Clicking a company name in the left list updates the right panel to show that company's detail |
| **Priority** | P0 |
| **Type** | Functional |

**Pre-conditions:**
- User is on the Fund I page

**Testing Steps:**
1. Login and navigate to Portfolio Performance → Fund I
2. Click "Antares" in the company list

**Expected Result:**
- Right panel heading changes to "Antares"
- Company detail data for Antares is displayed

---

### TC PP017 — Verify companies with "No financial rights" warning are flagged

| Field | Detail |
|-------|--------|
| **Test ID** | PP017 |
| **Scenario** | No financial rights warning |
| **Description** | Companies with restricted financial data display a "No financial rights" warning badge in the list |
| **Priority** | P1 |
| **Type** | Functional / Data Validation |

**Pre-conditions:**
- User is on the Fund I page

**Testing Steps:**
1. Login and navigate to Portfolio Performance → Fund I
2. Locate "Function Health" in the company list and check for warning
3. Locate "Meter" in the company list and check for warning
4. Locate "Whisper Aero" in the company list and check for warning

**Expected Result:**
- "No financial rights" text is visible on: Function Health, Meter, Whisper Aero

---

### TC PP018 — Verify company with "Requires priced round for valuation" warning is flagged

| Field | Detail |
|-------|--------|
| **Test ID** | PP018 |
| **Scenario** | Requires priced round warning |
| **Description** | Companies that need a priced round for valuation display the appropriate warning in the list |
| **Priority** | P1 |
| **Type** | Functional / Data Validation |

**Pre-conditions:**
- User is on the Fund I page

**Testing Steps:**
1. Login and navigate to Portfolio Performance → Fund I
2. Locate "Black Buffalo" in the company list
3. Check for warning text on the company item

**Expected Result:**
- "Requires priced round for valuation" text is visible on the Black Buffalo list item

---

### TC PP019 — Verify FMV and MOIC metrics are shown for the default company

| Field | Detail |
|-------|--------|
| **Test ID** | PP019 |
| **Scenario** | FMV and MOIC metric labels |
| **Description** | The right panel displays FMV and MOIC metric labels for the default selected company (Altana) |
| **Priority** | P0 |
| **Type** | Functional / UI |

**Pre-conditions:**
- User is on the Fund I page

**Testing Steps:**
1. Login and navigate to Portfolio Performance → Fund I
2. Observe the right panel metric area

**Expected Result:**
- "FMV" label is visible with a dollar value
- "MOIC" label is visible with a multiplier value (e.g., 11.9x)

---

### TC PP020 — Verify Company Overview section is displayed

| Field | Detail |
|-------|--------|
| **Test ID** | PP020 |
| **Scenario** | Company Overview section |
| **Description** | The "COMPANY OVERVIEW" section heading is present in the right panel detail view |
| **Priority** | P1 |
| **Type** | Functional / UI |

**Pre-conditions:**
- User is on the Fund I page

**Testing Steps:**
1. Login and navigate to Portfolio Performance → Fund I
2. Observe the right panel for the default selected company

**Expected Result:**
- "COMPANY OVERVIEW" heading is visible in the right panel

---

### TC PP021 — Verify Company Update section is displayed

| Field | Detail |
|-------|--------|
| **Test ID** | PP021 |
| **Scenario** | Company Update section |
| **Description** | The "COMPANY UPDATE" section is present showing narrative updates for the reporting period |
| **Priority** | P1 |
| **Type** | Functional / UI |

**Pre-conditions:**
- User is on the Fund I page

**Testing Steps:**
1. Login and navigate to Portfolio Performance → Fund I
2. Observe the right panel

**Expected Result:**
- "COMPANY UPDATE" heading is visible
- Narrative text for the company update is displayed below it

---

### TC PP022 — Verify Investment Summary section is displayed

| Field | Detail |
|-------|--------|
| **Test ID** | PP022 |
| **Scenario** | Investment Summary section |
| **Description** | The "INVESTMENT SUMMARY" section heading is visible in the right panel |
| **Priority** | P0 |
| **Type** | Functional / UI |

**Pre-conditions:**
- User is on the Fund I page

**Testing Steps:**
1. Login and navigate to Portfolio Performance → Fund I
2. Scroll or observe the right panel

**Expected Result:**
- "INVESTMENT SUMMARY" heading is visible in the right panel

---

### TC PP023 — Verify all Investment Summary fields are present

| Field | Detail |
|-------|--------|
| **Test ID** | PP023 |
| **Scenario** | Investment Summary field completeness |
| **Description** | All required Investment Summary fields are present in the right panel |
| **Priority** | P0 |
| **Type** | Functional / Data Validation |

**Pre-conditions:**
- User is on the Fund I page

**Testing Steps:**
1. Login and navigate to Portfolio Performance → Fund I
2. Observe the Investment Summary section in the right panel

**Expected Result:**
All of the following field labels are visible:
- Initial Investment Date
- Lead / Participate
- Board Seat
- Initial Investment Amount
- Initial Investment Stage
- Follow On Capital
- Current Valuation
- Fully Diluted Ownership

---

### TC PP024 — Verify Most Recent Financing section is displayed

| Field | Detail |
|-------|--------|
| **Test ID** | PP024 |
| **Scenario** | Most Recent Financing section |
| **Description** | The "MOST RECENT FINANCING" section heading is visible in the right panel |
| **Priority** | P1 |
| **Type** | Functional / UI |

**Pre-conditions:**
- User is on the Fund I page

**Testing Steps:**
1. Login and navigate to Portfolio Performance → Fund I
2. Observe the right panel below Investment Summary

**Expected Result:**
- "MOST RECENT FINANCING" heading is visible

---

### TC PP025 — Verify Most Recent Financing fields are present

| Field | Detail |
|-------|--------|
| **Test ID** | PP025 |
| **Scenario** | Most Recent Financing field completeness |
| **Description** | All required Most Recent Financing fields are present in the right panel |
| **Priority** | P1 |
| **Type** | Functional / Data Validation |

**Pre-conditions:**
- User is on the Fund I page

**Testing Steps:**
1. Login and navigate to Portfolio Performance → Fund I
2. Observe the Most Recent Financing section

**Expected Result:**
All of the following field labels are visible:
- Close Date
- Lead Investor
- Stage
- Total Capital Raised
- Post-Money Valuation

---

### TC PP026 — Verify Financial Summary section is displayed with data columns

| Field | Detail |
|-------|--------|
| **Test ID** | PP026 |
| **Scenario** | Financial Summary section |
| **Description** | The Financial Summary section is visible with quarterly metric columns |
| **Priority** | P1 |
| **Type** | Functional / Data Validation |

**Pre-conditions:**
- User is on the Fund I page

**Testing Steps:**
1. Login and navigate to Portfolio Performance → Fund I
2. Scroll down in the right panel to the Financial Summary section

**Expected Result:**
- "Financial Summary" heading is visible
- Metric columns visible: Revenue, COGS, Gross Profit, Net Income, Cash

---

### TC PP027 — Click second company and verify right panel updates with its detail

| Field | Detail |
|-------|--------|
| **Test ID** | PP027 |
| **Scenario** | Right panel updates on company switch |
| **Description** | Clicking a different company in the list updates the right panel and shows that company's Investment Summary |
| **Priority** | P1 |
| **Type** | Functional |

**Pre-conditions:**
- User is on the Fund I page (default shows Altana)

**Testing Steps:**
1. Login and navigate to Portfolio Performance → Fund I
2. Click "Antares" in the left company list
3. Observe right panel heading
4. Observe Investment Summary section

**Expected Result:**
- Right panel heading changes to "Antares"
- Investment Summary section for Antares is displayed

---

### TC PP028 — Download Tear Sheets PDF and verify file is saved

| Field | Detail |
|-------|--------|
| **Test ID** | PP028 |
| **Scenario** | Tear Sheet PDF download |
| **Description** | Clicking "Download Tear Sheets" triggers a PDF download that is saved successfully to disk |
| **Priority** | P0 |
| **Type** | Functional |

**Pre-conditions:**
- User is on the Fund I page

**Testing Steps:**
1. Login and navigate to Portfolio Performance → Fund I
2. Click the "Download Tear Sheets" button (top right)
3. Wait for the download to complete

**Expected Result:**
- A PDF file is saved to the local downloads folder
- The file size is greater than 0 bytes

---

### TC PP029 — Compare screen data with downloaded PDF — at least 90% values must match

| Field | Detail |
|-------|--------|
| **Test ID** | PP029 |
| **Scenario** | PDF vs screen data comparison |
| **Description** | Data visible on the Fund I screen for the first company matches the content of the downloaded Tear Sheet PDF |
| **Priority** | P0 |
| **Type** | Data Integrity |

**Pre-conditions:**
- User is on the Fund I page

**Testing Steps:**
1. Login and navigate to Portfolio Performance → Fund I
2. Capture all visible data values from the first company (Altana) section
3. Click "Download Tear Sheets" and save the PDF
4. Parse the PDF text content
5. Compare screen values against PDF text

**Expected Result:**
- At least 90% of the data values captured from the screen are found within the PDF text
- Mismatches are limited to UI chrome elements (navigation labels, tab names) — not actual data values

---

### TC PP030 — Save company name from Fund I, search it on Homepage, verify in results

| Field | Detail |
|-------|--------|
| **Test ID** | PP030 |
| **Scenario** | Cross-page company search |
| **Description** | The first company name from the Fund I portfolio list can be found via the Homepage search |
| **Priority** | P1 |
| **Type** | Functional / Integration |

**Pre-conditions:**
- User is logged in

**Testing Steps:**
1. Login and navigate to Portfolio Performance → Fund I
2. Note the name of the first company in the list (Altana)
3. Navigate to Homepage
4. Type the company name in the "Search for Company" input
5. Observe the search results dropdown

**Expected Result:**
- The company name (Altana) appears as an option in the search results dropdown

---

### TC PP031 — Download PDF, navigate to home, search company, verify detail data matches PDF

| Field | Detail |
|-------|--------|
| **Test ID** | PP031 |
| **Scenario** | End-to-end PDF and company detail cross-verification |
| **Description** | Full end-to-end flow: Download the Tear Sheet PDF from Fund I, then navigate to the Homepage, search for the first company, open its detail page, and verify that the financial data shown matches the downloaded PDF |
| **Priority** | P1 |
| **Type** | Data Integrity / End-to-End |

**Pre-conditions:**
- User is logged in

**Testing Steps:**
1. Login and navigate to Portfolio Performance → Fund I
2. Note the first company name (Altana)
3. Click "Download Tear Sheets" and save the PDF
4. Parse the PDF text content
5. Navigate to Homepage
6. Search for the company name in "Search for Company"
7. Select the exact company from the dropdown (not a partial match)
8. Observe the company detail page
9. Capture Investment Summary, Most Recent Financing, and Financial Summary values
10. Compare captured values against the PDF text

**Expected Result:**
- Company appears in homepage search results
- Investment Summary financial values (dates, amounts, percentages) from the company detail page are found in the downloaded PDF

---

## Notes

- Tests PP001–PP027 cover UI presence and functional behaviour
- Tests PP028–PP029 cover the Tear Sheet PDF download and data integrity
- Tests PP030–PP031 cover cross-page company search and PDF cross-verification
- The 11 values that consistently do not appear in the PDF are UI elements (navigation labels, tab names, warnings) — this is expected behaviour since the PDF is a data export, not a UI snapshot
- Companies with "No financial rights" (Function Health, Meter, Paint Jet, Whisper Aero) will not have financial data in the tear sheet
- Companies with "Requires priced round for valuation" (Black Buffalo) will show placeholder valuations
