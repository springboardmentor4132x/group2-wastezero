import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthService } from '../services/auth';
import { AuthInfo } from '../components/auth-info/auth-info';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterModule, AuthInfo],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register {

  name = '';
  email = '';
  username = '';
  password = '';
  confirmPassword = '';
  role = 'user';
  location = '';

  constructor(private authService: AuthService) {}

  register() {

    if (this.password !== this.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const userData = {
      name: this.name,
      email: this.email,
      password: this.password,
      role: this.role
    };

    // ✅ API CALL
    this.authService.register(userData).subscribe({
      next: (res:any) => {
        console.log(res);
        alert("✅ Registration Successful");
      },
      error: (err:any) => {
        console.error(err);
        alert("❌ Registration Failed");
      }
    });
  }
}