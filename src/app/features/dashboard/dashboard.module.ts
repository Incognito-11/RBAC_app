import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';

import { DashboardHomeComponent } from './components/dashboard-home/dashboard-home.component';
import { UserListComponent } from './components/user-list/user-list.component';
import { ProfileComponent } from './components/profile/profile.component';
@NgModule({
  declarations: [DashboardHomeComponent, UserListComponent, ProfileComponent],
  imports: [CommonModule, SharedModule, DashboardRoutingModule, FormsModule],
})
export class DashboardModule {}
