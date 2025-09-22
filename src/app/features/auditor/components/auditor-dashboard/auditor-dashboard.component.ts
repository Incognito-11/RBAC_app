import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/core/auth/auth.service';
import { User } from 'src/app/core/auth/user.model';

@Component({
  selector: 'app-auditor-dashboard',
  templateUrl: './auditor-dashboard.component.html',
  styleUrls: ['./auditor-dashboard.component.css'],
})
export class AuditorDashboardComponent implements OnInit {
  currentUser: User | null = null;

  constructor(private authService:AuthService) {}

  ngOnInit():void {
    this.authService.currentUser.subscribe((user)=>{
      this.currentUser=user;
    });
  }
}
