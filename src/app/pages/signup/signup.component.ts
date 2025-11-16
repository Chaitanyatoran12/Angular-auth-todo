import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],   // ⬅ ADD RouterModule
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss']
})
export class Signup {
  signupForm: any;

  constructor(private fb: FormBuilder, private router: Router) {
    this.signupForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required]
    }, { validator: this.passwordMatch });
  }

  passwordMatch(form: any) {
    return form.get('password')?.value === form.get('confirmPassword')?.value
      ? null : { mismatch: true };
  }

  onSignup() {
    if (this.signupForm.invalid) {
      alert("Please fill all fields correctly");
      return;
    }

    const { name, email, password } = this.signupForm.value;
    localStorage.setItem("user", JSON.stringify({ name, email, password }));
    alert("Signup successful!");
    this.router.navigate(['/login']);
  }
}
