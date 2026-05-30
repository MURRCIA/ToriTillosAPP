import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { IonButton, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { bagHandleOutline } from 'ionicons/icons';

addIcons({ bagHandleOutline });

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [IonButton, IonIcon],
  templateUrl: './empty-state.component.html',
  styleUrl: './empty-state.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmptyStateComponent {
  readonly icon = input('bag-handle-outline');
  readonly title = input.required<string>();
  readonly message = input.required<string>();
  readonly actionLabel = input<string>('');
  readonly action = output<void>();
}
