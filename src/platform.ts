export type Platform = 'linux' | 'macos' | 'windows';

/** Phones and other systems see the site as it is on Linux. */
function detectPlatform(): Platform {
  const { userAgent, maxTouchPoints } = navigator;
  if (userAgent.includes('Windows NT')) return 'windows';
  // An iPad says it is a Mac, but no Mac has a touch screen.
  if (userAgent.includes('Macintosh') && maxTouchPoints === 0) return 'macos';
  return 'linux';
}

export const visitorPlatform = detectPlatform();

interface Store {
  name: string;
  url: string;
  /** The store's own artwork, in public/. */
  badge: { light: string; dark: string };
}

/**
 * The store badge each visitor sees, or none. The README says how to add a store.
 */
export const stores: Partial<Record<Platform, Store>> = {
  linux: {
    name: 'FriendlyHub',
    url: 'https://friendlyhub.org/apps/chat.loft.Loft',
    badge: { light: '/friendlyhub-badge-black.svg', dark: '/friendlyhub-badge-white.svg' },
  },
};
