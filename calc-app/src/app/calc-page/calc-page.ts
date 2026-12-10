import { Component } from '@angular/core';
import { DisplayComponent } from '../display/display';
import { KeypadComponent } from '../keypad/keypad';
import { HistoryService } from '../history.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-calc-page',
  standalone: true,
  imports: [DisplayComponent, KeypadComponent, RouterLink],
  template: `
    <div class="calc-wrap">
      <app-display [value]="displayValue" />

      @if (errorMsg) {
        <div class="error">{{ errorMsg }}</div>
      }

      <app-keypad (btnClick)="handleInput($event)" />

      <div class="nav-link">
        <a routerLink="/history">Перейти к истории</a>
      </div>
    </div>
  `,
  styles: [`
    .calc-wrap {
      max-width: 400px;
      margin: 0 auto;
      padding: 10px;
    }
    .error {
      color: red;
      margin-bottom: 10px;
      font-weight: bold;
    }
    .nav-link {
      margin-top: 20px;
      text-align: center;
    }
  `]
})
export class CalcPageComponent {
  displayValue: string = '0';
  errorMsg: string = '';

  private currentInput: string = '';
  private previousInput: string = '';
  private operator: string = '';
  private waitingForOperand: boolean = false;

  constructor(private historyService: HistoryService) {}

  handleInput(key: string): void {
    this.errorMsg = '';

    if (key === 'C') {
      this.resetAll();
      return;
    }

    if (key === '=') {
      this.calculate();
      return;
    }

    if (['+', '-', '*', '/'].includes(key)) {
      if (this.currentInput === '' && this.previousInput === '') return;
      if (this.currentInput !== '') {
        this.previousInput = this.currentInput;
        this.currentInput = '';
      }
      this.operator = key;
      this.waitingForOperand = true;
      this.displayValue = this.previousInput + ' ' + key;
      return;
    }

    if (this.waitingForOperand) {
      this.currentInput = key;
      this.waitingForOperand = false;
    } else {
      this.currentInput += key;
    }
    this.displayValue = this.currentInput;
  }

  private calculate(): void {
    if (!this.previousInput || !this.currentInput || !this.operator) {
      this.errorMsg = 'Введите два числа и операцию';
      return;
    }

    const prev = parseFloat(this.previousInput);
    const curr = parseFloat(this.currentInput);
    let result = 0;

    if (this.operator === '/' && curr === 0) {
      this.displayValue = 'Ошибка';
      this.errorMsg = 'Деление на ноль';
      this.resetAll();
      return;
    }

    switch (this.operator) {
      case '+': result = prev + curr; break;
      case '-': result = prev - curr; break;
      case '*': result = prev * curr; break;
      case '/': result = prev / curr; break;
    }

    const expr = `${this.previousInput} ${this.operator} ${this.currentInput}`;
    const resStr = result.toString();

    this.displayValue = resStr;
    this.historyService.add({ expression: expr, result: resStr });

    this.currentInput = resStr;
    this.previousInput = '';
    this.operator = '';
    this.waitingForOperand = false;
  }

  private resetAll(): void {
    this.displayValue = '0';
    this.currentInput = '';
    this.previousInput = '';
    this.operator = '';
    this.waitingForOperand = false;
  }
}
