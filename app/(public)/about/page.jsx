// app/(public)/about/page.jsx
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="container py-5">
      <h1 className="text-center mb-4">O Projekcie</h1>
      
      <div className="row">
        <div className="col-md-8 mx-auto">
          
          {/* Opis projektu */}
          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <h5 className="card-title">Komponent Planszy Scrabble</h5>
              <p className="card-text">
                Projekt wykonany w ramach kursu <strong>Frameworki Frontendowe</strong> 
                na WSEI w Krakowie.
              </p>
              <p className="card-text">
                Aplikacja umożliwia grę w Scrabble z automatycznym liczeniem punktów,
                zapisywaniem gier w bazie danych Firebase oraz pełnym systemem uwierzytelniania.
              </p>
            </div>
          </div>

          {/* Autor */}
          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <h5 className="card-title">Autor</h5>
              <p className="card-text">
                <strong>Imię i Nazwisko:</strong> [Kyrylo Zhulin]<br />
                <strong>Numer albumu:</strong> [15518]
              </p>
            </div>
          </div>

          {/* Technologie */}
          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <h5 className="card-title">Technologie</h5>
              <div className="d-flex flex-wrap gap-2">
                <span className="badge bg-primary">Next.js 14</span>
                <span className="badge bg-primary">React 18</span>
                <span className="badge bg-success">App Router</span>
                <span className="badge bg-success">React Bootstrap</span>
                <span className="badge bg-warning text-dark">Firebase Auth</span>
                <span className="badge bg-warning text-dark">Firestore</span>
                <span className="badge bg-info">Context API</span>
                <span className="badge bg-info">useReducer</span>
                <span className="badge bg-secondary">Custom Hooks</span>
                <span className="badge bg-secondary">Tailwind CSS</span>
              </div>
            </div>
          </div>

          {/* Funkcje */}
          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <h5 className="card-title">✅ Funkcje</h5>
              <ul>
                <li>Plansza Scrabble 15x15 z bonusami (TW, DW, TL, DL)</li>
                <li>Automatyczne liczenie punktów dla graczy</li>
                <li>Podświetlenie aktualnego ruchu</li>
                <li>Formularz dodawania własnych słów</li>
                <li>Historia ruchów z cofaniem</li>
                <li>Walidacja ruchów</li>
                <li>Zapis gier w Firestore Database</li>
                <li>Firebase Authentication (login/register)</li>
                <li>Protected routes (autoryzacja)</li>
                <li>Lista zapisanych gier</li>
                <li>Responsywny design</li>
                <li>Wdrożenie na Vercel</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
