/** Place map peek — outdoors adapter pack (REF-8). */
export const placePeekCopy = {
  sectionReviews: (): string => 'Reviews',
  sectionOutings: (): string => 'Outings here',
  destinationLabel: (): string => 'Destination',
  scheduled: (): string => 'Scheduled',
  scheduledActivitiesCountLabel(count: number): string {
    return count === 1 ? '1 scheduled activity' : `${count} scheduled activities`;
  },
  arrangeTrip: (): string => 'Arrange trip',
  footerPlanTrip: (): string => 'Plan Trip',
  footerDirections: (): string => 'Directions',
  footerExplore: (): string => 'Explore place',
  footerDetails: (): string => 'Details',
  footerTripAlerts: (): string => 'Trip alerts',
  footerTripAlertsOn: (): string => 'Alerts on',
  rateLabel: (): string => 'Rate',
  destinationPeekHostedActivities: (count: number): string => `Activities (${count})`,
  destinationPeekAvailable: (count: number): string => `Available (${count})`,
  destinationPeekTrails: (count: number): string => `Trails (${count})`,
  destinationPeekSpots: (count: number): string => `Spots (${count})`,
  destinationPeekFacilities: (count: number): string => `Facilities (${count})`,
  destinationPeekShops: (count: number): string => `Shops (${count})`,
  scheduledActivitiesLoadingAria: (): string => 'Loading scheduled activities',
  campStyleFactLabel: (): string => 'Camping',
} as const;