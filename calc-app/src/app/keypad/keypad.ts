import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-keypad',
  standalone: true,
  template: `
    <div class="grid">
      @for (btn of buttons; track btn) {
        <button (click)="onBtn(btn)">{{ btn }}</button>
      }
    </div>
  `,
  styles: [`
    .grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 5px;
    }
    button {
      padding: 20px;
      font-size: 1.2em;
      cursor: pointer;
      border: 1px solid #ccc;
      background: #f9f9f9;
      border-radius: 4px;
    }
    button:hover { background: #e0e0e0; }
    @media (max-width: 400px) {
      button { padding: 14px; font-size: 1em; }
    }
  `]
})
export class KeypadComponent {
  @Output() btnClick = new EventEmitter<string>();

  buttons: string[] = [
    '7', '8', '9', '/',
    '4', '5', '6', '*',
    '1', '2', '3', '-',
    '0', '.', '=', '+',
    'C'
  ];

  onBtn(val: string): void {
    this.btnClick.emit(val);
  }
}
