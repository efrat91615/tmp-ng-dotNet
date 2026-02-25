import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { OrdersService } from '../../services/orders.service';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.scss']
})
export class OrdersComponent implements OnInit {
  orders: any[] = [];
  currentUser: any;

  constructor(
    private ordersService: OrdersService,
    private loginService: LoginService,
    private router: Router
  ) {}

  ngOnInit() {
    this.currentUser = this.loginService.getCurrentUser();
    if (this.currentUser) {
      this.loadOrders();
    }
  }

  loadOrders() {
    this.ordersService.getOrdersByUserId(this.currentUser.UserId).subscribe({
      next: (data) => {
        this.orders = data;
      },
      error: (err) => {
        console.error('Error loading orders:', err);
      }
    });
  }

  startDashboard() {
    this.router.navigate(['/products']);
  }
}
