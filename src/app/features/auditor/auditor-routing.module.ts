import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuditorDashboardComponent } from './components/auditor-dashboard/auditor-dashboard.component';
import { AuthGuard } from 'src/app/core/auth/auth.guard';
import { RoleGuard } from 'src/app/core/auth/role.guard';
import { ViewLogsComponent } from './components/view-logs/view-logs.component';

const routes: Routes = [
  {
    path: '',
    component: AuditorDashboardComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['Auditor'] }, // Only Auditor can access this module
    children: [
      {
        path: 'view-logs',
        component: ViewLogsComponent,
        canActivate: [AuthGuard, RoleGuard],
        data: { roles: ['Auditor'] },
      },
      {
        path: '',
        redirectTo: 'view-logs',
        pathMatch: 'full',
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AuditorRoutingModule {}
