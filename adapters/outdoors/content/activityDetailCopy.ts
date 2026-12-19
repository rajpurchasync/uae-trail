/**
 * Session detail surface UPL — outdoors adapter pack (REF-8).
 */
import { SITE_TITLE_BRAND } from '../../../src/config/seo';
import {
  deployActivityDetailRosterLockedHint,
  deployActivityDetailRosterTabLabel,
  deployActivityDetailHostRosterToolsHint,
} from '../../../src/content/deployChatInboxCopy';

export const activityDetailCopy = {
  tabs: {
    plan: (): string => 'Details',
    place: (): string => 'Place',
    people: (): string => deployActivityDetailRosterTabLabel(),
    transport: (): string => 'Transport',
  },
  people: {
    lockedHint: (): string => deployActivityDetailRosterLockedHint(),
    publisherToolsHint: (): string => deployActivityDetailHostRosterToolsHint(),
  },
  plan: {
    joinRequiredHint: (): string =>
      'RSVP or request a spot to unlock meeting details and the group chat.',
    factsAriaLabel: (): string =>
      'Schedule, price, and who this outing is for',
    structuredItinerarySectionTitle: (): string => 'Itinerary',
    linkedPlaceCta: (): string => 'View place',
    linkedFacilityCta: (): string => 'View facility',
  },
  place: {
    lockedBody: (): string =>
      'Join to unlock the meeting point, map, and directions.',
    lockedCta: (): string => 'Back to details',
  },
  transport: {
    emptyHint: (): string =>
      'No shared ride or transport listing for this outing yet.',
    proPublisherHint: (): string =>
      'Pro members can link a carpool listing to this outing.',
    proParticipantHint: (): string =>
      'Pro members can offer a shared ride for this outing.',
    reachTitle: (): string => 'How to get there',
    reachFootnote: (): string =>
      'Share rides when you can — fewer cars, fuller seats, same group.',
    tabFooterViewRide: (): string => 'View shared ride',
    tabFooterDirections: (): string => 'Directions',
  },
  linkage: {
    thisScheduledLabel: (): string => 'This scheduled outing',
    linkedSessionLabel: (): string => 'Linked outing',
    linkedRideshareLabel: (): string =>
      'Shared ride for this outing',
    linkedRidesJumpLabel: (): string => 'Rides',
    scheduleSlotsSectionTitle: (): string => 'Other times',
    scheduleSlotCurrentLabel: (): string => 'This time',
    scheduleSlotPickLabel: (): string => 'Book',
    venueSubline: (): string =>
      'View venue guide & other scheduled outings at this location',
    linkedParentFallbackTitle: (): string =>
      'Linked group outing',
    venueKindLabel: (
      placeKind: 'hiking' | 'camping' | 'event' | string | null | undefined
    ): string => {
      if (placeKind === 'camping') return 'Camp';
      if (placeKind === 'hiking') return 'Trail';
      if (placeKind === 'event') return 'Venue';
      return 'Place';
    },
    venueEyebrow: (placeKind: 'hiking' | 'camping' | 'event' | string | null | undefined): string => {
      const kind = activityDetailCopy.linkage.venueKindLabel(placeKind);
      return `${kind} on ${SITE_TITLE_BRAND}`;
    },
  },
  join: {
    welcomeTitle: (): string => "You're in",
    groupChatAction: (): string => 'Group chat',
    meetingPlaceAction: (): string => 'Meeting spot',
    participantInviteIconAriaLabel: (): string =>
      'Invite people',
  },
  pro: {
    publisherProfileHint: (): string =>
      'Pro members can view host profiles and message before joining.',
    rosterHint: (): string =>
      'Pro members see everyone going — you’re viewing the full roster on this outing.',
    socialCta: (): string => 'See Pro options',
  },
  share: {
    tabFooterLabel: (): string => 'Share outing',
    sheetTitle: (): string => 'Share outing',
  },
  hostManage: {
    sheetTitle: (): string => 'Manage outing',
    editLabel: (): string => 'Edit outing',
    resumeLabel: (): string => 'Resume outing',
    shareLabel: (): string => 'Share outing',
    shareDescription: (): string => 'Link and friend invites',
    chatLabel: (): string => 'Message group',
    chatDescription: (): string =>
      'Group chat for this outing',
    duplicateDescription: (): string =>
      'New outing from this plan',
    suspendLabel: (): string => 'Suspend outing',
    deletePublishedLabel: (): string => 'Delete outing',
    deleteDraftLabel: (): string => 'Delete draft',
    /** Plan hub hosted-row overflow menu — same affordance as manage sheet. */
    planListMenuLabel: (): string => 'Manage outing',
    pendingRequestsEmpty: (): string =>
      'No pending requests for this outing.',
    checkInCta: (): string => 'Open roster & check in',
    rateParticipantsCta: (): string => 'Rate participants on roster',
    rollcallDefaultTitle: (): string => 'This outing',
    delegatesLoadError: (): string =>
      'Could not load session delegates for this outing.',
    collaboratorInviteTitle: (): string =>
      'You’re invited to guide this outing',
    collaboratorInviteBody: (): string =>
      'Accept to appear on the public page. Decline and you stay off the listing.',
  },
  cancel: {
    participantNoticeNoCount: (): string =>
      'People who joined will be notified that this outing is cancelled.',
    participantNoticeWithCount: (count: number): string => {
      const noun = count === 1 ? 'person has' : 'people have';
      const tail = "They'll be notified that this outing is cancelled.";
      return `${count} ${noun} joined. ${tail}`;
    },
  },
  reviews: {
    postCheckInSectionTitle: (): string => 'You went — help the community',
    emptyNeutral: (): string => 'No reviews yet.',
    emptyInvite: (): string => 'No reviews yet. Be the first to share your experience.',
    gateCheckIn: (): string =>
      'Reviews open after your host checks you in on the outing.',
    gateAfterEnd: (): string =>
      'Reviews open after this outing ends.',
    postCheckInRateLabel: (): string => 'Rate this outing',
    participantRatePrompt: (guestName: string): string =>
      `How did ${guestName} show up for this outing? Only your team sees this rating.`,
  },
  rideshare: {
    linkSuccessNotice: (): string =>
      'Rideshare linked to this outing.',
    linkedParentSectionAria: (): string =>
      'Linked group outing',
    linkParentSectionAria: (): string =>
      'Link to group outing',
  },
  chrome: {
    headerDefaultTypeLabel: (): string => 'Group outing',
  },
} as const;
