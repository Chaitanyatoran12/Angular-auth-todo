import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  login(email: string, password: string): boolean {
    const user = localStorage.getItem('user');

    if (!user) return false;

    const userData = JSON.parse(user);

    if (userData.email === email && userData.password === password) {
      localStorage.setItem("loggedInUser", JSON.stringify(userData));
      return true;
    }

    return false;
  }
}
