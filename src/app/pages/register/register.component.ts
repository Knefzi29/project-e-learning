import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';
  confirmPassword = '';
  role: 'student' | 'teacher' = 'student';
  error = '';
  loading = false;

  passwordStrengthClass = '';
  passwordStrengthText = '';

  constructor(private authService: AuthService, private router: Router) {}

  checkPasswordStrength(pw: string): void {
    if (pw.length < 4) {
      this.passwordStrengthClass = 'weak';
      this.passwordStrengthText = 'Weak';
    } else if (pw.length < 8) {
      this.passwordStrengthClass = 'medium';
      this.passwordStrengthText = 'Medium';
    } else {
      const hasUpper = /[A-Z]/.test(pw);
      const hasNumber = /[0-9]/.test(pw);
      const hasSpecial = /[^A-Za-z0-9]/.test(pw);
      if (hasUpper && hasNumber && hasSpecial) {
        this.passwordStrengthClass = 'strong';
        this.passwordStrengthText = 'Strong';
      } else if (hasUpper || hasNumber || hasSpecial) {
        this.passwordStrengthClass = 'medium';
        this.passwordStrengthText = 'Medium';
      } else {
        this.passwordStrengthClass = 'weak';
        this.passwordStrengthText = 'Weak';
      }
    }
  }

  register(): void {
    if (!this.name || !this.email || !this.password || !this.confirmPassword) {
      this.error = 'Please fill in all fields';
      return;
    }
    if (this.password !== this.confirmPassword) {
      this.error = 'Passwords do not match';
      return;
    }
    if (this.password.length < 6) {
      this.error = 'Password must be at least 6 characters';
      return;
    }

    this.loading = true;
    this.error = '';

    setTimeout(() => {
      if (this.authService.register(this.name, this.email, this.password, this.role)) {
        this.authService.login(this.email, this.password);
        this.router.navigate(['/dashboard']);
      } else {
        this.error = 'Email already registered';
      }
      this.loading = false;
    }, 800);
  }
}
