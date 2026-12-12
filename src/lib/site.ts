// The public address of the site. Vercel fills in the production domain once
// one is connected; the fallback is the current Vercel address.
export const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://bonvivantresort.vercel.app";

export const SITE_NAME = "Bon Vivant Lifestyle Resort & Spa";
