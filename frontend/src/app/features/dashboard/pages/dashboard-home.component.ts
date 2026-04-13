import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';
import { ApiService } from '../../../core/services/api.service';
import { Service, Category } from '../../../core/models/auth.model';

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container-fluid">
      <!--begin::Row-->
      <div class="row g-5 g-xl-10">
        <!--begin::Col-->
        <div class="col-md-6 col-xl-4 mb-xl-10">
          <div class="card h-lg-100">
            <div class="card-body d-flex justify-content-between align-items-start flex-column">
              <div class="m-0">
                <span class="svg-icon svg-icon-2x svg-icon-primary ms-n1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z" fill="currentColor"/>
                    <path opacity="0.3" d="M3 12V20C3 21.1046 3.89543 22 5 22H19C20.1046 22 21 21.1046 21 20V12C21 10.8954 20.1046 10 19 10H5C3.89543 10 3 10.8954 3 12Z" fill="currentColor"/>
                  </svg>
                </span>
              </div>
              <div class="d-flex flex-column mt-12">
                <span class="fs-3x fw-bold text-gray-800 lh-1">{{ user?.name }}</span>
                <span class="text-gray-500 fw-semibold fs-6">{{ user?.type }}</span>
              </div>
              <span class="badge badge-light-success fs-base">Activo</span>
            </div>
          </div>
        </div>
        
        @if (categories.length > 0) {
          <div class="col-md-6 col-xl-4 mb-xl-10">
            <div class="card h-lg-100">
              <div class="card-body">
                <div class="d-flex align-items-center mb-7">
                  <span class="text-gray-900 fw-bolder fs-2x">Servicios</span>
                </div>
                <div class="d-flex align-items-center">
                  <span class="fs-1 text-gray-500">{{ categories.length }} categorías</span>
                </div>
              </div>
            </div>
          </div>
          
          <div class="col-md-6 col-xl-4 mb-xl-10">
            <div class="card h-lg-100">
              <div class="card-body">
                <div class="d-flex align-items-center mb-7">
                  <span class="text-gray-900 fw-bolder fs-2x">Total</span>
                </div>
                <div class="d-flex align-items-center">
                  <span class="fs-1 text-gray-500">{{ services.length }} servicios</span>
                </div>
              </div>
            </div>
          </div>
        }
      </div>
      
      @if (categories.length > 0) {
        <div class="row g-5 g-xl-10">
          <div class="col-12">
            <div class="card card-flush h-xl-100">
              <div class="card-header pt-7">
                <h3 class="card-title align-items-start flex-column">
                  <span class="card-label fw-bold text-gray-900">Categorías y Servicios</span>
                </h3>
              </div>
              <div class="card-body">
                @for (category of categories; track category.id) {
                  <div class="mb-10">
                    <h4 class="fw-bold text-primary mb-5">{{ category.name }}</h4>
                    <div class="table-responsive">
                      <table class="table table-row-dashed table-row-gray-500 align-middle gs-0 gy-3">
                        <thead>
                          <tr class="fs-7 fw-bold text-gray-500 border-bottom-0">
                            <th>Servicio</th>
                            <th>Precio</th>
                            <th>Duración</th>
                          </tr>
                        </thead>
                        <tbody>
                          @for (service of getCategoryServices(category.id); track service.id) {
                            <tr>
                              <td class="text-gray-800 fw-bold">{{ service.name }}</td>
                              <td>
                                @if (service.isFree === '1') {
                                  <span class="badge badge-success">Gratis</span>
                                } @else {
                                  <span class="text-gray-900 fw-bold">{{ service.price }}</span>
                                }
                              </td>
                              <td class="text-gray-500">{{ service.duration }}</td>
                            </tr>
                          }
                          @if (getCategoryServices(category.id).length === 0) {
                            <tr>
                              <td colspan="3" class="text-gray-500 text-center py-5">No hay servicios</td>
                            </tr>
                          }
                        </tbody>
                      </table>
                    </div>
                  </div>
                }
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `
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