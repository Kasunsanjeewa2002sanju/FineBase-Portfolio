import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Provider } from 'react-redux';
import { AnimatePresence, motion } from 'framer-motion';
import store from './redux/store';
import NavigationBar from './components/NavigationBar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import useReduxRouterSync from './hooks/useReduxRouterSync';

// Lazy load pages
const Home = lazy(() => import('./pages/Home.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const Services = lazy(() => import('./pages/Services.jsx'));
const Clients = lazy(() => import('./pages/Clients.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

const PageWrapper = ({ children }) => {
  useReduxRouterSync();
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
        style={{ minHeight: 'calc(100vh - var(--nav-height))' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

const LoadingFallback = () => (
  <div style={{ 
    height: '100vh', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center',
    background: 'var(--bg-main)'
  }}>
    <div className="spinner" style={{
      width: '40px',
      height: '40px',
      border: '4px solid var(--accent)',
      borderTop: '4px solid var(--primary)',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    }} />
    <style dangerouslySetInnerHTML={{ __html: `
      @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
    `}} />
  </div>
);

function App() {
  return (
    <Provider store={store}>
      <Router>
        <NavigationBar />
        <Toast />
        <main>
          <Suspense fallback={<LoadingFallback />}>
            <PageWrapper>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/clients" element={<Clients />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </PageWrapper>
          </Suspense>
        </main>
        <Footer />
      </Router>
    </Provider>
  );
}

export default App;
