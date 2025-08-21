export const UI_CONFIG = {
  siteName: process.env.NEXT_PUBLIC_SITE_NAME ?? 'SportsMatch',
  logoUrl: process.env.NEXT_PUBLIC_LOGO_URL ?? '', // 後で置き換え
  enableAds: (process.env.NEXT_PUBLIC_ENABLE_ADS ?? 'false') === 'true',
  adsenseClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? '', // e.g. "ca-pub-xxxxxxxxxxxxxxxx"
  defaultRating: Number(process.env.NEXT_PUBLIC_DEFAULT_RATING ?? 1500),
  primaryColor: process.env.NEXT_PUBLIC_PRIMARY_COLOR ?? '#0ea5a4', // テーマの基礎色
};
