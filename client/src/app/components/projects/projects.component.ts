import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ClientProject, AdminProject } from '../../../models';
import { ProjectsService } from '../../services/projects.service';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent implements OnInit {
  projects: any[] = [];
  currentUser: any = null;
  isAdmin: boolean = false;

  constructor(
    private projectService: ProjectsService,
    private loginService: LoginService,
    private router: Router
  ) {}

  ngOnInit() {
    this.currentUser = this.loginService.getCurrentUser();
    if (this.currentUser) {
      this.isAdmin = this.currentUser.IsAdmin || this.currentUser.isAdmin;
      this.loadProjects();
    }
  }

  loadProjects() {
    if (this.isAdmin) {
      this.projectService.getAllProjects(this.currentUser.id).subscribe({
        next: (data) => {
          this.projects = data;
          console.log('Admin - All projects loaded:', this.projects);
        },
        error: (err) => console.error('Error fetching projects', err)
      });
    } else {
      this.projectService.getProjectsByUserId(this.currentUser.id).subscribe({
        next: (data) => {
          this.projects = data;
          console.log('User projects loaded:', this.projects);
        },
        error: (err) => console.error('Error fetching projects', err)
      });
    }
  }

  newProject() {
    this.router.navigate(['/dashboard']);
  }
}