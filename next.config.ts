// next.config.ts
import { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const isDev = process.env.NODE_ENV !== 'production';

// CSP
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval' 'wasm-unsafe-eval' http: https:" : ' https:'}`,
  "style-src 'self' 'unsafe-inline' http: https:",
  "img-src 'self' data: blob: https://tecnol.az https://admin.tecnol.az https://i.ytimg.com http://admin.tecnol.az",
  `connect-src 'self' https://tecnol.az${isDev ? ' http: ws:' : ''}`,
  "font-src 'self' data:",
  "media-src 'self' https://www.youtube.com https://www.youtube-nocookie.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  // YouTube embed-lər:
  'frame-src https://www.youtube.com https://www.youtube-nocookie.com https://www.google.com',
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-XSS-Protection', value: '1; mode=block' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: [
      // default: hamısı bağlı
      'accelerometer=()',
      'camera=()',
      'clipboard-read=()',
      'clipboard-write=()',
      'display-capture=()',
      'geolocation=()',
      'gyroscope=()',
      'hid=()',
      'idle-detection=()',
      'microphone=()',
      'midi=()',
      'payment=()',
      'publickey-credentials-get=()',
      'screen-wake-lock=()',
      'usb=()',
      'web-share=()',
      'xr-spatial-tracking=()',
      // YouTube üçün lazım olanlar
      'autoplay=(self "https://www.youtube.com" "https://www.youtube-nocookie.com")',
      'encrypted-media=(self "https://www.youtube.com" "https://www.youtube-nocookie.com")',
      'fullscreen=(self "https://www.youtube.com" "https://www.youtube-nocookie.com")',
      'picture-in-picture=(self "https://www.youtube.com" "https://www.youtube-nocookie.com")',
      // Əgər iframe `allow`-da bunlar qalırsa və warning görmək istəmirsənsə,
      // aşağıdakı 4 sətri AÇ:
      'accelerometer=(self "https://www.youtube.com" "https://www.youtube-nocookie.com")',
      'gyroscope=(self "https://www.youtube.com" "https://www.youtube-nocookie.com")',
      'clipboard-write=(self "https://www.youtube.com" "https://www.youtube-nocookie.com")',
      'web-share=(self "https://www.youtube.com" "https://www.youtube-nocookie.com")',
    ].join(', '),
  },
  {
    key: 'Strict-Transport-Security',
    value: isDev ? 'max-age=0' : 'max-age=63072000; includeSubDomains; preload',
  },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
];

const nextConfig: NextConfig = {
  images: {
    // domains kaldırıldı - deprecated
    remotePatterns: [
      { protocol: 'https', hostname: 'tecnol.az', port: '', pathname: '/uploads/**' },
      { protocol: 'https', hostname: 'admin.tecnol.az', port: '', pathname: '/uploads/**' },
      { protocol: 'https', hostname: 'i.ytimg.com', port: '', pathname: '/**' },
    ],
    formats: ['image/avif', 'image/webp'],
  },
  async headers() {
    return Promise.resolve([{ source: '/:path*', headers: securityHeaders }]);
  },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
