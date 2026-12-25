import { AuthShell } from '@/features/auth/components/AuthShell';

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <AuthShell>{children}</AuthShell>;
}
