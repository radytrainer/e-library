
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const LoginPage: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
    navigate('/dashboard');
  };

  return (
    <div className="w-full min-h-screen flex flex-col md:flex-row overflow-hidden bg-background-light dark:bg-background-dark">
      <section className="relative hidden md:flex md:w-1/2 lg:w-3/5 items-center justify-center p-12 overflow-hidden bg-primary">
        <img className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-30" src="https://picsum.photos/1200/1200?grayscale" alt="Library" />
        <div className="relative z-10 text-white max-w-lg">
          <div className="mb-8 flex items-center space-x-3">
            <div className="bg-white p-2 rounded-xl">
              <span className="material-icons-round text-primary text-4xl">menu_book</span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight">គម្ពី-ELibrary</h1>
          </div>
          <h2 className="text-5xl font-extrabold leading-tight mb-6">Gateway to Infinite Knowledge</h2>
          <p className="text-xl text-blue-100 font-light leading-relaxed">Access thousands of digital books and research papers from anywhere in the world.</p>
        </div>
      </section>

      <section className="w-full md:w-1/2 lg:w-2/5 flex flex-col justify-center px-8 md:px-16 lg:px-24 bg-white dark:bg-background-dark py-12">
        <div className="max-w-md w-full mx-auto">
          <header className="mb-10 text-center md:text-left">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Welcome Back</h2>
            <p className="text-slate-500 dark:text-slate-400">Please sign in to access your digital library.</p>
          </header>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email or Username</label>
              <div className="relative">
                <span className="material-icons-round absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl">person_outline</span>
                <input required className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-border-dark rounded-lg focus:ring-2 focus:ring-primary outline-none dark:text-white" placeholder="e.g. read_enthusiast" type="text" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Password</label>
              <div className="relative">
                <span className="material-icons-round absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl">lock_open</span>
                <input required className="w-full pl-10 pr-12 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-border-dark rounded-lg focus:ring-2 focus:ring-primary outline-none dark:text-white" placeholder="••••••••" type="password" />
              </div>
            </div>
            <button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 px-6 rounded-lg shadow-lg shadow-primary/20 transition-all">
              Sign In
            </button>
          </form>

          <div className="relative my-10">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200 dark:border-border-dark"></div>
            </div>
            <div className="relative flex justify-center text-sm uppercase">
              <span className="px-2 bg-white dark:bg-background-dark text-slate-500 font-medium">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button type="button" onClick={handleLogin} className="flex items-center justify-center space-x-2 py-3 px-4 border border-slate-200 dark:border-border-dark rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <span className="text-sm font-semibold dark:text-slate-300">Google</span>
            </button>
            <button type="button" onClick={handleLogin} className="flex items-center justify-center space-x-2 py-3 px-4 border border-slate-200 dark:border-border-dark rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <span className="text-sm font-semibold dark:text-slate-300">Facebook</span>
            </button>
          </div>
          
          <div className="mt-8 text-center">
            <Link to="/" className="text-sm text-primary hover:underline font-medium flex items-center justify-center gap-1">
              <span className="material-icons-round text-sm">arrow_back</span>
              Back to Browse
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LoginPage;
