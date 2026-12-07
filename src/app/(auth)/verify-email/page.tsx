import type { Metadata } from 'next';
import { AuthForm } from '@/components/auth/AuthForm';
export const metadata: Metadata = { title: 'Verify email' };
export default function VerifyEmailPage() {
  return <AuthForm mode="verify" />;
}
