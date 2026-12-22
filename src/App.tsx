import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CommunityBuddy } from './components/CommunityBuddy';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { LearnPage } from './pages/LearnPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { EventsPage } from './pages/EventsPage';
import { TeamPage } from './pages/TeamPage';
import { JoinPage } from './pages/JoinPage';
import { KotlinBirdPage } from './pages/KotlinBirdPage';
import { FlappyKotlinPage } from './pages/FlappyKotlinPage';
import { NotFoundPage } from './pages/NotFoundPage';

// Scroll to top helper on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('enter');
          observer.unobserve(entry.target);
        }
      });
    }, {rootMargin: '0px 0px -5%'});
    document.querySelectorAll('.home-sections > section, .interior > div > *, .signature, .closing-card')
      .forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}

function Site() {
  const { pathname } = useLocation();
  return (
    <>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#f9f9f5] text-[#222324] transition-colors duration-200">
        <Navbar />
        <main className={pathname === '/' ? 'flex-1' : 'flex-1 interior'}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/learn" element={<LearnPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/join" element={<JoinPage />} />
            <Route path="/kotlin-bird" element={<KotlinBirdPage />} />
            <Route path="/flappy-kotlin" element={<FlappyKotlinPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        {!['/flappy-kotlin', '/kotlin-bird'].includes(pathname) && <CommunityBuddy />}
      </div>
    </>
  );
};

export const App = () => <BrowserRouter><Site /></BrowserRouter>;
