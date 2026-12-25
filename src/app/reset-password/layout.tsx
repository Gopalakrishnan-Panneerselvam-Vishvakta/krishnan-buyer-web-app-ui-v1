import { AuthShell } from '@/features/auth/components/AuthShell';

export default function ResetPasswordLayout({ children }: { children: React.ReactNode }) {
  return <AuthShell>{children}</AuthShell>;
}
