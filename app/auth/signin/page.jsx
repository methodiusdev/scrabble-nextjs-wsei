'use client';

import { useState } from 'react';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/app/lib/firebase';
import { useAuth } from '@/app/lib/AuthContext';

export default function SignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const router = useRouter();
  const { user } = useAuth();
  
  // if (user) {
  //   router.push('/scrabble');
  //   return null;
  // }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    console.log('📧 Próba logowania:', email);
    
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push('/scrabble');
    } catch (error) {
      if (error.code === 'auth/invalid-credential') {
        setError('Nieprawidłowy email lub hasło');
      } else if (error.code === 'auth/user-not-found') {
        setError('Użytkownik nie istnieje');
      } else if (error.code === 'auth/wrong-password') {
        setError('Nieprawidłowe hasło');
      } else {
        setError('Błąd logowania: ' + error.message);
      }
    } finally {
        setLoading(false);
      }
  };

  return (
    <Container className="py-5">
      <Card className="mx-auto" style={{ maxWidth: '500px' }}>
        <Card.Body>
          <h2 className="text-center mb-4">Logowanie</h2>
          
          {error && <Alert variant="danger">{error}</Alert>}
          
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="twoj@email.com"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Hasło</Form.Label>
              <Form.Control
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                minLength={6}
              />
            </Form.Group>

            <Button 
              type="submit" 
              variant="primary" 
              className="w-100"
              disabled={loading}
            >
              {loading ? 'Logowanie...' : 'Zaloguj się'}
            </Button>
          </Form>

          <div className="text-center mt-3">
            <p className="text-muted">
              Nie masz konta? <Link href="/auth/register">Zarejestruj się</Link>
            </p>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}
