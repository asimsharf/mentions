/**
 * Paths to SVG icons. Icons live in public/icons and are served at /icons/.
 * Root-relative paths so icons load from any route (e.g. / or /mentions).
 */
export const ICON_PATHS = {
  /** Mentions list: Sort by date pill */
  sortByDate: '/icons/sort-by-date.svg',
  /** Mentions list: Filter pill */
  filter: '/icons/filter.svg',
  /** Mentions list: Search input */
  search: '/icons/search.svg',
  /** Pagination: Previous */
  paginationPrev: '/icons/pagination-prev.svg',
  /** Pagination: Next */
  paginationNext: '/icons/pagination-next.svg',
  /** Mention list row: @ avatar */
  mentionAvatar: '/icons/mention-avatar.svg',
  /** Header: Message/mentions */
  headerMessage: '/icons/header-message.svg',
  /** Header: Calendar */
  headerCalendar: '/icons/header-calendar.svg',
  /** Header: Workflow/settings */
  headerWorkflow: '/icons/header-workflow.svg',
  /** Header: Document */
  headerDocument: '/icons/header-document.svg',
} as const;
