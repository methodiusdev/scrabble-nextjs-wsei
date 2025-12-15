'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Container, Spinner } from 'react-bootstrap';
import { useAuth } from '@/app/lib/AuthContext';

export default function ProtectedLayout({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) {
      router.push(`/auth/signin?returnUrl=${pathname}`);
    }
  }, [user, loading, router, pathname]);

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" />
        <p className="mt-3">Ładowanie...</p>
      </Container>
    );
  }

  if (!user) {
    return null;
  }

  return children;
}
