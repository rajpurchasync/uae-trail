/** Search + catalog browse — outdoors adapter pack. */
import { searchBrowseCopy as platformSearchBrowseCopy } from '../../../src/content/platformSearchBrowseCopy';

export const searchBrowseCopy: typeof platformSearchBrowseCopy = {
  composeBrowseCatalogTitle: () => 'Or browse without searching',
  browseAllSessions: () => 'Browse all outings',
  browseAllPlaces: () => 'Browse all places',
  browseAllServices: () => 'Browse all services',
  browseAllPeople: () => 'Browse all people',
  mapBrowseAllCatalog: () => 'Browse full catalog',
};