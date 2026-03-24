import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { MentionItem } from '../../models/mention-item.model';
import { ICON_PATHS } from '../../constants/icon-paths';

@Component({
  selector: 'app-mention-list-row',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslateModule],
  templateUrl: './mention-list-row.component.html',
  styleUrl: './mention-list-row.component.scss',
})
export class MentionListRowComponent {
  readonly iconPaths = ICON_PATHS;
  @Input({ required: true }) item!: MentionItem;

  @Input() altRow = false;

  @Output() rowClick = new EventEmitter<MentionItem>();
  @Output() usernameClick = new EventEmitter<MentionItem>();
  @Output() transactionClick = new EventEmitter<MentionItem>();

  onClick(): void {
    this.rowClick.emit(this.item);
  }

  onUsernameClick(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.usernameClick.emit(this.item);
  }

  onTransactionClick(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.transactionClick.emit(this.item);
  }
}
