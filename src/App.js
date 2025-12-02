import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { HelmetProvider } from 'react-helmet-async';
import { useState, useEffect, useSyncExternalStore } from 'react';
import { loadingManager } from './utils/loadingManager';
import Home from './Component/Home/Home';
import SignIn from './Component/SignIn/SignIn';
import Profile from './Component/Profile/Profile';
import Earn from './Component/Earn/Earn';
import Offers from './Component/Offers/Offers';
import Cashout from './Component/Cashout/Cashout';
import MyOffers from './Component/MyOffers/MyOffers';
import FAQ from './Component/FAQ/FAQ';
import Contest from './Component/Contest/Contest';
import AboutUs from './Component/AboutUs/AboutUs';
import Contact from './Component/Contact/Contact';
import Terms from './Component/Terms/Terms';
import Privacy from './Component/Privacy/Privacy';
import Cookies from './Component/Cookies/Cookies';
import Bonuses from './Component/Bonuses/Bonuses';
import NotFound from './Component/NotFound/NotFound';
import Loading from './Component/Loading/Loading';
import Leaderboard from './Component/Leaderboard/Leaderboard';
import AlertModal from './Component/Modal/AlertModal';
import { setGlobalModalHandler } from './Component/https';

function HomeWrapper() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/Earn" replace />;
  }

  return <Home />;
}
function App() {
  return (
    <HelmetProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </AuthProvider>
    </HelmetProvider>
  );
}

function AppContent() {
  // حفظ invite_code من URL في localStorage عند أول تحميل
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const inviteParam = urlParams.get('invite');
    if (inviteParam) {
      // إذا كان inviteParam رابط كامل (https://api.dumbucks.com/invite/XXXX)
      let code = '';
      try {
        const url = new URL(inviteParam);
        const parts = url.pathname.split('/');
        code = parts[parts.length - 1];
      } catch {
        // إذا لم يكن رابط كامل، اعتبره كود مباشر
        code = inviteParam;
      }
      if (code) {
        localStorage.setItem('invite_code', code);
      }
    }
  }, []);
  const loading = useSyncExternalStore(loadingManager.subscribe, loadingManager.isVisible);
  const [online, setOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true);
  const location = useLocation();
  const [modal, setModal] = useState({ isOpen: false, type: null, title: '', message: '', onClose: null });

  useEffect(() => {
    // Show loader on route change
    loadingManager.show();
    // Hide after a short delay to allow content to start rendering
    const timer = setTimeout(() => loadingManager.hide(), 500); // Adjust delay as needed
    return () => clearTimeout(timer);
  }, [location.pathname]);

  // Hide initial loader after the app mounts
  useEffect(() => {
    loadingManager.hide();
  }, []);

  // Listen to network changes
  useEffect(() => {
    const goOnline = () => setOnline(true);
    const goOffline = () => setOnline(false);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  // Register global modal handler for https
  useEffect(() => {
    setGlobalModalHandler((opts) => {
      setModal({
        isOpen: true,
        type: opts.type || 'info',
        title: opts.title || '',
        message: opts.message || '',
        onClose: () => {
          setModal((m) => ({ ...m, isOpen: false }));
          if (typeof opts.onClose === 'function') opts.onClose();
        }
      });
    });
  }, []);

  return (
    <div className="App">
      <AlertModal
        isOpen={modal.isOpen}
        type={modal.type}
        title={modal.title}
        message={modal.message}
        onClose={modal.onClose}
      />
      {loading && <Loading />}
      {!online && (
        <div className="offline-overlay" role="alert" aria-live="assertive">
          <div className="offline-card">
            <h2 className="offline-title">Network connection error.</h2>
            <p className="offline-message">
              This app requires a network connection; it cannot be used offline. Please check your connection.
            </p>
            <button className="offline-reload" onClick={() => window.location.reload()}>
              Reload
            </button>
          </div>
        </div>
      )}
      <Routes>
        <Route path="/ref/:id" element={<HomeWrapper />} />
        <Route path="/" element={<HomeWrapper />} />
        <Route path="/signup" element={<SignIn />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/Profile" element={<Profile />} />
        <Route path="/Earn" element={<Earn />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/Cashout" element={<Cashout />} />
        <Route path="/my-offers" element={<MyOffers />} />
        <Route path="/bonuses" element={<Bonuses />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contest" element={<Contest />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/cookies" element={<Cookies />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}
export default App;
