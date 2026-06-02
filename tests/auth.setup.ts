import { test as setup } from '@playwright/test';
import {
  handleVercelAuth,
  saveVercelSession,
  vercelSessionExists,
  clickInvestorSignIn,
} from '../utils/VercelAuth';

setup('authenticate with Vercel and open Investor Sign In', async ({ page }) => {
  if (vercelSessionExists()) {
    console.log('Vercel session already saved — skipping Vercel auth.');
    return;
  }

  // Step 1: Handle Vercel auth wall (user logs in once; session saved for all future runs)
  await handleVercelAuth(page);

  // Step 2: Click the Investor Sign In button to confirm the app is accessible
  await clickInvestorSignIn(page);

  // Step 3: Persist the Vercel session so future runs skip this entirely
  await saveVercelSession(page.context());
});
