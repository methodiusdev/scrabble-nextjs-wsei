'use client';

import { Container, Navbar as BSNavbar, Nav, Button } from 'react-bootstrap';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { auth } from '@/app/lib/firebase';
import { useAuth } from '@/app/lib/AuthContext';

export default function Navbar() {
  const { user } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      router.push('/');
    } catch (error) {
      console.error('Błąd wylogowania:', error);
    }
  };

  const isActive = (path) => pathname === path;

  return (
    <BSNavbar bg="dark" variant="dark" expand="lg" className="mb-4">
      <Container>
        <BSNavbar.Brand as={Link} href="/">
           Scrabble WSEI
        </BSNavbar.Brand>
        <BSNavbar.Toggle />
        <BSNavbar.Collapse>
          <Nav className="me-auto">
            <Nav.Link 
              as={Link} 
              href="/"
              active={isActive('/')}
            >
              Home
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              href="/scrabble"
              active={isActive('/scrabble')}
            >
              Scrabble
            </Nav.Link>
            {user && (
              <Nav.Link 
                as={Link} 
                href="/saved-games"
                active={isActive('/saved-games')}
              >
                Moje Gry
              </Nav.Link>
            )}
            <Nav.Link 
              as={Link} 
              href="/about"
              active={isActive('/about')}
            >
              O Projekcie
            </Nav.Link>
          </Nav>
          
          <Nav>
            {user ? (
              <>
                <BSNavbar.Text className="me-3">
                   {user.displayName || user.email}
                </BSNavbar.Text>
                <Button 
                  variant="outline-light" 
                  size="sm"
                  onClick={handleSignOut}
                >
                  Wyloguj
                </Button>
              </>
            ) : (
              <>
                <Nav.Link as={Link} href="/auth/signin">
                  Zaloguj
                </Nav.Link>
                <Nav.Link as={Link} href="/auth/register">
                  Zarejestruj
                </Nav.Link>
              </>
            )}
          </Nav>
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  );
}
