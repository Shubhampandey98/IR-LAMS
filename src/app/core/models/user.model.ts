export interface LoginRequest {
  loginId: string;
  password: string;
  captcha: string;
}

export interface AuthenticatedUser {
  loginId: string;
  displayName: string;
  role: string;
}

export interface AuthResponse {
  token: string;
  expiresIn: number;
  user: AuthenticatedUser;
}
