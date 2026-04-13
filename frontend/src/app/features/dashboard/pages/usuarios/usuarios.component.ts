import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { environment } from '@env/environment';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.css']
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