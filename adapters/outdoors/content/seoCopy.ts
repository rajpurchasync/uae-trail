/** Site SEO — outdoors adapter pack (REF-8). */
import { deployConsumerBrandWordmark } from '../../../src/content/deployIdentityShellCopy';
import { PRODUCT_SITE_DESCRIPTION } from '../../../src/content/productNorthStar';

const ADAPTER_HOME_HERO_JPEG =
  '/traveler-hiking-mountains-while-having-his-essentials-backpack-optimized.jpg';
const ADAPTER_HOME_HERO_WEBP =
  '/traveler-hiking-mountains-while-having-his-essentials-backpack.webp';

const brand = (): string => deployConsumerBrandWordmark();

export const seoCopy = {
  siteName: brand,
  siteTitleBrand: (): string => 'UAETrail',
  siteDescription: (): string => PRODUCT_SITE_DESCRIPTION,
  defaultOgImageAlt: (): string =>
    'Group getting outdoors in the UAE — find your crew on UAE Trail',
  homeHeroImageJpeg: (): string => ADAPTER_HOME_HERO_JPEG,
  homeHeroImageWebp: (): string => ADAPTER_HOME_HERO_WEBP,
  defaultOgImagePath: (): string => ADAPTER_HOME_HERO_JPEG,
  legalEntityName: (): string => 'UAE Trails',
  contactPageDescription: (): string =>
    `Contact ${brand()} support for account, activity, hosting, or safety questions.`,
  privacyPageDescription: (): string => `How ${brand()} handles your data.`,
  termsPageDescription: (): string => `${brand()} terms of service.`,
  siteMapPageDescription: (): string =>
    `Browse all public pages on ${brand()} — explore, activities, help, and legal.`,
  privacyBodyOperatorLead: (): string => 'UAE Trails ("we") respects your privacy.',
  termsBodyWelcomeLead: (): string =>
    'Welcome to UAE Trails. By creating an account or using our platform, you agree to these terms.',
  termsBodyPlatformRole: (): string =>
    'UAE Trails helps you discover trails, join organized activities, and connect with the outdoor community across the UAE.',
  termsBodyHostDisclaimer: (): string =>
    'Activity hosts (guides, agencies, and shops) are responsible for their events. UAE Trails facilitates discovery and booking requests but does not run outings.',
} as const;