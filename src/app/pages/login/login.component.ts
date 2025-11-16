import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class Login {

  loginForm: any;

  constructor(private fb: FormBuilder, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onLogin() {
    if (this.loginForm.invalid) {
      alert("Please enter valid email and password");
      return;
    }

    const savedUser = localStorage.getItem("user");
    if (!savedUser) {
      alert("No user found! Please signup first.");
      return;
    }

    const userData = JSON.parse(savedUser);

    // 🔥 check credentials
    if (
      this.loginForm.value.email === userData.email &&
      this.loginForm.value.password === userData.password
    ) {
      alert("Login successful!");
      this.router.navigate(['/todo']);   // 🔥 navigate after success
    } else {
      alert("Invalid username or password");
    }
  }

}
