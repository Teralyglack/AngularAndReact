import { Component } from '@angular/core';
import { HistoryService, HistoryItem } from '../history.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-history-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="history-wrap">
      <h2>История</h2>

      @if (history.length === 0) {
        <p>Пусто</p>
      }

      @for (item of history; track $index) {
        <div class="item">
          {{ item.expression }} = <strong>{{ item.result }}</strong>
        </div>
      }

      <button class="clear-btn" (click)="clear()">Очистить историю</button>

      <div class="nav-link">
        <a routerLink="/calc">← Назад к калькулятору</a>
      </div>
    </div>
  `,
  styles: [`
    .history-wrap {
      max-width: 500px;
      margin: 0 auto;
      padding: 20px;
    }
    .item {
      border-bottom: 1px solid #ccc;
      padding: 8px 0;
    }
    .clear-btn {
      margin-top: 20px;
      padding: 10px;
      background: #f44;
      color: white;
      border: none;
      cursor: pointer;
      border-radius: 4px;
    }
    .nav-link {
      margin-top: 20px;
    }
  `]
})
export class HistoryPageComponent {
  history: HistoryItem[] = [];

  constructor(private historyService: HistoryService) {
    this.history = this.historyService.getHistory();
  }

  clear(): void {
    this.historyService.clear();
    this.history = [];
  }
}
