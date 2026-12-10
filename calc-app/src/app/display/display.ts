import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-display',
  standalone: true,
  template: `<div class="display">{{ value }}</div>`,
  styles: [`
    .display {
      background: #222;
      color: #0f0;
      padding: 20px;
      font-size: 2em;
      text-align: right;
      border-radius: 5px;
      margin-bottom: 10px;
      min-height: 1.5em;
      overflow-x: auto;
    }
  `]
})
export class DisplayComponent {
  @Input() value = '0';
}
