const config = {
  url: 'https://53stations-git-staging-imaginary-space.vercel.app',
  customerPortalUrl: 'https://53stations-git-staging-imaginary-space.vercel.app',
  credentials: {
    validEmail: process.env.APP_EMAIL ?? '',
    validPassword: process.env.APP_PASSWORD ?? '',
  },
  vercelBypassSecret: process.env.VERCEL_BYPASS_SECRET ?? '',
};

export default config;
