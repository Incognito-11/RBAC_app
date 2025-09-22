import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AdminDashboardComponent } from "./components/admin-dashboard/admin-dashboard.component";
import { AuthGuard } from "src/app/core/auth/auth.guard";
import { RoleGuard } from "src/app/core/auth/role.guard";
import { ManageUsersComponent } from "./components/manage-users/manage-users.component";
const routes:Routes=[
  {path: '', component:AdminDashboardComponent, canActivate:[AuthGuard,RoleGuard],data:{roles:['admin']}, //Only Admin can access this module
  children:[
    {
      path:'manage-users',
      component:ManageUsersComponent,
      canActivate:[AuthGuard,RoleGuard],
      data:{roles:['Admin']}
    },
    // Default Admin Route
    {
      path:'', redirectTo:'manage-users',
      pathMatch:'full'
    }
  ]
  
  
}
 
  
]
@NgModule({
  imports:[RouterModule.forChild(routes)],
  exports:[RouterModule]
})
export class AdminRoutingModule{}