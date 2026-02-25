import { Component } from '@angular/core';
import { HeaderService } from '../../services/header.service';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../services/cart.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  isLoggedIn = false;
  username = '';
  isAdmin = false;
  cartCount = 0;

  constructor(
    private headerService: HeaderService,
    private router: Router,
    private authService: AuthService,
    private cartService: CartService
  ) {
    this.authService.isLoggedIn$.subscribe(loggedIn => {
      this.isLoggedIn = loggedIn;
      if (loggedIn) {
        this.username = this.authService.getUsername() || '';
        this.isAdmin = this.authService.isAdmin();
      } else {
        this.username = '';
        this.isAdmin = false;
      }
    });
    
    this.cartService.cartItems$.subscribe(() => {
      this.cartCount = this.cartService.getCartCount();
    });
  }

  goToHome() {
    this.router.navigate(['/home']);
  }

  login() {
    this.router.navigate(['/login']);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/home']);
  }

  navigateToOrders(){
    this.router.navigate(['/orders']);
  }

  navigateToProducts(){
    this.router.navigate(['/products']);
  }

  navigateToCart(){
    this.router.navigate(['/cart']);
  }

  navigateToUsers(){
    this.router.navigate(['/users']);
  }
}
