import { Injectable } from '@angular/core';

export interface HistoryItem {
  expression: string;
  result: string;
}

@Injectable({ providedIn: 'root' })
export class HistoryService {
  private history: HistoryItem[] = [
    { expression: '2 + 2', result: '4' },
    { expression: '10 / 2', result: '5' }
  ];

  getHistory(): HistoryItem[] {
    return this.history;
  }

  add(item: HistoryItem): void {
    this.history.push(item);
  }

  clear(): void {
    this.history = [];
  }
}
