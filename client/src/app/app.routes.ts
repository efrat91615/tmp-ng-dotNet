import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { Home } from './components/home/home';
import { Login } from './components/login/login';
import { ProjectsComponent } from './components/projects/projects';
import { OrdersComponent } from './components/orders/orders.component';
import { OrderItemComponent } from './components/order-item/order-item.component';
import { UsersComponent } from './components/users/users';
import { ProductsComponent } from './components/products/products';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'login', component: Login },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'orders', component: OrdersComponent },
  { path: 'cart', component: OrderItemComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'projects', component: ProjectsComponent },
  { path: 'users', component: UsersComponent }
];
