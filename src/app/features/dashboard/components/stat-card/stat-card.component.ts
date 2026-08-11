import { Component, Input } from '@angular/core';

export type StatTheme = 'blue' | 'teal' | 'pink';
export type StatIcon = 'diamond' | 'shield' | 'globe';

@Component({
    selector: 'app-stat-card',
    templateUrl: './stat-card.component.html',
    styleUrls: ['./stat-card.component.scss'],
    standalone: false
})
export class StatCardComponent {
  @Input() label = '';
  @Input() value = 0;
  @Input() theme: StatTheme = 'blue';
  @Input() icon: StatIcon = 'diamond';

  get formattedValue(): string {
    return this.value.toLocaleString('en-IN', { maximumFractionDigits: 4 });
  }
}
