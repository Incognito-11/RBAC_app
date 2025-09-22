import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from 'src/app/core/auth/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  loading = false;
  errorMessage: string | null = null;
  returnUrl: string | null = null;
  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loginForm=this.fb.group({
      username:['', Validators.required],
      password: ['', Validators.required]
    });
    this.returnUrl= this.route.snapshot.queryParams['returnUrl'] || '/dashboard';
  }

  get f(){
    return this.loginForm.controls;
  }
  onSubmit():void{
    this.errorMessage=null;
    this.loading=true;
    if(this.loginForm.invalid){
      this.loading=false;
      return;
    }
    const {username, password}= this.loginForm.value;
    this.authService.login(username,password).subscribe({
      next:(user)=>{
        console.log('Login successful:', user);
        this.router.navigateByUrl(this.returnUrl!); // Navigate to resultUrl or Dashboard
      },
      error:(error:HttpErrorResponse)=>{
        this.errorMessage=error.message; // Error message from interceptor/service
        this.loading=false;
        console.log('Login error:', error);
      },
      complete:()=> {
        this.loading=false;
      }
    })
  }
}
