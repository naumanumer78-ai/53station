# Fund Performance Test Cases

## Test Suite Information
- **Module:** Fund Performance (Navigation, Fund I Page, Fund II Page, Summary, Investments, Reports)
- **Framework:** Playwright with TypeScript
- **Test File:** `tests/fundPerformance.spec.ts`
- **Page Object:** `Pages/FundPerformancePage.ts`
- **Total Test Cases:** 42
- **Environments:** Staging (Vercel)

---

## Automation Status

| Test ID | Test Name | Priority | Status |
|---------|-----------|----------|--------|
| FP001 | Navigate to Fund Performance and verify sub-links appear | P0 | ✅ Automated |
| FP002 | Click Fund I and verify page loads | P0 | ✅ Automated |
| FP003 | Click Fund II and verify page loads | P0 | ✅ Automated |
| FP004 | Verify reporting period shows 2025 Annual Report | P1 | ✅ Automated |
| FP005 | Verify Live data differs indicator is visible | P1 | ✅ Automated |
| FP006 | Verify all top metric labels are displayed on Fund I | P0 | ✅ Automated |
| FP007 | Verify Total FMV value on Fund I | P0 | ✅ Automated |
| FP008 | Verify Gross TVPI value on Fund I | P0 | ✅ Automated |
| FP009 | Verify Net TVPI value on Fund I | P0 | ✅ Automated |
| FP010 | Verify Fund Overview section is displayed | P1 | ✅ Automated |
| FP011 | Verify Fund I Overview narrative text is shown | P1 | ✅ Automated |
| FP012 | Verify Recent Investments section is visible | P1 | ✅ Automated |
| FP013 | Verify New Portfolio Companies sub-section is visible | P1 | ✅ Automated |
| FP014 | Verify Follow-On Investment sub-section is visible | P1 | ✅ Automated |
| FP015 | Verify most recent portfolio company (Range) appears in Recent Investments | P1 | ✅ Automated |
| FP016 | Verify Fund I Summary section is visible | P0 | ✅ Automated |
| FP017 | Verify Total Fund Size value in Fund I Summary | P0 | ✅ Automated |
| FP018 | Verify Performance sub-section in Fund I Summary | P1 | ✅ Automated |
| FP019 | Verify Direct Investments section is visible | P0 | ✅ Automated |
| FP020 | Verify Direct Investments table column headers | P0 | ✅ Automated |
| FP021 | Verify first company (Black Buffalo) is in Direct Investments | P1 | ✅ Automated |
| FP022 | Verify Altana shows correct MOIC (11.9x) in Direct Investments | P0 | ✅ Automated |
| FP023 | Verify Function Health appears in Direct Investments | P1 | ✅ Automated |
| FP024 | Verify Fund Investments section is visible on Fund I | P1 | ✅ Automated |
| FP025 | Verify Fund Investments table column headers | P1 | ✅ Automated |
| FP026 | Verify Floating Point appears in Fund Investments | P1 | ✅ Automated |
| FP027 | Verify Historical Reports section is visible | P1 | ✅ Automated |
| FP028 | Verify 2025 Annual Report is listed in Historical Reports | P1 | ✅ Automated |
| FP029 | Verify Upload Fund Report button is visible | P1 | ✅ Automated |
| FP030 | Navigate to Fund II and verify page loads | P0 | ✅ Automated |
| FP031 | Verify all top metric labels are displayed on Fund II | P0 | ✅ Automated |
| FP032 | Verify Fund II reporting period shows 2025 Annual Report | P1 | ✅ Automated |
| FP033 | Verify Fund II Direct Investments shows Perplexity AI | P0 | ✅ Automated |
| FP034 | Verify Fund II Historical Reports section is visible | P1 | ✅ Automated |
| FP035 | Navigate to Add new fund page and verify it loads | P0 | ✅ Automated |
| FP036 | Verify Step 1 (Basic information) form fields are present | P0 | ✅ Automated |
| FP037 | Click Next and verify navigation to Fund terms step | P0 | ✅ Automated |
| FP038 | Verify Step 2 (Fund terms) form fields are present | P0 | ✅ Automated |
| FP039 | Back button on Step 2 returns to Step 1 with data retained | P1 | ✅ Automated |
| FP040 | Create a new fund end-to-end and verify success | P0 | ✅ Automated |
| FP041 | Cancel from Step 1 returns user without creating a fund | P1 | ✅ Automated |
| FP042 | Delete a fund and verify it is removed from sidebar | P0 | ✅ Automated |

---

## Feature Overview

The Fund Performance section provides GPs and investors with a detailed view of each fund's financial health, portfolio companies, and investment activity. It consists of:
- **Sidebar Navigation** — "Fund Performance" expands to show "Add new fund", "Fund I", "Fund II"
- **Top Metrics Bar** — Total FMV, Portfolio count, Gross TVPI, Net TVPI
- **Reporting Period** — Button showing selected period (e.g. "2025 Annual Report"); "Live data differs" banner when snapshot data differs from live
- **Fund Overview** — Narrative description of the fund with an Edit button
- **Recent Investments** — Sub-sections for New Portfolio Companies and Follow-On Investments
- **Fund Summary Table** — Detailed financial breakdown: fund size, fees, investable capital, reserves, performance
- **Portfolio — Direct Investments** — Table of direct company investments with: Name, Sector, Initial Investment Date, Stage, Ownership, Capital Committed, FMV, MOIC, Overall Performance
- **Portfolio — Fund Investments** — Table of fund-of-fund investments (Fund I only): Name, Fund, Initial Investment Date, Capital Committed, Capital Called, FMV, Overall Performance
- **Historical Reports** — Uploaded PDF reports with upload capability
- **Add New Fund** — Two-step wizard: Step 1 (Basic information: Fund Name, Vintage Year, Fund Size, Status, Description) → Step 2 (Fund terms: Management Fee, Fund Duration, Reserve %, Initial Check %). Submitting creates the fund and adds it to the sidebar. Deleting a fund requires Edit → Delete fund → Confirm delete confirmation dialog.

---

## Fund I Key Data (2025 Annual Report period)

| Metric | Value |
|--------|-------|
| Total FMV | $281.8M |
| Portfolio | 20 |
| Gross TVPI | 2.0x |
| Net TVPI | 2.0x |
| Total Fund Size | $186.9M |

### Direct Investments (20 companies)
Black Buffalo, Altana (MOIC 11.9x), Whisper Aero, Flux, Emergence Software, Collective, HomeCloud, Paint Jet, Goodship, GreenLite, Function Health, Tori, Wealth.Com, LabViva, Kaya AI, Ketryx, Meter, ConCntric, Antares, Range

### Fund Investments (4 entries)
Floating Point (Fund II), Red Cell (Fund II), Listen Ventures (Fund IV), Floating Point (Fund III)

---

## Fund II Key Data (2025 Annual Report period)

| Metric | Value |
|--------|-------|
| Total FMV | $144K |
| Portfolio | 1 |
| Gross TVPI | 0.0x |
| Net TVPI | 0.0x |

### Direct Investments (1 company)
Perplexity AI, Inc.

---

## Test Cases

---

### TC FP001 — Navigate to Fund Performance and verify sub-links appear

| Field | Detail |
|-------|--------|
| **Test ID** | FP001 |
| **Scenario** | Fund Performance sidebar expansion |
| **Description** | Clicking "Fund Performance" in the sidebar expands it to show Fund I, Fund II, and Add new fund sub-links |
| **Priority** | P0 |
| **Type** | Functional / Navigation |

**Pre-conditions:**
- User is logged in

**Testing Steps:**
1. Login to the application
2. Click "Fund Performance" in the left sidebar
3. Observe the sub-links that appear

**Expected Result:**
- "Fund I" sub-link is visible
- "Fund II" sub-link is visible
- "Add new fund" sub-link is visible

---

### TC FP002 — Click Fund I and verify page loads

| Field | Detail |
|-------|--------|
| **Test ID** | FP002 |
| **Scenario** | Fund I navigation |
| **Description** | Clicking "Fund I" under Fund Performance navigates to the Fund I performance page |
| **Priority** | P0 |
| **Type** | Functional / Navigation |

**Pre-conditions:**
- User is logged in

**Testing Steps:**
1. Login and expand Fund Performance sidebar
2. Click "Fund I"

**Expected Result:**
- Page loads with "Fund Performance" in the breadcrumb/header
- "Fund I" heading is visible

---

### TC FP003 — Click Fund II and verify page loads

| Field | Detail |
|-------|--------|
| **Test ID** | FP003 |
| **Scenario** | Fund II navigation |
| **Description** | Clicking "Fund II" under Fund Performance navigates to the Fund II performance page |
| **Priority** | P0 |
| **Type** | Functional / Navigation |

**Pre-conditions:**
- User is logged in

**Testing Steps:**
1. Login and expand Fund Performance sidebar
2. Click "Fund II"

**Expected Result:**
- Page loads with "Fund Performance" in the header
- "Fund II" heading is visible

---

### TC FP004 — Verify reporting period shows 2025 Annual Report

| Field | Detail |
|-------|--------|
| **Test ID** | FP004 |
| **Scenario** | Reporting period default value |
| **Description** | The reporting period button on Fund I defaults to "2025 Annual Report" |
| **Priority** | P1 |
| **Type** | Functional / Data Validation |

**Pre-conditions:**
- User is on the Fund I page

**Testing Steps:**
1. Login and navigate to Fund Performance → Fund I
2. Observe the top right area near the header

**Expected Result:**
- A button labelled "2025 Annual Report" is visible

---

### TC FP005 — Verify Live data differs indicator is visible

| Field | Detail |
|-------|--------|
| **Test ID** | FP005 |
| **Scenario** | Live data differs banner |
| **Description** | When viewing a historical reporting period snapshot, a "Live data differs" notice is shown |
| **Priority** | P1 |
| **Type** | Functional / UI |

**Pre-conditions:**
- User is on the Fund I page with 2025 Annual Report period selected

**Testing Steps:**
1. Login and navigate to Fund Performance → Fund I
2. Observe the page header area

**Expected Result:**
- "Live data differs" text is visible

---

### TC FP006 — Verify all top metric labels are displayed on Fund I

| Field | Detail |
|-------|--------|
| **Test ID** | FP006 |
| **Scenario** | Top metrics label presence |
| **Description** | All four key metric labels are visible in the metrics bar at the top of the Fund I page |
| **Priority** | P0 |
| **Type** | Functional / UI |

**Pre-conditions:**
- User is on the Fund I page

**Testing Steps:**
1. Login and navigate to Fund Performance → Fund I
2. Observe the metrics row below the header

**Expected Result:**
- "Total FMV" label visible
- "Portfolio" label visible
- "Gross TVPI" label visible
- "Net TVPI" label visible

---

### TC FP007 — Verify Total FMV value on Fund I

| Field | Detail |
|-------|--------|
| **Test ID** | FP007 |
| **Scenario** | Total FMV metric value |
| **Description** | The Total FMV metric shows the correct value for Fund I |
| **Priority** | P0 |
| **Type** | Functional / Data Validation |

**Pre-conditions:**
- User is on the Fund I page (2025 Annual Report period)

**Testing Steps:**
1. Login and navigate to Fund Performance → Fund I
2. Observe the Total FMV metric

**Expected Result:**
- Total FMV shows "$281.8M"

---

### TC FP008 — Verify Gross TVPI value on Fund I

| Field | Detail |
|-------|--------|
| **Test ID** | FP008 |
| **Scenario** | Gross TVPI metric value |
| **Description** | The Gross TVPI metric shows the correct multiplier for Fund I |
| **Priority** | P0 |
| **Type** | Functional / Data Validation |

**Pre-conditions:**
- User is on the Fund I page (2025 Annual Report period)

**Testing Steps:**
1. Login and navigate to Fund Performance → Fund I
2. Observe the Gross TVPI metric

**Expected Result:**
- Gross TVPI shows "2.0x"

---

### TC FP009 — Verify Net TVPI value on Fund I

| Field | Detail |
|-------|--------|
| **Test ID** | FP009 |
| **Scenario** | Net TVPI metric value |
| **Description** | The Net TVPI metric shows the correct multiplier for Fund I |
| **Priority** | P0 |
| **Type** | Functional / Data Validation |

**Pre-conditions:**
- User is on the Fund I page (2025 Annual Report period)

**Testing Steps:**
1. Login and navigate to Fund Performance → Fund I
2. Observe the Net TVPI metric

**Expected Result:**
- Net TVPI shows "2.0x"

---

### TC FP010 — Verify Fund Overview section is displayed

| Field | Detail |
|-------|--------|
| **Test ID** | FP010 |
| **Scenario** | Fund Overview section presence |
| **Description** | The "Fund Overview" section heading is visible on the Fund I page |
| **Priority** | P1 |
| **Type** | Functional / UI |

**Pre-conditions:**
- User is on the Fund I page

**Testing Steps:**
1. Login and navigate to Fund Performance → Fund I
2. Observe the content area below the metrics

**Expected Result:**
- "Fund Overview" heading is visible

---

### TC FP011 — Verify Fund I Overview narrative text is shown

| Field | Detail |
|-------|--------|
| **Test ID** | FP011 |
| **Scenario** | Fund Overview content |
| **Description** | The Fund I Overview section contains narrative text about the fund |
| **Priority** | P1 |
| **Type** | Functional / Data Validation |

**Pre-conditions:**
- User is on the Fund I page

**Testing Steps:**
1. Login and navigate to Fund Performance → Fund I
2. Read the Fund Overview narrative text

**Expected Result:**
- Narrative text mentioning "53 Stations" is visible in the Fund Overview section

---

### TC FP012 — Verify Recent Investments section is visible

| Field | Detail |
|-------|--------|
| **Test ID** | FP012 |
| **Scenario** | Recent Investments section presence |
| **Description** | The "Recent Investments" section heading is visible on the Fund I page |
| **Priority** | P1 |
| **Type** | Functional / UI |

**Pre-conditions:**
- User is on the Fund I page

**Expected Result:**
- "Recent Investments" heading is visible

---

### TC FP013 — Verify New Portfolio Companies sub-section is visible

| Field | Detail |
|-------|--------|
| **Test ID** | FP013 |
| **Scenario** | New Portfolio Companies presence |
| **Description** | The "New Portfolio Companies" sub-section within Recent Investments is visible |
| **Priority** | P1 |
| **Type** | Functional / UI |

**Pre-conditions:**
- User is on the Fund I page

**Expected Result:**
- "New Portfolio Companies" heading is visible

---

### TC FP014 — Verify Follow-On Investment sub-section is visible

| Field | Detail |
|-------|--------|
| **Test ID** | FP014 |
| **Scenario** | Follow-On Investment presence |
| **Description** | The "Follow-On Investment" sub-section within Recent Investments is visible |
| **Priority** | P1 |
| **Type** | Functional / UI |

**Pre-conditions:**
- User is on the Fund I page

**Expected Result:**
- "Follow-On Investment" heading is visible

---

### TC FP015 — Verify most recent portfolio company (Range) appears in Recent Investments

| Field | Detail |
|-------|--------|
| **Test ID** | FP015 |
| **Scenario** | Most recent company in Recent Investments |
| **Description** | The most recently added portfolio company "Range" is shown in the Recent Investments section |
| **Priority** | P1 |
| **Type** | Functional / Data Validation |

**Pre-conditions:**
- User is on the Fund I page (2025 Annual Report period)

**Expected Result:**
- "Range" is visible in the Recent Investments section

---

### TC FP016 — Verify Fund I Summary section is visible

| Field | Detail |
|-------|--------|
| **Test ID** | FP016 |
| **Scenario** | Fund I Summary section presence |
| **Description** | The "Fund I Summary" section heading is visible on the page |
| **Priority** | P0 |
| **Type** | Functional / UI |

**Pre-conditions:**
- User is on the Fund I page

**Expected Result:**
- "Fund I Summary" heading is visible

---

### TC FP017 — Verify Total Fund Size value in Fund I Summary

| Field | Detail |
|-------|--------|
| **Test ID** | FP017 |
| **Scenario** | Total Fund Size data validation |
| **Description** | The Fund I Summary table shows the correct Total Fund Size |
| **Priority** | P0 |
| **Type** | Functional / Data Validation |

**Pre-conditions:**
- User is on the Fund I page (2025 Annual Report period)

**Testing Steps:**
1. Login and navigate to Fund Performance → Fund I
2. Locate the Fund I Summary table
3. Find the "Total Fund Size" row

**Expected Result:**
- "Total Fund Size" row shows "$186.9" (M)

---

### TC FP018 — Verify Performance sub-section in Fund I Summary

| Field | Detail |
|-------|--------|
| **Test ID** | FP018 |
| **Scenario** | Performance sub-section in Summary |
| **Description** | The Fund I Summary contains a "Performance" sub-section showing Gross and Net TVPI |
| **Priority** | P1 |
| **Type** | Functional / UI |

**Pre-conditions:**
- User is on the Fund I page

**Expected Result:**
- "Performance" sub-heading visible within Fund I Summary
- Gross TVPI and Net TVPI values shown

---

### TC FP019 — Verify Direct Investments section is visible

| Field | Detail |
|-------|--------|
| **Test ID** | FP019 |
| **Scenario** | Direct Investments section presence |
| **Description** | The "Direct Investments" table section is visible in the Portfolio area |
| **Priority** | P0 |
| **Type** | Functional / UI |

**Pre-conditions:**
- User is on the Fund I page

**Expected Result:**
- "Direct Investments" heading is visible

---

### TC FP020 — Verify Direct Investments table column headers

| Field | Detail |
|-------|--------|
| **Test ID** | FP020 |
| **Scenario** | Direct Investments column completeness |
| **Description** | All required column headers are present in the Direct Investments table |
| **Priority** | P0 |
| **Type** | Functional / Data Validation |

**Pre-conditions:**
- User is on the Fund I page

**Testing Steps:**
1. Login and navigate to Fund Performance → Fund I
2. Scroll to the Direct Investments table
3. Check all column headers

**Expected Result:**
All of the following column headers are visible:
- Name
- Sector
- Initial Investment Date
- Stage
- Capital Committed
- Fair Market Value
- MOIC

---

### TC FP021 — Verify first company (Black Buffalo) is in Direct Investments

| Field | Detail |
|-------|--------|
| **Test ID** | FP021 |
| **Scenario** | First entry in Direct Investments |
| **Description** | "Black Buffalo" appears as the first entry in the Direct Investments table |
| **Priority** | P1 |
| **Type** | Functional / Data Validation |

**Pre-conditions:**
- User is on the Fund I page (2025 Annual Report period)

**Expected Result:**
- "Black Buffalo" is visible in the Direct Investments table

---

### TC FP022 — Verify Altana shows correct MOIC (11.9x) in Direct Investments

| Field | Detail |
|-------|--------|
| **Test ID** | FP022 |
| **Scenario** | Altana MOIC data validation |
| **Description** | The Altana row in Direct Investments shows the correct MOIC of 11.9x |
| **Priority** | P0 |
| **Type** | Functional / Data Validation |

**Pre-conditions:**
- User is on the Fund I page (2025 Annual Report period)

**Testing Steps:**
1. Login and navigate to Fund Performance → Fund I
2. Locate the Altana row in the Direct Investments table
3. Read the MOIC column value

**Expected Result:**
- Altana row shows MOIC = "11.9x"

---

### TC FP023 — Verify Function Health appears in Direct Investments

| Field | Detail |
|-------|--------|
| **Test ID** | FP023 |
| **Scenario** | Function Health in Direct Investments |
| **Description** | "Function Health" is present as a portfolio company in the Direct Investments table |
| **Priority** | P1 |
| **Type** | Functional / Data Validation |

**Pre-conditions:**
- User is on the Fund I page

**Expected Result:**
- "Function Health" is visible in the Direct Investments table

---

### TC FP024 — Verify Fund Investments section is visible on Fund I

| Field | Detail |
|-------|--------|
| **Test ID** | FP024 |
| **Scenario** | Fund Investments section presence |
| **Description** | The "Fund Investments" section (fund-of-fund investments) is visible on the Fund I page |
| **Priority** | P1 |
| **Type** | Functional / UI |

**Pre-conditions:**
- User is on the Fund I page

**Expected Result:**
- "Fund Investments" heading is visible

---

### TC FP025 — Verify Fund Investments table column headers

| Field | Detail |
|-------|--------|
| **Test ID** | FP025 |
| **Scenario** | Fund Investments column completeness |
| **Description** | All required column headers are present in the Fund Investments table |
| **Priority** | P1 |
| **Type** | Functional / Data Validation |

**Pre-conditions:**
- User is on the Fund I page

**Expected Result:**
All of the following column headers are visible:
- Name
- Fund
- Capital Committed
- Capital Called
- FMV

---

### TC FP026 — Verify Floating Point appears in Fund Investments

| Field | Detail |
|-------|--------|
| **Test ID** | FP026 |
| **Scenario** | Fund Investments data |
| **Description** | "Floating Point" appears as a fund-of-fund investment in the Fund Investments table |
| **Priority** | P1 |
| **Type** | Functional / Data Validation |

**Pre-conditions:**
- User is on the Fund I page

**Expected Result:**
- "Floating Point" is visible in the Fund Investments table

---

### TC FP027 — Verify Historical Reports section is visible

| Field | Detail |
|-------|--------|
| **Test ID** | FP027 |
| **Scenario** | Historical Reports section presence |
| **Description** | The "Historical Reports" section is visible at the bottom of the Fund I page |
| **Priority** | P1 |
| **Type** | Functional / UI |

**Pre-conditions:**
- User is on the Fund I page

**Expected Result:**
- "Historical Reports" heading is visible

---

### TC FP028 — Verify 2025 Annual Report is listed in Historical Reports

| Field | Detail |
|-------|--------|
| **Test ID** | FP028 |
| **Scenario** | Historical report listed |
| **Description** | The "2025 Annual Report" document appears in the Historical Reports section |
| **Priority** | P1 |
| **Type** | Functional / Data Validation |

**Pre-conditions:**
- User is on the Fund I page

**Expected Result:**
- "2025 Annual Report" is visible in the Historical Reports list

---

### TC FP029 — Verify Upload Fund Report button is visible

| Field | Detail |
|-------|--------|
| **Test ID** | FP029 |
| **Scenario** | Upload button presence |
| **Description** | The "Upload Fund Report" button is visible in the Historical Reports section |
| **Priority** | P1 |
| **Type** | Functional / UI |

**Pre-conditions:**
- User is on the Fund I page

**Expected Result:**
- "Upload Fund Report" button is visible and accessible

---

### TC FP030 — Navigate to Fund II and verify page loads

| Field | Detail |
|-------|--------|
| **Test ID** | FP030 |
| **Scenario** | Fund II page load |
| **Description** | Navigating to Fund II under Fund Performance loads the Fund II performance page |
| **Priority** | P0 |
| **Type** | Functional / Navigation |

**Pre-conditions:**
- User is logged in

**Expected Result:**
- "Fund Performance" header visible
- "Fund II" heading visible

---

### TC FP031 — Verify all top metric labels are displayed on Fund II

| Field | Detail |
|-------|--------|
| **Test ID** | FP031 |
| **Scenario** | Fund II metric labels |
| **Description** | All four key metric labels are visible on the Fund II page |
| **Priority** | P0 |
| **Type** | Functional / UI |

**Pre-conditions:**
- User is on the Fund II page

**Expected Result:**
- "Total FMV", "Portfolio", "Gross TVPI", "Net TVPI" all visible

---

### TC FP032 — Verify Fund II reporting period shows 2025 Annual Report

| Field | Detail |
|-------|--------|
| **Test ID** | FP032 |
| **Scenario** | Fund II reporting period |
| **Description** | The reporting period button on Fund II defaults to "2025 Annual Report" |
| **Priority** | P1 |
| **Type** | Functional / Data Validation |

**Pre-conditions:**
- User is on the Fund II page

**Expected Result:**
- "2025 Annual Report" button is visible

---

### TC FP033 — Verify Fund II Direct Investments shows Perplexity AI

| Field | Detail |
|-------|--------|
| **Test ID** | FP033 |
| **Scenario** | Fund II portfolio company |
| **Description** | "Perplexity AI" is shown as the portfolio company in the Fund II Direct Investments table |
| **Priority** | P0 |
| **Type** | Functional / Data Validation |

**Pre-conditions:**
- User is on the Fund II page (2025 Annual Report period)

**Testing Steps:**
1. Login and navigate to Fund Performance → Fund II
2. Scroll to the Direct Investments table

**Expected Result:**
- "Perplexity AI" (or "Perplexity AI, Inc.") is visible in the Direct Investments table

---

### TC FP034 — Verify Fund II Historical Reports section is visible

| Field | Detail |
|-------|--------|
| **Test ID** | FP034 |
| **Scenario** | Fund II Historical Reports |
| **Description** | The Historical Reports section is present on the Fund II page |
| **Priority** | P1 |
| **Type** | Functional / UI |

**Pre-conditions:**
- User is on the Fund II page

**Expected Result:**
- "Historical Reports" heading is visible

---

---

### TC FP035 — Navigate to Add new fund page and verify it loads

| Field | Detail |
|-------|--------|
| **Test ID** | FP035 |
| **Scenario** | Add new fund page load |
| **Description** | Clicking "Add new fund" in the Fund Performance sidebar navigates to the fund creation wizard and displays both step indicators |
| **Priority** | P0 |
| **Type** | Functional / Navigation |

**Pre-conditions:**
- User is logged in

**Testing Steps:**
1. Login to the application
2. Click "Fund Performance" in the sidebar to expand it
3. Click "Add new fund"

**Expected Result:**
- Page heading "Add new fund" is displayed
- "Basic information" step indicator is visible
- "Fund terms" step indicator is visible

---

### TC FP036 — Verify Step 1 (Basic information) form fields are present

| Field | Detail |
|-------|--------|
| **Test ID** | FP036 |
| **Scenario** | Step 1 field presence |
| **Description** | All required input fields and the Next button are present on the Basic information step |
| **Priority** | P0 |
| **Type** | Functional / UI |

**Pre-conditions:**
- User is on the Add new fund page (Step 1)

**Testing Steps:**
1. Login and navigate to Fund Performance → Add new fund
2. Observe the Step 1 form

**Expected Result:**
All of the following are present:
- Fund Name input (placeholder: "Enter fund name", required)
- Vintage Year input (placeholder: "e.g., 2024")
- Fund Size input (placeholder: "e.g., 50,000,000")
- Next button
- Cancel button

---

### TC FP037 — Click Next and verify navigation to Fund terms step

| Field | Detail |
|-------|--------|
| **Test ID** | FP037 |
| **Scenario** | Next button navigation |
| **Description** | Filling Fund Name and Vintage Year and clicking Next advances the wizard to the Fund terms step |
| **Priority** | P0 |
| **Type** | Functional / Navigation |

**Pre-conditions:**
- User is on Step 1 of the Add new fund wizard

**Testing Steps:**
1. Login and navigate to Add new fund
2. Fill Fund Name with any value
3. Fill Vintage Year with any 4-digit year
4. Click Next

**Expected Result:**
- Wizard advances to Step 2
- "Fund terms" step is active
- "Back" button is visible
- "Create Fund" button is visible

---

### TC FP038 — Verify Step 2 (Fund terms) form fields are present

| Field | Detail |
|-------|--------|
| **Test ID** | FP038 |
| **Scenario** | Step 2 field presence |
| **Description** | All required input fields and action buttons are present on the Fund terms step |
| **Priority** | P0 |
| **Type** | Functional / UI |

**Pre-conditions:**
- User has completed Step 1 and is on Step 2

**Testing Steps:**
1. Login and navigate to Add new fund
2. Fill Fund Name, Vintage Year, Fund Size on Step 1
3. Click Next to advance to Step 2
4. Observe the Step 2 form

**Expected Result:**
All of the following are present:
- Management Fee input (placeholder: "e.g., 2")
- Fund Duration (Years) input (placeholder: "e.g., 3")
- Reserve Percent input (placeholder: "e.g., 30")
- Initial Check Percent input (placeholder: "e.g., 70")
- Create Fund button
- Back button

---

### TC FP039 — Back button on Step 2 returns to Step 1 with data retained

| Field | Detail |
|-------|--------|
| **Test ID** | FP039 |
| **Scenario** | Back navigation preserves Step 1 data |
| **Description** | Clicking Back on Step 2 returns the user to Step 1 and the previously entered Fund Name is still present |
| **Priority** | P1 |
| **Type** | Functional / Navigation |

**Pre-conditions:**
- User is on Step 2 of the Add new fund wizard

**Testing Steps:**
1. Login and navigate to Add new fund
2. Fill Fund Name with "Back Button Test"
3. Fill Vintage Year
4. Click Next to go to Step 2
5. Click Back

**Expected Result:**
- Step 1 (Basic information) is shown again
- Fund Name field still contains "Back Button Test"

---

### TC FP040 — Create a new fund end-to-end and verify success

| Field | Detail |
|-------|--------|
| **Test ID** | FP040 |
| **Scenario** | End-to-end fund creation |
| **Description** | Completing both steps of the wizard and clicking Create Fund successfully creates a fund, shows a success notification, navigates to the new fund page, and adds it to the sidebar |
| **Priority** | P0 |
| **Type** | Functional / End-to-End |

**Pre-conditions:**
- User is logged in

**Testing Steps:**
1. Login and navigate to Add new fund
2. Fill Step 1: Fund Name (unique timestamp-based name), Vintage Year = 2025, Fund Size = 75,000,000
3. Click Next
4. Fill Step 2: Management Fee = 2, Fund Duration = 10, Reserve % = 30, Initial Check % = 70
5. Click Create Fund

**Expected Result:**
- Success toast: `Fund "<name>" has been created successfully.`
- Page navigates to the new fund page (`/fund/<uuid>`)
- Fund Summary section shows the fund name
- New fund appears in the Fund Performance sidebar
- (Test cleans up by deleting the created fund at the end)

---

### TC FP041 — Cancel from Step 1 returns user without creating a fund

| Field | Detail |
|-------|--------|
| **Test ID** | FP041 |
| **Scenario** | Cancel abandons creation |
| **Description** | Clicking Cancel on Step 1 navigates away from the creation wizard and no new fund is created |
| **Priority** | P1 |
| **Type** | Functional |

**Pre-conditions:**
- User is on Step 1 of the Add new fund wizard

**Testing Steps:**
1. Login and navigate to Add new fund
2. Fill Fund Name with a unique value
3. Click Cancel (without submitting)

**Expected Result:**
- User is navigated away from `/funds/create`
- The fund name does NOT appear in the Fund Performance sidebar

---

### TC FP042 — Delete a fund and verify it is removed from sidebar

| Field | Detail |
|-------|--------|
| **Test ID** | FP042 |
| **Scenario** | Fund deletion end-to-end |
| **Description** | A fund can be deleted via the Fund Summary Edit button, and after confirming the deletion dialog the fund is removed and a success notification is shown |
| **Priority** | P0 |
| **Type** | Functional / End-to-End |

**Pre-conditions:**
- User is logged in and a test fund has been created

**Testing Steps:**
1. Login and create a new fund via the Add new fund wizard
2. Verify the fund appears in the sidebar
3. Navigate to the fund page
4. Scroll down to the Fund Summary section
5. Click the Edit button on the Fund Summary section
6. Click "Delete fund" in the expanded edit form
7. In the confirmation dialog, click "Confirm delete"

**Expected Result:**
- Success toast: `Fund "<name>" has been deleted successfully.`
- User is redirected to `/portfolio/funds`
- The deleted fund no longer appears in the Fund Performance sidebar

---

## Notes

- FP001–FP003 cover sidebar navigation and page load verification
- FP004–FP009 cover the header metrics bar (reporting period, Live data differs, FMV, Portfolio, TVPI)
- FP010–FP015 cover Fund Overview and Recent Investments sections
- FP016–FP018 cover the Fund Summary financial breakdown table
- FP019–FP023 cover the Direct Investments portfolio table
- FP024–FP026 cover the Fund Investments (fund-of-fund) table present on Fund I
- FP027–FP029 cover the Historical Reports section
- FP030–FP034 cover the Fund II page equivalents
- FP035–FP042 cover the Add New Fund two-step wizard and fund deletion
- Data values (FMV, TVPI, company list) are based on the "2025 Annual Report" reporting period snapshot
- Fund II has only 1 direct investment (Perplexity AI) and no Fund Investments table
- **Delete fund requires a "Confirm delete" confirmation dialog** — clicking "Delete fund" alone does not delete; the user must confirm
- Tests FP040 and FP042 use timestamp-based fund names to avoid data conflicts and clean up after themselves
