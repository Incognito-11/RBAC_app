import { NgModule } from '@angular/core';
import { RouterModule, Routes, RoutesRecognized } from '@angular/router';
import { DashboardHomeComponent } from './components/dashboard-home/dashboard-home.component';
import { AuthGuard } from 'src/app/core/auth/auth.guard';
import { ProfileComponent } from './components/profile/profile.component';
import { UserListComponent } from './components/user-list/user-list.component';
import { RoleGuard } from 'src/app/core/auth/role.guard';

const routes: Routes = [
  {
    path: '',
    component: DashboardHomeComponent,
    canActivate: [AuthGuard], // Protect the dashboard Home//
    children: [
      {
        path: 'profile',
        component: ProfileComponent,
        canActivate: [AuthGuard],
      },
      {
        path: 'users',
        component: UserListComponent,
        canActivate: [AuthGuard, RoleGuard],
        data: { roles: ['Admin', 'Auditor'] }, // It means only Admin and Auditor can view user list//
      },
      {
        path: '',
        redirectTo: 'profile',
        pathMatch: 'full',
      }, // This is Default dashboard route //
    ],
  },
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DashboardRoutingModule {}
