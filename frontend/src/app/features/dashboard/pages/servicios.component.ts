import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-servicios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card card-flush">
      <div class="card-header pt-7">
        <h3 class="card-title align-items-start flex-column">
          <span class="card-label fw-bold text-gray-900">Servicios</span>
          <span class="text-gray-500 mt-1 fw-semibold fs-6">{{ services.length }} servicios</span>
        </h3>
        <div class="card-toolbar">
          <button class="btn btn-primary" (click)="openModal()">
            <span class="svg-icon svg-icon-2">
              <img src="assets/metronic/assets/media/icons/duotune/general/gen035.svg" />
            </span>
            Nuevo Servicio
          </button>
        </div>
      </div>
      
      <div class="card-body">
        <table class="table align-middle table-row-dashed fs-6 gy-3">
          <thead>
            <tr class="text-start text-gray-500 fw-bold fs-7 text-uppercase gs-0">
              <th>ID</th>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Duración</th>
              <th class="text-end">Acciones</th>
            </tr>
          </thead>
          <tbody class="fw-bold text-gray-700">
            @for (service of services; track service.id) {
              <tr>
                <td>{{ service.id }}</td>
                <td>{{ service.name }}</td>
                <td>{{ service.categoryName || service.categoryId }}</td>
                <td>
                  @if (service.isFree === '1') {
                    <span class="badge badge-success">Gratis</span>
                  } @else {
                    <span>{{ service.price }}</span>
                  }
                </td>
                <td>{{ service.duration }}</td>
                <td class="text-end">
                  <button class="btn btn-sm btn-light btn-active-light-primary" (click)="editService(service)">
                    <img src="assets/metronic/assets/media/icons/duotune/general/gen019.svg" class="svg-icon svg-icon-3" />
                  </button>
                  <button class="btn btn-sm btn-light btn-active-light-danger ms-2" (click)="deleteService(service.id)">
                    <img src="assets/metronic/assets/media/icons/duotune/general/gen027.svg" class="svg-icon svg-icon-3" />
                  </button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
    
    @if (showModal) {
      <div class="modal fade show" style="display: block; background: rgba(0,0,0,0.5);" tabindex="-1">
        <div class="modal-dialog modal-dialog-centered modal-lg">
          <div class="modal-content">
            <div class="modal-header">
              <h3 class="modal-title">{{ editingService ? 'Editar' : 'Nuevo' }} Servicio</h3>
              <button class="btn-close" (click)="closeModal()"></button>
            </div>
            <div class="modal-body">
              <div class="row g-3">
                <div class="col-md-6">
                  <label class="form-label">Nombre</label>
                  <input type="text" class="form-control" [(ngModel)]="serviceForm.name" />
                </div>
                <div class="col-md-6">
                  <label class="form-label">Categoría</label>
                  <select class="form-select" [(ngModel)]="serviceForm.categoryId">
                    @for (cat of categories; track cat.id) {
                      <option [value]="cat.id">{{ cat.name }}</option>
                    }
                  </select>
                </div>
                <div class="col-md-6">
                  <label class="form-label">Precio</label>
                  <input type="text" class="form-control" [(ngModel)]="serviceForm.price" />
                </div>
                <div class="col-md-6">
                  <label class="form-label">Duración</label>
                  <input type="text" class="form-control" [(ngModel)]="serviceForm.duration" placeholder="ej: 30 min" />
                </div>
                <div class="col-md-12">
                  <label class="form-label">Descripción</label>
                  <textarea class="form-control" [(ngModel)]="serviceForm.description" rows="3"></textarea>
                </div>
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn btn-light" (click)="closeModal()">Cancelar</button>
              <button class="btn btn-primary" (click)="saveService()">Guardar</button>
            </div>
          </div>
        </div>
      </div>
    }
  `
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