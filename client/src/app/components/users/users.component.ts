import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss'
})
export class UsersComponent implements OnInit {
  users: any[] = [];
  editingUser: any = null;
  private apiUrl = 'http://localhost:5034/api/Users';

  constructor(private http: HttpClient) {
    console.log('UsersComponent initialized');
  }

  ngOnInit() {
    console.log('ngOnInit called');
    this.loadUsers();
  }

  loadUsers() {
    console.log('Loading users from:', this.apiUrl);
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const currentId = currentUser.UserId || currentUser.userId || 0;
    
    this.http.get<any[]>(`${this.apiUrl}?currentId=${currentId}`).subscribe({
      next: (data) => {
        this.users = data;
        console.log('Users loaded:', this.users);
        console.log('First user structure:', this.users[0]);
      },
      error: (err) => {
        console.error('Error fetching users', err);
        alert('Error loading users: ' + err.message);
      }
    });
  }

  deleteUser(userId: number) {
    console.log('Deleting user with ID:', userId);
    if (!userId) {
      alert('Error: User ID is undefined');
      return;
    }
    if (confirm('Are you sure you want to delete this user?')) {
      const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
      const currentUserId = currentUser.UserId || currentUser.userId || 0;
      
      this.http.delete(`${this.apiUrl}/${userId}?currentUserId=${currentUserId}`).subscribe({
        next: () => {
          this.loadUsers();
          console.log('User deleted');
        },
        error: (err) => {
          console.error('Error deleting user', err);
          alert('Error deleting user: ' + err.message);
        }
      });
    }
  }

  editUser(user: any) {
    this.editingUser = {
      userId: user.userId || user.UserId,
      UserId: user.userId || user.UserId,
      userName: user.userName || user.UserName,
      UserName: user.userName || user.UserName,
      password: user.password || user.Password || '',
      Password: user.password || user.Password || '',
      firstName: user.firstName || user.FirstName,
      FirstName: user.firstName || user.FirstName,
      lastName: user.lastName || user.LastName,
      LastName: user.lastName || user.LastName,
      isAdmin: user.isAdmin || user.IsAdmin,
      IsAdmin: user.isAdmin || user.IsAdmin
    };
    console.log('Editing user:', this.editingUser);
  }

  saveUser() {
    if (this.editingUser) {
      const userId = this.editingUser.UserId || this.editingUser.userId;
      
      const updateData: any = {
        UserId: userId,
        UserName: this.editingUser.userName || this.editingUser.UserName,
        Password: this.editingUser.password || this.editingUser.Password || '',
        FirstName: this.editingUser.firstName || this.editingUser.FirstName,
        LastName: this.editingUser.lastName || this.editingUser.LastName,
        IsAdmin: this.editingUser.isAdmin || this.editingUser.IsAdmin
      };

      console.log('Sending update data:', updateData);
      
      this.http.put(`${this.apiUrl}/${userId}`, updateData).subscribe({
        next: (response) => {
          console.log('Update response:', response);
          this.loadUsers();
          this.editingUser = null;
          alert('User updated successfully!');
        },
        error: (err) => {
          console.error('Error updating user', err);
          alert('Error updating user: ' + (err.error?.message || err.message));
        }
      });
    }
  }

  cancelEdit() {
    this.editingUser = null;
  }
}
