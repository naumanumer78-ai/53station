import { BrowserContext, Page } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

export const VERCEL_AUTH_FILE = 'playwright/.auth/vercel.json';
export const APP_URL = 'https://53stations-git-staging-imaginary-space.vercel.app';

export function vercelSessionExists(): boolean {
  if (!fs.existsSync(VERCEL_AUTH_FILE)) return false;
  try {
    const data = JSON.parse(fs.readFileSync(VERCEL_AUTH_FILE, 'utf-8'));
    const nowSec = Date.now() / 1000;
    const cookies: Array<{ name: string; domain: string; expires: number }> = data.cookies ?? [];
    // The real Vercel deployment-protection cookie is _vercel_jwt on the app domain
    const jwtCookie = cookies.find(
      (c) => c.name === '_vercel_jwt' && c.domain?.includes('vercel.app')
    );
    if (!jwtCookie) return false;
    // Treat as expired if less than 5 minutes remain
    return jwtCookie.expires - nowSec > 300;
  } catch {
    return false;
  }
}

export function clearVercelSession(): void {
  if (fs.existsSync(VERCEL_AUTH_FILE)) {
    fs.rmSync(VERCEL_AUTH_FILE);
    console.log('Vercel session cleared.');
  }
}

export async function saveVercelSession(context: BrowserContext): Promise<void> {
  const dir = path.dirname(VERCEL_AUTH_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  await context.storageState({ path: VERCEL_AUTH_FILE });
  console.log('Vercel session saved to', VERCEL_AUTH_FILE);
}

export async function handleVercelAuth(page: Page): Promise<void> {
  await page.goto(APP_URL);

  // Give the page a moment to settle or redirect
  await page.waitForTimeout(3000);

  const currentUrl = page.url();

  // Case 1: Already on the app — no auth wall at all
  if (currentUrl.startsWith(APP_URL)) {
    const isWallVisible = await page
      .locator('text=Log in with Vercel')
      .isVisible({ timeout: 4000 })
      .catch(() => false);

    if (!isWallVisible) {
      console.log('No Vercel auth wall — app loaded directly.');
      return;
    }

    // "Log in with Vercel" button is visible — click it
    console.log('Vercel auth wall detected. Clicking login...');
    await page.getByText('Log in with Vercel').click().catch(() => {});
  } else if (currentUrl.includes('vercel.com') || currentUrl.includes('accounts.google.com')) {
    // Case 2: Vercel SSO redirected straight to Google OAuth
    console.log('Vercel SSO redirected to Google OAuth. Waiting for you to complete sign-in (up to 3 minutes)...');
    console.log('>>> Please approve the Google 2-Step Verification on your phone now. <<<');
  } else {
    console.log(`Unexpected redirect to: ${currentUrl} — attempting to continue.`);
  }

  // Wait for redirect back to the app after Google / Vercel auth
  await page.waitForURL(`${APP_URL}/**`, { timeout: 180000 });
  console.log('Redirected back to app. Vercel auth complete.');

  // Wait until the _vercel_jwt cookie is actually set — Vercel sets it after redirect
  await page.waitForFunction(
    () => document.cookie.split(';').some((c) => c.trim().startsWith('_vercel_jwt=')),
    { timeout: 30000 }
  ).catch(() => console.warn('_vercel_jwt cookie not detected — session may not persist.'));
}

export async function clickInvestorSignIn(page: Page): Promise<void> {
  console.log('Clicking Investor Sign In button...');
  await page.getByRole('button', { name: 'Investor Sign In' }).waitFor({ state: 'visible', timeout: 60000 });
  await page.getByRole('button', { name: 'Investor Sign In' }).click();
  await page.waitForTimeout(2000);
  console.log('Investor Sign In modal opened.');
}
