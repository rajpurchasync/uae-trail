/** Operator workspace shell labels — outdoors adapter pack (REF-8). */
import {
  publisherDeskSurfaceLabel,
  type WorkspaceBrandKind,
} from '../../../src/content/workspaceVocabulary';

export const publisherDeskSurfaceLabelForDeploy = (kind?: WorkspaceBrandKind | null): string =>
  publisherDeskSurfaceLabel(kind);

export const publisherWorkspaceEyebrow = (): string => 'Operator desk';

export const publisherWorkspaceNavLabel = (adapterLabel: string): string => adapterLabel;

export const publisherWorkspaceQuickLinkLabel = (_id: string, adapterLabel: string): string => adapterLabel;