import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/auth/auth.guard';
import { RoleGuard } from './core/auth/role.guard';

const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () =>
      import('./features/auth/auth.module').then((m) => m.AuthModule),
  },
  {
    path: 'dashboard',
    loadChildren: () =>
      import('./features/dashboard/dashboard.module').then(
        (m) => m.DashboardModule
      ),
    canLoad: [AuthGuard], // Protect lazy loading of dashboard
    canActivate: [AuthGuard], // Protect dashboard routes after loading.
  },
  {
    path: 'admin',
    loadChildren: () =>
      import('./features/admin/admin.module').then((m) => m.AdminModule),
    canLoad: [AuthGuard, RoleGuard],
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['Admin'] },
    // Only admin can load/activate.
  },
  {
    path: 'auditor',
    loadChildren: () =>
      import('./features/auditor/auditor.module').then((m) => m.AuditorModule),
    canLoad: [AuthGuard, RoleGuard], // Protect lazy loading based on role
    canActivate: [AuthGuard, RoleGuard], // Protect route after loading
    data: { roles: ['Auditor'] }, // Only Auditor can load/ activate.
  },
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full', // Default Route
  },
  {
    path: '**',
    redirectTo: '/dashboard',
  }, // Wildcard route for any unmatched URLs
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
