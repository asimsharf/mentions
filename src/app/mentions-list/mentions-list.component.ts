import {
  ChangeDetectionStrategy,
  Component,
  signal,
  computed,
} from '@angular/core';
import { Router } from '@angular/router';
import { MentionItem } from '../shared/models/mention-item.model';
import { MENTIONS_MOCK } from '../shared/mock/mentions.mock';
import { TranslateModule } from '@ngx-translate/core';
import { MentionListRowComponent } from '../shared/components/mention-list-row/mention-list-row.component';
import { ICON_PATHS } from '../shared/constants/icon-paths';

@Component({
  selector: 'app-mentions-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslateModule, MentionListRowComponent],
  templateUrl: './mentions-list.component.html',
  styleUrl: './mentions-list.component.scss',
})
export class MentionsListComponent {
  readonly iconPaths = ICON_PATHS;
  private _items = signal<MentionItem[]>(MENTIONS_MOCK);
  private _activeTab = signal<'all' | 'read'>('all');
  private _currentPage = signal(1);
  private _searchQuery = signal('');

  items = computed(() => {
    let list = this._items();
    const tab = this._activeTab();
    const q = this._searchQuery().trim().toLowerCase();
    if (tab === 'read') {
      list = list.filter((m) => m.read);
    }
    if (q) {
      list = list.filter(
        (m) =>
          m.message.toLowerCase().includes(q) ||
          m.fromLabel.toLowerCase().includes(q) || m.fromUsername.toLowerCase().includes(q)
      );
    }
    return list;
  });

  activeTab = this._activeTab.asReadonly();
  currentPage = this._currentPage.asReadonly();
  searchQuery = this._searchQuery.asReadonly();

  readonly pageNumbers = [1, 2, 3, 4, 5, 6, 7];

  constructor(private router: Router) {}

  setTab(tab: 'all' | 'read'): void {
    this._activeTab.set(tab);
    this._currentPage.set(1);
  }

  setPage(page: number): void {
    this._currentPage.set(page);
  }

  onSearch(value: string): void {
    this._searchQuery.set(value);
    this._currentPage.set(1);
  }

  onMarkAllRead(): void {
    this._items.update((list) =>
      list.map((m) => ({ ...m, read: true }))
    );
  }

  onRowClick(_item: MentionItem): void {
    // Could navigate to detail or mark read
  }

  onUsernameClick(item: MentionItem): void {
    console.log('[MentionsList] Username clicked:', item.fromUsername, item);
  }

  onTransactionClick(item: MentionItem): void {
    console.log('[MentionsList] Transaction clicked:', item.transactionId, item);
  }

  onPrevious(): void {
    this._currentPage.update((p) => Math.max(1, p - 1));
  }

  onNext(): void {
    this._currentPage.update((p) => Math.min(7, p + 1));
  }

  isAltRow(index: number): boolean {
    return index % 2 === 1;
  }
}
