/** Viewer geo consent — outdoors adapter pack (REF-8). */
export const viewerLocationCopy = {
  permissionTitle: (): string => 'Allow UAE Trail to use your approximate location',
  permissionHint: (): string =>
    "We use your location to find places, activities, and people to connect with what's near you.",
  allowOnce: (): string => 'Allow Once',
  allowWhileUsing: (): string => 'Allow while using app',
  dontAllow: (): string => "Don't allow",
  finding: (): string => 'Locating…',
  denied: (): string => 'Could not read your location. Try again or search a place.',
  deniedPermission: (): string =>
    'Location is blocked in the browser. Allow it in site settings, or search a place.',
  deniedTimeout: (): string => 'Location timed out. Try again, or search a place.',
  unsupported: (): string => 'This browser cannot use device location. Search a place instead.',
} as const;