
import React from 'react';
import { Link } from 'react-router-dom';
import { FEATURED_BOOKS } from '../constants';

const LandingPage: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
                <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                Featured This Week
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                The Future of <span className="text-primary italic">Intelligence</span>
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl">
                Dive into the most comprehensive collection of digital knowledge. From timeless classics to cutting-edge technology, explore គម្ពី-ELibrary's vast archives.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/reader/1" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 shadow-xl shadow-primary/30 transform hover:-translate-y-1 transition-all">
                  <span className="material-icons-round">play_arrow</span>
                  Start Reading
                </Link>
                <Link to="/book/1" className="border border-primary/30 hover:bg-primary/5 dark:text-white px-8 py-4 rounded-xl font-bold transition-all">
                  View Details
                </Link>
              </div>
              <div className="flex items-center gap-6 pt-4">
                <div className="flex -space-x-3">
                  <img className="w-10 h-10 rounded-full border-2 border-background-dark" src="https://picsum.photos/100/100?random=1" alt="U1" />
                  <img className="w-10 h-10 rounded-full border-2 border-background-dark" src="https://picsum.photos/100/100?random=2" alt="U2" />
                  <img className="w-10 h-10 rounded-full border-2 border-background-dark" src="https://picsum.photos/100/100?random=3" alt="U3" />
                  <div className="w-10 h-10 rounded-full border-2 border-background-dark bg-primary flex items-center justify-center text-xs font-bold text-white">
                    +12k
                  </div>
                </div>
                <span className="text-sm text-slate-500 font-medium">Active readers exploring right now</span>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500 group max-w-md mx-auto">
                <img className="w-full aspect-[3/4] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAByxuNQ4rC9iCcRQBUQWJXykjFoA-A5iPNiEYfztGmf4tfBM0bn_7OTYhyT6hiQneqPrSzPm9HFn6hwQyYkyy8BaWyC8bOk3M944WETFGfzLYwqMWm3pzPakMuJ3cDbQ2Q9wmyM9fMjI_BlGbT8bF2MjujI2kwdyX-sqpDx7mBdq6-dLjSIIlGMHEkSoiOieWOycs_iqWbNcgf0DtZqefNFaDxg2BbRAMOReLKA8MbW9yEZay2MAsJtsnkpE8DNoTNeQW3glSY0HxE" alt="Cover" />
              </div>
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/20 blur-3xl rounded-full -z-0"></div>
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-500/10 blur-3xl rounded-full -z-0"></div>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-12 bg-primary/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <div className="w-1 bg-primary h-8 rounded-full"></div>
              <h2 className="text-2xl font-bold dark:text-white">New Arrivals</h2>
            </div>
            <a className="text-primary font-semibold text-sm hover:underline flex items-center gap-1" href="#">
              View All <span className="material-icons-round className-sm">arrow_forward</span>
            </a>
          </div>
          <div className="flex overflow-x-auto gap-6 pb-8 hide-scrollbar">
            {FEATURED_BOOKS.map(book => (
              <Link to={`/book/${book.id}`} key={book.id} className="flex-none w-48 group cursor-pointer">
                <div className="relative aspect-[2/3] rounded-lg overflow-hidden mb-4 shadow-lg group-hover:shadow-primary/20 transition-all">
                  <img className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" src={book.coverUrl} alt={book.title} />
                  <div className="absolute top-2 right-2 p-2 bg-background-dark/60 backdrop-blur-md rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-primary">
                    <span className="material-icons-round text-sm">bookmark_border</span>
                  </div>
                </div>
                <h3 className="font-bold text-sm truncate group-hover:text-primary transition-colors dark:text-white">{book.title}</h3>
                <p className="text-xs text-slate-500 mb-2">{book.author}</p>
                <div className="flex items-center gap-1">
                  <span className="material-icons-round text-yellow-500 text-xs">star</span>
                  <span className="text-[10px] font-bold dark:text-white">{book.rating}</span>
                  <span className="text-[10px] text-slate-500">({book.reviewsCount / 1000}k)</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-primary rounded-3xl p-12 overflow-hidden shadow-2xl">
            <div className="relative z-10 max-w-2xl text-white">
              <h2 className="text-4xl font-bold mb-6">Build Your Digital Library Today</h2>
              <p className="text-white/80 text-lg mb-10">
                Join thousands of students, researchers, and book lovers. Access millions of titles from anywhere in the world.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/login" className="bg-white text-primary hover:bg-slate-100 px-8 py-3 rounded-xl font-bold transition-all">Create Free Account</Link>
                <button className="bg-primary/20 backdrop-blur-sm border border-white/30 text-white hover:bg-primary/30 px-8 py-3 rounded-xl font-bold transition-all">Compare Plans</button>
              </div>
            </div>
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-black/10 rounded-full blur-2xl"></div>
            <span className="material-icons-round absolute top-10 right-20 text-white/10 text-9xl">auto_stories</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
