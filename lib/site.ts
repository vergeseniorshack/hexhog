// free signals: https://194-242-56-10.sslip.io/m/gh
/** Public origin used for absolute URLs in metadata, robots and the sitemap. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://engipay.vercel.app").replace(/\/$/, "")
