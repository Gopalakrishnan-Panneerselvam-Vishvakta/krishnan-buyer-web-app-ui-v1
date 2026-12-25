export interface CustomerView {
  id: string;
  displayName: string;
  email: string;
}

export interface SessionInfoView {
  expiresAt: string;
  authenticationLevel: string;
}

export interface SessionResponse {
  authenticated: boolean;
  customer: CustomerView | null;
  session: SessionInfoView | null;
  csrfToken?: string | null;
}
