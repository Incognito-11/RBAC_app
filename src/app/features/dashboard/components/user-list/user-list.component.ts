import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { User } from 'src/app/core/auth/user.model';
import { ApiService } from 'src/app/core/services/api.service';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css'],
})
export class UserListComponent implements OnInit {
  users: User[] = [];
  filteredUsers: User[] = [];
  loading = false;
  errorMessage: string | null = null;
  searchTerm: string = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loading = true;
    this.errorMessage = null;
    this.apiService.get<User[]>('users').subscribe({
      next: (data) => {
        this.users = data;
        this.applyFilter(); // Apply filter Initially//
        this.loading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage = error.message;
        this.loading = false;
      },
    });
  }
  applyFilter(): void {
    if (!this.searchTerm) {
      this.filteredUsers = [...this.users];
    } else {
      const term = this.searchTerm.toLocaleLowerCase();
      this.filteredUsers = this.users.filter(
        (user) =>
          user.username?.toLowerCase().includes(term) ||
          user.email?.toLowerCase().includes(term) ||
          user.role?.toLocaleLowerCase().includes(term)
      );
    }
  }
  /* Example of a delete user function(Admin role only) */
  deleteUser(userId: number): void {
    if (confirm('Are you sure you want to delete this user..?')) {
      this.loading = true;
      this.errorMessage = null;
      this.apiService.delete(`users/${userId}`).subscribe({
        next: () => {
          this.users = this.users.filter((user) => user.id !== userId);
          this.applyFilter(); // Re-apply filter after deletion.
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
