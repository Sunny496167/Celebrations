import type { CelebrationConfig } from '../../types/celebration';

/**
 * Safely binds structured {{placeholder}} tokens in template strings using React-safe text replacement.
 * Never injects raw HTML.
 */
export function resolvePlaceholders(input: string | undefined, config: CelebrationConfig): string {
  if (!input) return '';
  const map: Record<string, string> = {
    recipientName: config.recipient?.displayName || config.recipient?.name || '',
    senderName: config.sender?.name || '',
    occasionDate: config.recipient?.date || '',
    occasion: config.category?.replace(/-/g, ' ') || '',
    mainMessage: config.content?.message || '',
    loveStory: config.content?.introduction || '',
    surpriseMessage: config.content?.hiddenSurpriseMessage || '',
    venueName: config.eventDetails?.venueName || '',
    eventTime: config.eventDetails?.eventTime || '',
  };

  return input.replace(/\{\{(\w+)\}\}/g, (_, key: string) => map[key] ?? '');
}
