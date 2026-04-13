import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <!--begin::Card-->
    <div class="card card-flush">
      <div class="card-header pt-7">
        <h3 class="card-title align-items-start flex-column">
          <span class="card-label fw-bold text-gray-900">Usuarios</span>
          <span class="text-gray-500 mt-1 fw-semibold fs-6">{{ users.length }} usuarios</span>
        </h3>
        <div class="card-toolbar">
          <button class="btn btn-primary" (click)="openModal()">
            <span class="svg-icon svg-icon-2">
              <img src="assets/metronic/assets/media/icons/duotune/general/gen035.svg" />
            </span>
            Nuevo Usuario
          </button>
        </div>
      </div>
      
      <div class="card-body">
        <table class="table align-middle table-row-dashed fs-6 gy-3">
          <thead>
            <tr class="text-start text-gray-500 fw-bold fs-7 text-uppercase gs-0">
              <th>ID</th>
              <th>Usuario</th>
              <th>Email</th>
              <th>Tipo</th>
              <th>Estado</th>
              <th class="text-end">Acciones</th>
            </tr>
          </thead>
          <tbody class="fw-bold text-gray-700">
            @for (user of users; track user.id) {
              <tr>
                <td>{{ user.id }}</td>
                <td>
                  <div class="d-flex align-items-center">
                    <div class="symbol symbol-circle symbol-40px me-3">
                      <div class="symbol-label bg-primary">
                        <span class="text-white fs-8">{{ getInitials(user.name) }}</span>
                      </div>
                    </div>
                    <div class="d-flex flex-column">
                      <span class="text-gray-900 fw-bold">{{ user.name }}</span>
                    </div>
                  </div>
                </td>
                <td>{{ user.email }}</td>
                <td>
                  <span class="badge" [ngClass]="getTypeClass(user.type)">{{ getTypeLabel(user.type) }}</span>
                </td>
                <td>
                  <span class="badge" [ngClass]="user.isDisable === 0 ? 'badge-success' : 'badge-danger'">
                    {{ user.isDisable === 0 ? 'Activo' : 'Inactivo' }}
                  </span>
                </td>
                <td class="text-end">
                  <button class="btn btn-sm btn-light btn-active-light-primary" (click)="editUser(user)">
                    <img src="assets/metronic/assets/media/icons/duotune/general/gen019.svg" class="svg-icon svg-icon-3" />
                  </button>
                  <button class="btn btn-sm btn-light btn-active-light-danger ms-2" (click)="deleteUser(user.id)">
                    <img src="assets/metronic/assets/media/icons/duotune/general/gen027.svg" class="svg-icon svg-icon-3" />
                  </button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
    
    <!--begin::Modal-->
    @if (showModal) {
      <div class="modal fade show" style="display: block; background: rgba(0,0,0,0.5);" tabindex="-1">
        <div class="modal-dialog modal-dialog-centered modal-lg">
          <div class="modal-content">
            <div class="modal-header">
              <h3 class="modal-title">{{ editingUser ? 'Editar' : 'Nuevo' }} Usuario</h3>
              <button class="btn-close" (click)="closeModal()"></button>
            </div>
            <div class="modal-body">
              <div class="row g-3">
                <div class="col-md-6">
                  <label class="form-label">Nombre</label>
                  <input type="text" class="form-control" [(ngModel)]="userForm.name" />
                </div>
                <div class="col-md-6">
                  <label class="form-label">Email</label>
                  <input type="email" class="form-control" [(ngModel)]="userForm.email" />
                </div>
                <div class="col-md-6">
                  <label class="form-label">Tipo</label>
                  <select class="form-select" [(ngModel)]="userForm.type">
                    <option value="company">Admin</option>
                    <option value="staff">Empleado</option>
                    <option value="client">Cliente</option>
                  </select>
                </div>
                <div class="col-md-6">
                  <label class="form-label">Estado</label>
                  <select class="form-select" [(ngModel)]="userForm.activeStatus">
                    <option [ngValue]="1">Activo</option>
                    <option [ngValue]="0">Inactivo</option>
                  </select>
                </div>
                @if (!editingUser) {
                  <div class="col-md-12">
                    <label class="form-label">Contraseña</label>
                    <input type="password" class="form-control" [(ngModel)]="userForm.password" />
                  </div>
                }
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn btn-light" (click)="closeModal()">Cancelar</button>
              <button class="btn btn-primary" (click)="saveUser()">Guardar</button>
            </div>
          </div>
        </div>
      </div>
    }
  `
})
export class UsuariosComponent implements OnInit {
  users: any[] = [];
  showModal = false;
  editingUser: any = null;
  userForm: any = { name: '', email: '', type: 'company', activeStatus: 1, password: '' };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.http.get<any[]>(`${environment.apiUrl}/users`).subscribe({
      next: (data) => this.users = data,
      error: (err) => console.error('Error loading users:', err)
    });
  }

  getInitials(name: string): string {
    if (!name) return 'U';
    return name.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase();
  }

  getTypeLabel(type: string): string {
    const types: any = { 'company': 'Admin', 'staff': 'Empleado', 'client': 'Cliente' };
    return types[type] || type;
  }

  getTypeClass(type: string): string {
    const classes: any = { 'company': 'badge-primary', 'staff': 'badge-warning', 'client': 'badge-info' };
    return classes[type] || 'badge-secondary';
  }

  openModal(): void {
    this.editingUser = null;
    this.userForm = { name: '', email: '', type: 'company', activeStatus: 1, password: '' };
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.editingUser = null;
  }

  editUser(user: any): void {
    this.editingUser = user;
    this.userForm = {
      name: user.name,
      email: user.email,
      type: user.type,
      activeStatus: user.activeStatus,
      password: ''
    };
    this.showModal = true;
  }

  saveUser(): void {
    if (this.editingUser) {
      this.http.put(`${environment.apiUrl}/users/${this.editingUser.id}`, this.userForm).subscribe({
        next: () => {
          this.loadUsers();
          this.closeModal();
        },
        error: (err) => console.error('Error updating user:', err)
      });
    } else {
      this.http.post(`${environment.apiUrl}/auth/register`, this.userForm).subscribe({
        next: () => {
          this.loadUsers();
          this.closeModal();
        },
        error: (err) => console.error('Error creating user:', err)
      });
    }
  }

  deleteUser(id: number): void {
    if (confirm('¿Estás seguro de eliminar este usuario?')) {
      this.http.delete(`${environment.apiUrl}/users/${id}`).subscribe({
        next: () => this.loadUsers(),
        error: (err) => console.error('Error deleting user:', err)
      });
    }
  }
}