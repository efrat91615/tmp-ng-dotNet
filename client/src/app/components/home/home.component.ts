import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  currentUser: any = null;

  constructor(private router: Router, private loginService: LoginService) {
    this.currentUser = this.loginService.getCurrentUser();
  }

  startNewProject() {
    this.router.navigate(['/dashboard']);
  }

  viewProjects() {
    this.router.navigate(['/projects']);
  }
}
