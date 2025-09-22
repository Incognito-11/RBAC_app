import { Component } from '@angular/core';
import { User } from './core/auth/user.model';
import { AuthService } from './core/auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'RBACApp';
  currentUser:User| null=null;
  constructor(private authService:AuthService, private router:Router){
    this.authService.currentUser.subscribe(
      user=>{
        this.currentUser=user;
      });
  }
  logout():void{
    this.authService.logout();
  }
}
