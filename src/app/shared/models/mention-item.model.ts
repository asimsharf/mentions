/**
 * Priority level for a mention notification.
 */
export type MentionPriority = 'High' | 'Medium' | 'Normal';

/**
 * Model for a single mention notification item.
 */
export interface MentionItem {
  /** Unique identifier */
  id: string;
  /** Main message text before transaction ID (e.g. "you have mentioned in transaction ") */
  message: string;
  /** Transaction ID to show in bold (e.g. "113-Yu") */
  transactionId?: string;
  /** Literal label (e.g. "From") */
  fromLabel: string;
  /** Mention username, shown green bold (e.g. "@Ali Ahmed") */
  fromUsername: string;
  /** Formatted date/time string */
  dateTime: string;
  /** Priority badge */
  priority: MentionPriority;
  /** Whether this mention has been read */
  read?: boolean;
}
