import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DashboardService } from '../../services/dashboard.service';

@Component({
  selector: 'app-text-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatProgressSpinnerModule],
  templateUrl: './text-dialog.component.html',
  styleUrls: ['./text-dialog.component.scss']
})
export class TextDialogComponent {
  schema = '';
  loading = false;

  constructor(private dialogRef: MatDialogRef<TextDialogComponent>, private dashboardService: DashboardService) {}

  generate(): void {
    if (!this.schema.trim()) return;
    this.loading = true;
    this.dashboardService.generateFromText(this.schema).subscribe({
      next: (html) => {
        this.loading = false;
        this.dialogRef.close(html);
      },
      error: (err) => {
        this.loading = false;
        console.error('Error:', err);
        alert('שגיאה ביצירת הדשבורד');
      }
    });
  }

  cancel(): void {
    this.dialogRef.close();
  }
}
