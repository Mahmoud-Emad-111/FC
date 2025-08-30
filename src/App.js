import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { HelmetProvider } from 'react-helmet-async';
import { useState, useEffect } from 'react';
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
import NotFound from './Component/NotFound/NotFound';
import Loading from './Component/Loading/Loading';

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
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500); // Show loading for 1.5 seconds

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <div className="App">
      {loading && <Loading />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<SignIn />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/Profile" element={<Profile />} />
        <Route path="/Earn" element={<Earn />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/Cashout" element={<Cashout />} />
        <Route path="/my-offers" element={<MyOffers />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contest" element={<Contest />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/cookies" element={<Cookies />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}
export default App;
