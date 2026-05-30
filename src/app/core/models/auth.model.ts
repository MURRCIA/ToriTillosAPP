export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface UserSession {
  token: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
}

export interface StoredUser extends RegisterRequest {
  id: string;
  createdAt: string;
}
