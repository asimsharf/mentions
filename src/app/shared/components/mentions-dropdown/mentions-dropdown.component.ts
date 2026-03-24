import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  HostListener,
  Input,
  Output,
} from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { MentionItem } from '../../models/mention-item.model';
import { MentionItemComponent } from '../mention-item/mention-item.component';

@Component({
  selector: 'app-mentions-dropdown',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslateModule, MentionItemComponent],
  templateUrl: './mentions-dropdown.component.html',
  styleUrl: './mentions-dropdown.component.scss',
})
export class MentionsDropdownComponent {
  @Input() isOpen = false;

  @Input() items: MentionItem[] = [];

  @Input() anchorElement: HTMLElement | null = null;

  @Output() closed = new EventEmitter<void>();

  @Output() markAllRead = new EventEmitter<void>();

  @Output() seeAll = new EventEmitter<void>();

  @Output() itemClick = new EventEmitter<MentionItem>();

  get positionStyles(): { top: string; left: string } {
    const panelWidth = 488.8;
    if (!this.isOpen || !this.anchorElement) {
      return { top: '56px', left: `calc(50% - ${panelWidth / 2}px)` };
    }
    const rect = this.anchorElement.getBoundingClientRect();
    const gutter = 8;
    let left = rect.left + rect.width / 2 - panelWidth / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - panelWidth - 12));
    const top = rect.bottom + gutter;
    return { top: `${top}px`, left: `${left}px` };
  }

  get notchOffset(): string {
    if (!this.anchorElement) return '0px';
    const rect = this.anchorElement.getBoundingClientRect();
    const panelWidth = 488.8;
    let panelLeft = rect.left + rect.width / 2 - panelWidth / 2;
    panelLeft = Math.max(12, Math.min(panelLeft, window.innerWidth - panelWidth - 12));
    const center = panelLeft + panelWidth / 2;
    const triggerCenter = rect.left + rect.width / 2;
    return `${triggerCenter - center}px`;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.isOpen) {
      this.closed.emit();
    }
  }

  onMarkAllRead(): void {
    this.markAllRead.emit();
  }

  onSeeAll(): void {
    this.seeAll.emit();
  }

  onItemClick(item: MentionItem): void {
    this.itemClick.emit(item);
  }

  onUsernameClick(item: MentionItem): void {
    console.log('[MentionsDropdown] Username clicked:', item.fromUsername, item);
  }

  onTransactionClick(item: MentionItem): void {
    console.log('[MentionsDropdown] Transaction clicked:', item.transactionId, item);
  }
}
