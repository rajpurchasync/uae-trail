/** Admin moderation + catalog review — outdoors adapter pack (REF-8). */
import type {
  TrustOpsSubmissionKindOption,
  TrustOpsSubmissionQueueSource,
  TrustOpsSubmissionSourceOption,
} from '../../../src/content/platformTrustOpsModerationCopy';

const SUBMISSION_SOURCE_OPTIONS: TrustOpsSubmissionSourceOption[] = [
  { value: 'suggestion', label: 'Map suggestions' },
  { value: 'draft_place', label: 'Draft places' },
  { value: 'draft_destination', label: 'Draft destinations' },
];

const SUBMISSION_KIND_OPTIONS: TrustOpsSubmissionKindOption[] = [
  { value: 'trail', label: 'Trail' },
  { value: 'camp_spot', label: 'Camp' },
  { value: 'facility', label: 'Facility' },
  { value: 'area', label: 'Area' },
  { value: 'hiking', label: 'Hiking place' },
  { value: 'camping', label: 'Camping place' },
  { value: 'event', label: 'Event venue' },
];

const submissionSourceLabel = (source: TrustOpsSubmissionQueueSource): string => {
  if (source === 'draft_place') return 'Draft place';
  if (source === 'draft_destination') return 'Draft destination';
  return 'Map suggestion';
};

export const trustOpsModerationCopy = {
  submissionsWorkspaceTitle: (): string => 'Submissions',
  submissionsQueueHeading: (): string => 'Catalog review queue',
  submissionsQueueBlurb: (): string =>
    'Map suggestions plus draft places and areas waiting for approval.',
  submissionSourceOptions: (): TrustOpsSubmissionSourceOption[] => SUBMISSION_SOURCE_OPTIONS,
  submissionKindOptions: (): TrustOpsSubmissionKindOption[] => SUBMISSION_KIND_OPTIONS,
  submissionKindLabel: (kind: string): string => {
    const row = trustOpsModerationCopy.submissionKindOptions().find((option) => option.value === kind);
    return row?.label ?? kind;
  },
  submissionSourceLabel,
  submissionApproveHint: (source: TrustOpsSubmissionQueueSource): string => {
    if (source === 'suggestion') return 'Approve publishes the suggestion into the catalog.';
    if (source === 'draft_place') return 'Approve sets this place Active (visible on the map).';
    return 'Approve publishes this area on the map & hub.';
  },
  submissionRejectDraftDestinationNote: (): string =>
    'Reject leaves draft areas unpublished. Delete from Areas if needed.',
  submissionRejectSheet: (
    source: TrustOpsSubmissionQueueSource
  ): { title: string; description: string } => {
    if (source === 'draft_place') {
      return {
        title: 'Mark place inactive?',
        description:
          'The place stays in the catalog as inactive and will not appear publicly.',
      };
    }
    return {
      title: 'Reject this suggestion?',
      description:
        'The submitter keeps their draft outing blocked until they pick another place.',
    };
  },
  submissionCandidatesEmpty: (source: TrustOpsSubmissionQueueSource): string => {
    if (source === 'suggestion') {
      return 'No close candidates were shown to the submitter.';
    }
    return 'Candidate matching applies to map suggestions only.';
  },
  submissionsBackLabel: (): string => 'Back to queue',
  submissionOpenPlacesLink: (): string => 'Open in Places',
  submissionOpenAreasLink: (): string => 'Open in Areas',
  submissionRowPendingLabel: (): string => 'Review',
  activitiesWorkspaceTitle: (): string => 'Activities',
  sessionModerationHeading: (): string => 'Outing moderation',
  sessionModerationBlurb: (): string =>
    'Suspend, feature, or inspect engagement — drafts are publisher-owned, not an admin approval queue.',
  sessionOriginFilterAriaLabel: (): string => 'Filter by outing origin',
  sessionOriginFilterPlaceholder: (): string => 'Origin',
  sessionOriginFilterOptions: (): Array<{ value: 'slot_instance' | 'direct_session'; label: string }> => [
    { value: 'slot_instance', label: 'Scheduled slot' },
    { value: 'direct_session', label: 'Host-published' },
  ],
  sessionSlotInstanceBadge: (): string => 'From schedule',
  sessionInventorySupplyHeading: (): string => 'Bookable resource',
  sessionInventoryResourceIdLabel: (): string => 'Resource id',
  sessionInventoryScheduleIdLabel: (): string => 'Schedule id',
  packageModerationHeading: (): string => 'Package moderation',
  packageModerationBlurb: (): string =>
    'Approve package compositions before they appear in discover. Reject with a note so operators can edit and resubmit.',
  campaignModerationHeading: (): string => 'Campaign moderation',
  campaignModerationBlurb: (): string =>
    'Approve campaign compositions that group trip sessions. Reject with a note so operators can edit and resubmit.',
  offeringsWorkspaceTitle: (): string => 'Services',
  offeringModerationHeading: (): string => 'Service listings',
  offeringModerationBlurb: (): string =>
    'Approve operator service listings before they appear on public profiles. Reject with a note so publishers can edit and resubmit.',
} as const;