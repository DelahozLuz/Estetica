import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card card-flush">
      <div class="card-header pt-7">
        <h3 class="card-title align-items-start flex-column">
          <span class="card-label fw-bold text-gray-900">Categorías</span>
          <span class="text-gray-500 mt-1 fw-semibold fs-6">{{ categories.length }} categorías</span>
        </h3>
        <div class="card-toolbar">
          <button class="btn btn-primary" (click)="openModal()">
            <span class="svg-icon svg-icon-2">
              <img src="assets/metronic/assets/media/icons/duotune/general/gen035.svg" />
            </span>
            Nueva Categoría
          </button>
        </div>
      </div>
      
      <div class="card-body">
        <table class="table align-middle table-row-dashed fs-6 gy-3">
          <thead>
            <tr class="text-start text-gray-500 fw-bold fs-7 text-uppercase gs-0">
              <th>ID</th>
              <th>Nombre</th>
              <th>Negocios</th>
              <th class="text-end">Acciones</th>
            </tr>
          </thead>
          <tbody class="fw-bold text-gray-700">
            @for (category of categories; track category.id) {
              <tr>
                <td>{{ category.id }}</td>
                <td>
                  <span class="text-gray-900 fw-bold">{{ category.name }}</span>
                </td>
                <td>{{ category.businessId }}</td>
                <td class="text-end">
                  <button class="btn btn-sm btn-light btn-active-light-primary" (click)="editCategory(category)">
                    <img src="assets/metronic/assets/media/icons/duotune/general/gen019.svg" class="svg-icon svg-icon-3" />
                  </button>
                  <button class="btn btn-sm btn-light btn-active-light-danger ms-2" (click)="deleteCategory(category.id)">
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
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h3 class="modal-title">{{ editingCategory ? 'Editar' : 'Nueva' }} Categoría</h3>
              <button class="btn-close" (click)="closeModal()"></button>
            </div>
            <div class="modal-body">
              <div class="row g-3">
                <div class="col-12">
                  <label class="form-label">Nombre</label>
                  <input type="text" class="form-control" [(ngModel)]="categoryForm.name" />
                </div>
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn btn-light" (click)="closeModal()">Cancelar</button>
              <button class="btn btn-primary" (click)="saveCategory()">Guardar</button>
            </div>
          </div>
        </div>
      </div>
    }
  `
})
export class CategoriasComponent implements OnInit {
  categories: any[] = [];
  showModal = false;
  editingCategory: any = null;
  categoryForm: any = { name: '' };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.http.get<any[]>(`${environment.apiUrl}/categories`).subscribe({
      next: (data) => this.categories = data,
      error: (err) => console.error('Error loading categories:', err)
    });
  }

  openModal(): void {
    this.editingCategory = null;
    this.categoryForm = { name: '' };
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.editingCategory = null;
  }

  editCategory(category: any): void {
    this.editingCategory = category;
    this.categoryForm = { name: category.name };
    this.showModal = true;
  }

  saveCategory(): void {
    if (this.editingCategory) {
      this.http.put(`${environment.apiUrl}/categories/${this.editingCategory.id}`, this.categoryForm).subscribe({
        next: () => { this.loadCategories(); this.closeModal(); },
        error: (err) => console.error('Error updating category:', err)
      });
    } else {
      this.categoryForm.businessId = 1;
      this.categoryForm.createdBy = 1;
      this.http.post(`${environment.apiUrl}/categories`, this.categoryForm).subscribe({
        next: () => { this.loadCategories(); this.closeModal(); },
        error: (err) => console.error('Error creating category:', err)
      });
    }
  }

  deleteCategory(id: number): void {
    if (confirm('¿Eliminar esta categoría?')) {
      this.http.delete(`${environment.apiUrl}/categories/${id}`).subscribe({
        next: () => this.loadCategories(),
        error: (err) => console.error('Error deleting category:', err)
      });
    }
  }
}