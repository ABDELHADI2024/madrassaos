import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@sms-pro/types', '@sms-pro/domain', '@sms-pro/i18n', '@sms-pro/ui'],
};

export default nextConfig;
