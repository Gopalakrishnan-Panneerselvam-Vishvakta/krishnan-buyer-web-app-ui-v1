export interface LoginRequest {
  returnUrl?: string;
}

export interface LoginResponse {
  redirectUrl: string;
}

export interface PasswordRegisterRequest {
  displayName: string;
  email: string;
  password: string;
  phone?: string;
}

export interface PasswordLoginRequest {
  email: string;
  password: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  newPassword: string;
}

export interface PasswordAuthResponse {
  authenticated: boolean;
  customerId: string;
  displayName: string;
  email: string;
  redirectUrl: string;
}
