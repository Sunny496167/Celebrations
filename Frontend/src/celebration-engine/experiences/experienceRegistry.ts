import type { ExperienceMode } from '../../types/celebration';

export interface ExperienceFormatOption {
  id: ExperienceMode;
  label: string;
  badge: string;
  description: string;
}

/**
 * Extensible registry of celebration experience formats.
 * Add new experience modes here to automatically surface them in /templates and the Builder.
 */
export const EXPERIENCE_FORMAT_REGISTRY: ExperienceFormatOption[] = [
  {
    id: 'screens',
    label: '6-Screen Interactive',
    badge: 'No Scrollbar',
    description: 'Step-by-step animated full-screen chapters with interactive reveals.',
  },
  {
    id: 'landing',
    label: 'Landing Page Style',
    badge: 'Showcase',
    description: 'Full-width hero, glowing feature cards, editorial memories, and finale.',
  },
  {
    id: 'scroll',
    label: 'Editorial Scroll Story',
    badge: 'Classic',
    description: 'Smooth vertical celebration story with welcome gate and wishes.',
  },
];
