import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { environment } from '@env/environment';

@Component({
  selector: 'app-servicios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './servicios.component.html',
  styleUrl: './servicios.component.css'
})
export class ServiciosComponent implements OnInit {
  services: any[] = [];
  categories: any[] = [];
  showModal = false;
  editingService: any = null;
  serviceForm: any = { name: '', categoryId: '', price: '', duration: '', description: '' };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadServices();
    this.loadCategories();
  }

  loadServices(): void {
    this.http.get<any[]>(`${environment.apiUrl}/services`).subscribe({
      next: (data) => this.services = data,
      error: (err) => console.error('Error loading services:', err)
    });
  }

  loadCategories(): void {
    this.http.get<any[]>(`${environment.apiUrl}/categories`).subscribe({
      next: (data) => this.categories = data,
      error: (err) => console.error('Error loading categories:', err)
    });
  }

  openModal(): void {
    this.editingService = null;
    this.serviceForm = { name: '', categoryId: '', price: '', duration: '', description: '' };
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.editingService = null;
  }

  editService(service: any): void {
    this.editingService = service;
    this.serviceForm = {
      name: service.name,
      categoryId: service.categoryId,
      price: service.price,
      duration: service.duration,
      description: service.description
    };
    this.showModal = true;
  }

  saveService(): void {
    if (this.editingService) {
      this.http.put(`${environment.apiUrl}/services/${this.editingService.id}`, this.serviceForm).subscribe({
        next: () => { this.loadServices(); this.closeModal(); },
        error: (err) => console.error('Error updating service:', err)
      });
    } else {
      this.serviceForm.businessId = 1;
      this.serviceForm.createdBy = 1;
      this.serviceForm.isFree = this.serviceForm.price === '0' || this.serviceForm.price === '' ? '1' : '0';
      this.http.post(`${environment.apiUrl}/services`, this.serviceForm).subscribe({
        next: () => { this.loadServices(); this.closeModal(); },
        error: (err) => console.error('Error creating service:', err)
      });
    }
  }

  deleteService(id: number): void {
    if (confirm('¿Eliminar este servicio?')) {
      this.http.delete(`${environment.apiUrl}/services/${id}`).subscribe({
        next: () => this.loadServices(),
        error: (err) => console.error('Error deleting service:', err)
      });
    }
  }
}
