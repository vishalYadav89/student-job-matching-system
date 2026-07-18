import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginForm: FormGroup;
  loginError = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private studentService: StudentService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  submitLogin(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      this.loginError = 'Please enter a valid email and password.';
      return;
    }

    const { email, password } = this.loginForm.value;

    const storedStudent = this.studentService.getStudentByEmail(email);

    if (!storedStudent) {
      this.loginError = 'No profile found with that email. Please create your profile first.';
      return;
    }

    if (!storedStudent.password) {
      this.loginError = 'This profile has no password set. Please create a password in your student profile.';
      return;
    }

    if (!this.studentService.login(email, password)) {
      this.loginError = 'Incorrect email or password. Please try again.';
      return;
    }

    this.router.navigate(['/profile']);
  }
}

