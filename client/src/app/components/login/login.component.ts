import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginService } from '../../services/login.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  username = '';
  password = '';
  showRegisterForm = false;
  newUser = {
    username: '',
    password: '',
    firstName: '',
    lastName: ''
  };

  constructor(private router: Router, private loginService: LoginService, private cartService: CartService) {
    // ניקוי המשתמש הקודם בלבד, הסל יטופל לפי משתמש
    this.loginService.logout();
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userId');
  }

  onLogin() {
    this.loginService.login(this.username, this.password).subscribe({
      next: (response) => {
        console.log('Login successful:', response);
        this.loginService.setCurrentUser(response);
        this.cartService.refreshCart();
        this.router.navigate(['/']);
        window.location.reload();
      },
      error: (err) => {
        console.error('Login failed:', err);
        if (err.status === 400) {
          this.showRegisterForm = true;
        } else if (err.status === 401) {
          alert('שם משתמש או סיסמה שגויים');
        } else if (err.status === 0) {
          alert('לא ניתן להתחבר לשרת');
        } else {
          alert(`שגיאה: ${err.status} - ${err.message}`);
        }
      }
    });
  }

  onRegister() {
    this.loginService.register(this.newUser).subscribe({
      next: (response) => {
        console.log('Registration successful:', response);
        // After registration, login automatically
        this.loginService.login(this.newUser.username, this.newUser.password).subscribe({
          next: (loginResponse) => {
            console.log('Auto-login successful:', loginResponse);
            this.loginService.setCurrentUser(loginResponse);
            this.router.navigate(['/']);
          },
          error: (loginErr) => {
            alert('הרשמה בוצעה בהצלחה! אנא התחבר');
            this.showRegisterForm = false;
            this.username = this.newUser.username;
            this.password = this.newUser.password;
          }
        });
      },
      error: (err) => {
        console.error('Registration failed:', err);
        alert('שגיאה בהרשמה: ' + (err.error?.message || err.message));
      }
    });
  }

  cancelRegister() {
    this.showRegisterForm = false;
  }
}
