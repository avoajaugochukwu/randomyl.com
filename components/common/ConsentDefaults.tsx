// Consent Mode v2 defaults. An inline script in <head>, so it runs before any Google tag.
// In the listed places nothing is allowed until Google's own message (from the AdSense script) gets a yes.
import { GA_ID } from '@/lib/site';

const ASK_FIRST = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV',
  'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH',
];

const SCRIPT = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied', analytics_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  region: ${JSON.stringify(ASK_FIRST)}, wait_for_update: 500
});
if (navigator.globalPrivacyControl === true) {
  window['ga-disable-${GA_ID}'] = true;
  gtag('consent', 'default', { analytics_storage: 'denied', ad_personalization: 'denied', ad_user_data: 'denied' });
  gtag('set', 'allow_google_signals', false);
  gtag('set', 'allow_ad_personalization_signals', false);
  (window.adsbygoogle = window.adsbygoogle || []).requestNonPersonalizedAds = 1;
}
`;

export function ConsentDefaults() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}
