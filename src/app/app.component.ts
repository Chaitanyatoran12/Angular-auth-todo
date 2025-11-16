import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule],
  template: `
    <h1>Angular Auth Todo App</h1>

    <nav>
      <a routerLink="/login">Login</a> |
      <a routerLink="/signup">Sign Up</a> |
      <a routerLink="/todo">Todo</a>
    </nav>

    <hr />

    <router-outlet></router-outlet>
  `,
})
export class AppComponent {}
