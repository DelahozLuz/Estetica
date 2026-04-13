import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { environment } from '@env/environment';

@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './categorias.component.html',
  styleUrls: ['./categorias.component.css']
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