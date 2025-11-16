import { Routes } from '@angular/router';
import { Login } from './pages/login/login.component';
import { Signup } from './pages/signup/signup.component';
import { TodoComponent } from './pages/todo/todo.component';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'signup', component: Signup },
  { path: 'todo', component: TodoComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];
