
export interface LoginRequest {
  userName: string;
  password: string;
}

export interface RegisterRequest {
  userName: string;
  email: string;
  firstName: string;
  lastName: string;
  birthDate: string;
  password: string;
}

export interface AuthResponse {
  userName: string;
  role: string;
  tokenType: string;
}
