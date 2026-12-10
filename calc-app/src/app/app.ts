import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <nav style="padding: 10px; background: #eee; margin-bottom: 20px;">
      <a routerLink="/calc" style="margin-right: 15px;">Калькулятор</a>
      <a routerLink="/history">История</a>
    </nav>
    <router-outlet />
  `
})
export class App {}
