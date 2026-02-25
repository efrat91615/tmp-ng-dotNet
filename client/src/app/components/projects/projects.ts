import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { OrdersService } from '../../services/projects.service';
import { AdminOrder } from '../../../models/admin-project.model';
import { ClientOrder } from '../../../models/client-project.model';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class OrdersComponent implements OnInit {
    clientOrders: ClientOrder[] = [];
    adminOrders: AdminOrder[] = [];
    isAdmin = false;
    loading = true;
    
    constructor(
      private orderService: OrdersService,
      private authService: AuthService
    ) {}

    ngOnInit() {
      const userId = this.authService.getUsername();
      this.isAdmin = this.authService.isAdmin();
      this.loadOrders();
    }

    loadOrders() {
      const currentUserId = parseInt(localStorage.getItem('userId') || '0');
      if (this.isAdmin) {
        this.orderService.getAllOrders(currentUserId).subscribe({
          next: (data) => {
            this.adminOrders = data;
            this.loading = false;
          },
          error: (error) => {
            console.error('Error fetching orders:', error);
            this.loading = false;
          }
        });
      } else {
        this.orderService.getClientOrders(currentUserId).subscribe({
          next: (data) => {
            this.clientOrders = data;
            this.loading = false;
          },
          error: (error) => {
            console.error('Error fetching orders:', error);
            this.loading = false;
          }
        });
      }
    }

    createNewOrder() {
      // ניווט ליצירת הזמנה חדשה
    }
}

export { OrdersComponent as ProjectsComponent };
