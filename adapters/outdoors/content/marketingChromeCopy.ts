/** Marketing / desktop header chrome — outdoors adapter pack (REF-8). */
import { deployConsumerBrandWordmark } from '../../../src/content/deployIdentityShellCopy';

const brand = (): string => deployConsumerBrandWordmark();

export const marketingChromeCopy = {
  brandWordmark: brand,
  guestDesktopSideNavPromo: (): string => 'Find your people outdoors',
  homeAriaLabel: (): string => `${brand()} home`,
  copyrightLine: (): string => `© 2026 ${brand()}. All rights reserved.`,
  socialListAriaLabel: (): string => `${brand()} on social media`,
  socialFollowInstagram: (): string => `Follow ${brand()} on Instagram`,
  socialFollowFacebook: (): string => `Follow ${brand()} on Facebook`,
  socialFollowYouTube: (): string => `Subscribe to ${brand()} on YouTube`,
  socialFollowWhatsApp: (): string => `Join the ${brand()} community on WhatsApp`,
  whyProductAriaLabel: (): string => `Why ${brand()}`,
} as const;