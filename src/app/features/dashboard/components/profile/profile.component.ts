import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/core/auth/auth.service';
import { User } from 'src/app/core/auth/user.model';
import { ApiService } from 'src/app/core/services/api.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css'],
})
export class ProfileComponent implements OnInit {
  currentUser: User | null = null;
  loading = false;
  errorMessage: string | null = null;
  successMessage: string | null = null;

  constructor(
    private authService: AuthService,
    private apiService: ApiService
  ) {}

  ngOnInit(): void {
    this.authService.currentUser.subscribe((user) => {
      this.currentUser = user;
    });
  }
  fetchUserProfile(): void {
    if (this.currentUser) {
      this.loading = true;
      this.apiService.get<User>(`users/${this.currentUser.id}`).subscribe({
        next: (userProfile) => {
          this.currentUser = userProfile; // Update with full profile data;
          this.loading = false;
        },
        error: (error: HttpErrorResponse) => {
          this.errorMessage = error.message;
          this.loading = false;
        },
      });
    }
  }
  /* Example of a simple profile update(e.g. updating email) */
  updateProfile(): void {
    if (this.currentUser) {
      this.loading = true;
      this.errorMessage = null;
      this.successMessage = null;
      /* Simulate an update. In a real app, you'd have a form and send specific fields. */
      const updateData = {
        email: this.currentUser?.email,
      };
      this.apiService
        .put<User>(`users/${this.currentUser.id}`, this.currentUser)
        .subscribe({
          next: (response) => {
            this.successMessage = 'Profile Updated Successfully..!';
            this.loading = false;
          },
          error: (error: HttpErrorResponse) => {
            this.errorMessage = error.message;
            this.loading = false;
          },
        });
    }
  }
}
