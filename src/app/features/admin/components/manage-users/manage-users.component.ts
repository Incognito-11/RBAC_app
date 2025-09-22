import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { User } from 'src/app/core/auth/user.model';
import { ApiService } from 'src/app/core/services/api.service';

@Component({
  selector: 'app-manage-users',
  templateUrl: './manage-users.component.html',
  styleUrls: ['./manage-users.component.css'],
})
export class ManageUsersComponent implements OnInit {
  users: User[] = [];
  filteredUser: User[] = [];
  loading = false;
  errorMessage: string | null = null;
  successMessage: string | null = null;
  searchTerm: string = '';

  userForm!: FormGroup;
  isEditMode: boolean = false;
  selectedUserId: number | null = null;

  constructor(private apiService: ApiService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.fetchUsers();
    this.initUserForm();
  }

  initUserForm(): void {
    this.userForm = this.fb.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      role: ['User', Validators.required],
      password: [''],
    });
  }

  fetchUsers(): void {
    this.loading = true;
    this.errorMessage = null;

    this.apiService.get<User[]>('users').subscribe({
      next: (data) => {
        this.users = data;
        this.applyFilter();
        this.loading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.errorMessage = error.message;
        this.loading = false;
      },
    });
  }

  applyFilter(): void {
    const term = this.searchTerm.toLowerCase().trim();
    this.filteredUser = this.users.filter(
      (user) =>
        user.username.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term) ||
        user.role.toLowerCase().includes(term)
    );
  }

  editUser(user: User): void {
    this.isEditMode = true;
    this.selectedUserId = user.id;

    this.userForm.patchValue({
      username: user.username,
      email: user.email,
      role: user.role,
      password: '',
    });

    // Make password optional in edit mode
    this.userForm.get('password')?.clearValidators();
    this.userForm.get('password')?.updateValueAndValidity();
  }

  addUser(): void {
    this.isEditMode = false;
    this.selectedUserId = null;
    this.userForm.reset({ role: 'User' });

    // Make password required in add mode
    this.userForm
      .get('password')
      ?.setValidators([Validators.required, Validators.minLength(6)]);
    this.userForm.get('password')?.updateValueAndValidity();
  }

  submitUserForm(): void {
    this.errorMessage = null;
    this.successMessage = null;
    this.loading = true;

    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      this.loading = false;
      this.errorMessage = 'Please correct the form errors.';
      return;
    }

    const userData = this.userForm.value;

    if (this.isEditMode && this.selectedUserId !== null) {
      // Edit existing user
      const updatedUser: User = {
        ...userData,
        id: this.selectedUserId,
      };

      this.apiService
        .put<User>(`users/${this.selectedUserId}`, updatedUser)
        .subscribe({
          next: () => {
            this.successMessage = 'User updated successfully!';
            this.fetchUsers();
            this.resetForm();
          },
          error: (error: HttpErrorResponse) => {
            this.errorMessage = error.message;
            this.loading = false;
          },
        });
    } else {
      // Add new user
      const newUser: User = {
        ...userData,
        id: Math.floor(Math.random() * 10000) + 1000,
        token: `fake-jwt-token-${Math.random().toString(36).substring(7)}`,
      };

      this.apiService.post<User>('users', newUser).subscribe({
        next: () => {
          this.successMessage = 'User added successfully!';
          this.fetchUsers();
          this.resetForm();
        },
        error: (error: HttpErrorResponse) => {
          this.errorMessage = error.message;
          this.loading = false;
        },
      });
    }
  }

  deleteUser(userId: number): void {
    if (
      confirm(
        'Are you sure you want to delete this user? This action cannot be undone.'
      )
    ) {
      this.loading = true;
      this.errorMessage = null;
      this.successMessage = null;

      this.apiService.delete(`users/${userId}`).subscribe({
        next: () => {
          this.successMessage = 'User deleted successfully!';
          this.fetchUsers();
          this.resetForm();
        },
        error: (error: HttpErrorResponse) => {
          this.errorMessage = error.message;
          this.loading = false;
        },
      });
    }
  }

  resetForm(): void {
    this.userForm.reset({ role: 'User' });
    this.isEditMode = false;
    this.selectedUserId = null;
    this.loading = false;

    // Restore password validator for new users
    this.userForm
      .get('password')
      ?.setValidators([Validators.required, Validators.minLength(6)]);
    this.userForm.get('password')?.updateValueAndValidity();
  }
}
