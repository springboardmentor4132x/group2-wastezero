import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth'; // adjust path if needed
import { AuthInfo } from '../components/auth-info/auth-info';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, AuthInfo],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email: string = '';
  password: string = '';

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    this.auth.login(this.email, this.password).subscribe({
      next: (res: any) => {

        console.log("Login success", res);

        this.auth.saveToken(res.token);

        if (res.role === 'admin') {
          this.router.navigate(['/admin-panel']);
        } else {
          this.router.navigate(['/dashboard']);
        }
      },
      error: (err) => {
        console.log("Login error", err);
        alert("Invalid credentials");
      }
    });
  }
}