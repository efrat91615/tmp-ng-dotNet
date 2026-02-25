import { Injectable } from '@angular/core';
import { ClientOrder } from '../../models/client-project.model';
import { AdminOrder } from '../../models/admin-project.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class OrdersService {
    private apiUrl='http://localhost:5034/api/Orders';
    
    constructor(private http: HttpClient) {}

    getClientOrders(userId: number): Observable<ClientOrder[]> {
      return this.http.get<ClientOrder[]>(`${this.apiUrl}?userId=${userId}`);
    }

    getAllOrders(adminId: number): Observable<AdminOrder[]> {
      return this.http.get<AdminOrder[]>(`${this.apiUrl}/admin?currentUserId=${adminId}`);
    }
}
