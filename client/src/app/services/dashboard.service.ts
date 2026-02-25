import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private apiUrl = 'http://localhost:5034/api/dashboard';

  constructor(private http: HttpClient) {}

  generateFromSchema(schema: string, selectedProducts?: any[]): Observable<{ html: string }> {
    const formData = new FormData();
    formData.append('schema', schema);
    if (selectedProducts && selectedProducts.length > 0) {
      formData.append('selectedProducts', JSON.stringify(selectedProducts));
    }
    return this.http.post<{ html: string }>(`${this.apiUrl}/generate`, formData);
  }

  generateFromFile(file: File): Observable<{ html: string }> {
    const formData = new FormData();
    formData.append('schemaFile', file);
    return this.http.post<{ html: string }>(`${this.apiUrl}/generate`, formData);
  }
}
