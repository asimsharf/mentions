import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  ViewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { MentionItem } from '../../models/mention-item.model';
import { MentionsDropdownComponent } from '../mentions-dropdown/mentions-dropdown.component';
import { MENTIONS_MOCK } from '../../mock/mentions.mock';
import { ICON_PATHS } from '../../constants/icon-paths';
import { LocaleService, AppLang } from '../../../core/services/locale.service';

@Component({
  selector: 'app-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslateModule, MentionsDropdownComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  readonly iconPaths = ICON_PATHS;
  @ViewChild('mentionsTrigger') mentionsTriggerRef!: ElementRef<HTMLElement>;

  constructor(
    private router: Router,
    public locale: LocaleService
  ) {}

  get languageSwitchLabel(): string {
    return this.locale.currentLang === 'en' ? 'AR' : 'EN';
  }

  toggleLanguage(): void {
    const next: AppLang = this.locale.currentLang === 'en' ? 'ar' : 'en';
    this.locale.setLanguage(next);
  }

  mentionsOpen = false;
  mentionItems: MentionItem[] = MENTIONS_MOCK;
  hasUnread = true;

  get mentionsAnchor(): HTMLElement | null {
    return this.mentionsTriggerRef?.nativeElement ?? null;
  }

  toggleMentions(): void {
    this.mentionsOpen = !this.mentionsOpen;
  }

  closeMentions(): void {
    this.mentionsOpen = false;
  }

  onMarkAllRead(): void {
    this.mentionItems = this.mentionItems.map((m) => ({ ...m, read: true }));
    this.hasUnread = false;
  }

  onMentionItemClick(_item: MentionItem): void {
    // Could mark as read or navigate
  }

  onSeeAll(): void {
    this.closeMentions();
    this.router.navigate(['/mentions']);
  }
}
