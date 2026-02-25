import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { DashboardService } from '../../services/dashboard.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  generatedHtml: SafeHtml | null = null;
  generatedCode: string = '';
  isApproved: boolean = false;
  loading = false;
  showTextInput = false;
  showFileInput = false;
  schemaText = '';
  selectedProducts: any[] = [];

  constructor(
    private dashboardService: DashboardService,
    private sanitizer: DomSanitizer,
    private cartService: CartService
  ) {
    this.selectedProducts = this.cartService.getCartItems();
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.schemaText = e.target.result;
        this.showFileInput = true;
        this.showTextInput = false;
      };
      reader.readAsText(file);
    }
  }

  onSchemaSubmit(): void {
    if (this.schemaText.trim()) {
      this.loading = true;
      this.dashboardService.generateFromSchema(this.schemaText, this.selectedProducts).subscribe({
        next: (response) => {
          this.generatedCode = response.html;
          this.isApproved = false;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error:', error);
          alert('Error: Server is not responding. Please make sure the backend server is running on port 5034.');
          this.loading = false;
        }
      });
    } else {
      alert('Please enter a schema first');
    }
  }

  approveCode(): void {
    this.generatedHtml = this.sanitizer.bypassSecurityTrustHtml(this.generatedCode);
    this.isApproved = true;
  }

  editCode(): void {
    this.isApproved = false;
  }

  copyCode(): void {
    navigator.clipboard.writeText(this.generatedCode).then(() => {
      alert('Code copied to clipboard!');
    });
  }

  cancelTextInput(): void {
    this.showTextInput = false;
    this.showFileInput = false;
    this.schemaText = '';
  }

  clearPreview(): void {
    this.generatedHtml = null;
    this.generatedCode = '';
    this.isApproved = false;
    this.showTextInput = false;
    this.showFileInput = false;
    this.schemaText = '';
  }
}
