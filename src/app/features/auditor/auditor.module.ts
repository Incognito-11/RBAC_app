import { NgModule } from '@angular/core';
import { AuditorDashboardComponent } from './components/auditor-dashboard/auditor-dashboard.component';
import { CommonModule } from '@angular/common';
import { AuditorRoutingModule } from './auditor-routing.module';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { ViewLogsComponent } from './components/view-logs/view-logs.component';

@NgModule({
  declarations: [AuditorDashboardComponent,ViewLogsComponent],
  imports: [CommonModule, AuditorRoutingModule, FormsModule, SharedModule],
})
export class AuditorModule {}
