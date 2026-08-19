import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Catalogue } from './pages/Catalogue';
import { ProductDetails } from './pages/ProductDetails';
import { RecommendationWizard } from './pages/RecommendationWizard';
import { Login } from './pages/admin/Login';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { initDb } from './services/storeDb';

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    // Make sure local storage is initialized
    initDb();

    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
      window.scrollTo(0, 0);
    };

    // Custom event listener for custom navigation pushes
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('pushstate_changed', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('pushstate_changed', handlePopState);
    };
  }, []);

  const navigate = (path: string) => {
    window.history.pushState(null, '', path);
    window.dispatchEvent(new Event('pushstate_changed'));
    setCurrentPath(window.location.pathname);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    const path = currentPath;

    if (path === '/') {
      return <Home navigate={navigate} />;
    }
    if (path === '/catalogue') {
      return <Catalogue navigate={navigate} />;
    }
    if (path.startsWith('/product/')) {
      return <ProductDetails currentPath={currentPath} navigate={navigate} />;
    }
    if (path === '/recommend') {
      return <RecommendationWizard navigate={navigate} />;
    }
    if (path === '/admin/login') {
      return <Login navigate={navigate} />;
    }
    if (path === '/admin') {
      return <AdminDashboard navigate={navigate} />;
    }

    // Default Fallback
    return <Home navigate={navigate} />;
  };

  const isAdminRoute = currentPath.startsWith('/admin');

  return (
    <div className="flex flex-col min-h-screen bg-brand-black">
      {isAdminRoute ? (
        <div className="flex-1">{renderPage()}</div>
      ) : (
        <>
          <Navbar currentPath={currentPath} navigate={navigate} />
          <div className="flex-grow">{renderPage()}</div>
          <Footer navigate={navigate} />
        </>
      )}
    </div>
  );
}

export default App;
