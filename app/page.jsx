// app/page.jsx
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="container py-5">
      <div className="text-center">
        <h1 className="display-4 mb-4">Witaj w Scrabble WSEI!</h1>
        
        {/* Card z czystym HTML */}
        <div className="card mx-auto mb-4" style={{ maxWidth: '600px' }}>
          <div className="card-body">
            <h5 className="card-title">Komponent Planszy Scrabble</h5>
            <p className="card-text">
              Projekt wykorzystujący Next.js, Firebase Authentication, 
              Firestore Database, Context API, useReducer i custom hooks.
            </p>
            <div className="d-flex gap-2 justify-content-center">
              <Link href="/scrabble" className="btn btn-primary">
                Graj w Scrabble
              </Link>
              <Link href="/about" className="btn btn-outline-primary">
                O Projekcie
              </Link>
            </div>
          </div>
        </div>

        {/* Feature cards */}
        <div className="row g-3 mt-4">
          <div className="col-md-4">
            <div className="card h-100">
              <div className="card-body">
                <h5>Bezpieczne</h5>
                <p className="text-muted">
                  Firebase Authentication z autoryzacją
                </p>
              </div>
            </div>
          </div>
          
          <div className="col-md-4">
            <div className="card h-100">
              <div className="card-body">
                <h5>Zapis w chmurze</h5>
                <p className="text-muted">
                  Firestore Database - gry zapisane na zawsze
                </p>
              </div>
            </div>
          </div>
          
          <div className="col-md-4">
            <div className="card h-100">
              <div className="card-body">
                <h5>Responsywne</h5>
                <p className="text-muted">
                  Działa na komputerze, tablecie i telefonie
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
