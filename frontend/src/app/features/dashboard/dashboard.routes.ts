import { Routes } from '@angular/router';
import { LayoutComponent } from '../../layout/layout.component';

export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/dashboard-home/dashboard-home.component').then(m => m.DashboardHomeComponent)
      },
      {
        path: 'usuarios',
        loadComponent: () => import('./pages/usuarios/usuarios.component').then(m => m.UsuariosComponent),
        data: { roles: ['company'] }
      },
      {
        path: 'servicios',
        loadComponent: () => import('./pages/servicios/servicios.component').then(m => m.ServiciosComponent)
      },
      {
        path: 'categorias',
        loadComponent: () => import('./pages/categorias/categorias.component').then(m => m.CategoriasComponent)
      },
      {
        path: 'citas',
        loadComponent: () => import('./pages/citas/citas.component').then(m => m.CitasComponent),
        data: { roles: ['company', 'staff'] }
      },
      {
        path: 'mis-citas',
        loadComponent: () => import('./pages/mis-citas/mis-citas.component').then(m => m.MisCitasComponent)
      },
      {
        path: 'perfil',
        loadComponent: () => import('./pages/perfil/perfil.component').then(m => m.PerfilComponent)
      },
      {
        path: 'pacientes',
        loadComponent: () => import('./pages/pacientes/pacientes.component').then(m => m.PacientesComponent)
      },
      {
        path: 'antecedentes-medicos',
        loadComponent: () => import('./pages/antecedentes-medicos/antecedentes-medicos.component').then(m => m.AntecedentesMedicosComponent)
      },
      {
        path: 'historia-clinica',
        loadComponent: () => import('./pages/historia-clinica/historia-clinica.component').then(m => m.HistoriaClinicaComponent)
      },
      {
        path: 'registros-fotograficos',
        loadComponent: () => import('./pages/registros-fotograficos/registros-fotograficos.component').then(m => m.RegistrosFotograficosComponent)
      }
    ]
  }
];