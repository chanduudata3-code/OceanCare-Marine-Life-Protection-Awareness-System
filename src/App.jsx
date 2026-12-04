import { Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import MarineLife from './pages/MarineLife.jsx';
import OceanScience from './pages/OceanScience.jsx';
import Threats from './pages/Threats.jsx';
import TakeAction from './pages/TakeAction.jsx';
import Quiz from './pages/Quiz.jsx';
import { SignIn, SignUp } from './pages/Auth.jsx';

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/marine-life" element={<MarineLife />} />
          <Route path="/ocean-science" element={<OceanScience />} />
          <Route path="/threats" element={<Threats />} />
          <Route path="/take-action" element={<TakeAction />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/login" element={<SignIn />} />
          <Route path="/sign-in" element={<SignIn />} />
          <Route path="/sign-up" element={<SignUp />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
