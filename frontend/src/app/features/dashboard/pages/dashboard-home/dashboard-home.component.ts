import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '@core/services/auth.service';
import { ApiService } from '@core/services/api.service';
import { Service, Category } from '@core/models/auth.model';

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-home.component.html',
  styleUrls: ['./dashboard-home.component.css']
})
export class DashboardHomeComponent implements OnInit {
  user: any;
  categories: Category[] = [];
  services: Service[] = [];

  constructor(
    private authService: AuthService,
    private apiService: ApiService
  ) {
    this.user = this.authService.getCurrentUser();
  }

  ngOnInit(): void {
    this.loadCategories();
    this.loadServices();
  }

  getCategoryServices(categoryId: number): Service[] {
    return this.services.filter(s => s.categoryId === categoryId);
  }

  loadCategories(): void {
    this.apiService.getCategories().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: (err) => {
        console.error('Error loading categories:', err);
      }
    });
  }

  loadServices(): void {
    this.apiService.getServices().subscribe({
      next: (data) => {
        this.services = data;
      },
      error: (err) => {
        console.error('Error loading services:', err);
      }
    });
  }
}