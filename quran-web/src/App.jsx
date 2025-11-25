import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthProvider';
import { BottomNavbar } from './components/BottomNavbar';
// import { ProtectedRoute } from './components/ProtectedRoute';
import { HomePage } from './pages/HomePage';
import { QuranPage } from './pages/QuranPage';
import { QuranDetailPage } from './pages/QuranDetailPage';
import { SejarahPage } from './pages/SejarahPage';
import { ProfilPage } from './pages/ProfilPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { AboutPage } from './pages/AboutPage';
import './App.css'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen pb-20">
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/quran" element={<QuranPage />} />
              <Route path="/quran/:id" element={<QuranDetailPage />} />
              <Route path="/sejarah" element={<SejarahPage />} />
              <Route path="/profil" element={<ProfilPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <BottomNavbar />
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App
