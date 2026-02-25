import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { HeaderService } from '../../services/header.service';
import { LoginService } from '../../services/login.service';
import { ProjectsService } from '../../services/projects.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  currentUser: any = null;
  isAdmin: boolean = false;
  cartCount: number = 0;

  constructor(
    private projectService: ProjectsService,
    private headerService: HeaderService, 
    private router: Router, 
    private loginService: LoginService,
    private cartService: CartService) {}

  ngOnInit() {
    this.loadUser();
    console.log('Header - Current User:', this.currentUser);
    this.cartService.cartItems$.subscribe(() => {
      this.cartCount = this.cartService.getCartCount();
    });
  }

  loadUser() {
    this.currentUser = this.loginService.getCurrentUser();
    console.log('Loading user:', this.currentUser);
    if (this.currentUser) {
      this.isAdmin = this.currentUser.IsAdmin || this.currentUser.isAdmin;
    }
  }

  projects: any[] = [];
  goToHome() {
    this.router.navigate(['/home']);
  }
  startDashboard() {
    this.router.navigate(['/products']);
  }
  login() {
    this.router.navigate(['/login']);
  }
  getProjects() {
    this.router.navigate(['/projects']);
  }
  goToCart() {
    this.router.navigate(['/cart']);
  }
  goToOrders() {
    this.router.navigate(['/orders']);
  }
  goToUsers() {
    this.router.navigate(['/users']);
  }
  
  logout() {
    this.loginService.logout();
    this.currentUser = null;
    this.isAdmin = false;
    this.router.navigate(['/']);
  }
}