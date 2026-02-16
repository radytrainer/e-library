
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import LandingPage from './screens/LandingPage';
import BookDetails from './screens/BookDetails';
import Dashboard from './screens/Dashboard';
import Reader from './screens/Reader';
import AuthorStudio from './screens/AuthorStudio';
import LoginPage from './screens/LoginPage';

const Navbar = ({ isLoggedIn, onLogout }: { isLoggedIn: boolean; onLogout: () => void }) => {
  const location = useLocation();
  const isReader = location.pathname.includes('/reader');
  const isLogin = location.pathname === '/login';

  if (isReader || isLogin) return null;

  return (
    <nav className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="material-icons-round text-white">auto_stories</span>
            </div>
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-400 hidden sm:block">
              គម្ពី-ELibrary
            </span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-sm font-medium hover:text-primary transition-colors">Browse</Link>
            <Link to="/dashboard" className="text-sm font-medium hover:text-primary transition-colors">My Library</Link>
            <Link to="/author-studio" className="text-sm font-medium hover:text-primary transition-colors">Author Studio</Link>
          </div>

          <div className="flex-1 max-w-md mx-4 sm:mx-8">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="material-icons-round text-slate-400 text-sm">search</span>
              </span>
              <input 
                className="block w-full pl-10 pr-3 py-2 border-none rounded-lg bg-primary/5 dark:bg-primary/10 focus:ring-2 focus:ring-primary text-sm placeholder-slate-500" 
                placeholder="Search knowledge..." 
                type="text" 
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            {isLoggedIn ? (
              <button 
                onClick={onLogout}
                className="text-sm font-medium px-4 py-2 hover:bg-red-500/10 text-red-500 rounded-lg transition-all flex items-center gap-1"
              >
                <span className="material-icons-round text-sm">logout</span>
                Sign Out
              </button>
            ) : (
              <Link to="/login" className="text-sm font-medium px-4 py-2 hover:bg-primary/10 rounded-lg transition-all">Sign In</Link>
            )}
            <button className="bg-primary hover:bg-primary/90 text-white text-sm font-medium px-6 py-2 rounded-lg shadow-lg shadow-primary/20 transition-all hidden sm:block">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

const Footer = () => {
  const location = useLocation();
  const isReader = location.pathname.includes('/reader');
  const isLogin = location.pathname === '/login';

  if (isReader || isLogin) return null;

  return (
    <footer className="bg-primary/5 pt-16 pb-8 border-t border-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 text-center md:text-left">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6 justify-center md:justify-start">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                <span className="material-icons-round text-white text-lg">auto_stories</span>
              </div>
              <span className="text-xl font-bold">គម្ពី-ELibrary</span>
            </div>
            <p className="text-sm text-slate-500 mb-6 italic">Empowering digital literacy worldwide.</p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Library</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><Link to="/" className="hover:text-primary transition-colors">All Books</Link></li>
              <li><Link to="/dashboard" className="hover:text-primary transition-colors">Categories</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Author</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><Link to="/author-studio" className="hover:text-primary transition-colors">Author Studio</Link></li>
              <li><Link to="/author-studio" className="hover:text-primary transition-colors">Publish Guide</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-primary/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500">© 2025 គម្ពី-ELibrary. Built with AI Intelligence.</p>
          <div className="flex gap-6 text-xs text-slate-500">
            <span className="flex items-center gap-1"><span className="material-icons-round text-[10px]">public</span> English (US)</span>
            <span className="flex items-center gap-1 hover:text-primary cursor-pointer transition-colors">System Status: Online</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogout = () => {
    setIsLoggedIn(false);
    window.location.hash = '#/';
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col overflow-x-hidden">
        <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/book/:id" element={<BookDetails />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/reader/:id" element={<Reader />} />
            <Route path="/author-studio" element={<AuthorStudio />} />
            <Route path="/login" element={<LoginPage onLogin={() => setIsLoggedIn(true)} />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
