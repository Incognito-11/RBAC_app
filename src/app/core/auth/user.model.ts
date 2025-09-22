export interface User {
  id: number;
  username: string;
  password: string;
  email: string;
  role: 'Admin' | 'User' | 'Auditor';
  token?: string; // JWT token
}
