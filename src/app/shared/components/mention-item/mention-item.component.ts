import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { MentionItem as MentionItemModel } from '../../models/mention-item.model';
import { ICON_PATHS } from '../../constants/icon-paths';

@Component({
  selector: 'app-mention-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslateModule],
  templateUrl: './mention-item.component.html',
  styleUrl: './mention-item.component.scss',
})
export class MentionItemComponent {
  readonly iconPaths = ICON_PATHS;
  @Input({ required: true }) item!: MentionItemModel;
  @Input() altRow = false;

  @Output() itemClick = new EventEmitter<MentionItemModel>();
  @Output() usernameClick = new EventEmitter<MentionItemModel>();
  @Output() transactionClick = new EventEmitter<MentionItemModel>();

  onClick(): void {
    this.itemClick.emit(this.item);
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
