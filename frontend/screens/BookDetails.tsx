
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FEATURED_BOOKS, REVIEWS } from '../constants';
import { getBookSummary } from '../geminiService';

const BookDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const book = FEATURED_BOOKS.find(b => b.id === id) || FEATURED_BOOKS[0];
  const [aiSummary, setAiSummary] = useState<string>('');
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    const fetchSummary = async () => {
      setLoadingAi(true);
      const summary = await getBookSummary(book.title);
      setAiSummary(summary || '');
      setLoadingAi(false);
    };
    fetchSummary();
  }, [book.title]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumbs */}
      <nav className="flex mb-8 text-sm text-slate-500">
        <Link to="/" className="hover:text-primary">Home</Link>
        <span className="mx-2">/</span>
        <span className="hover:text-primary">Education</span>
        <span className="mx-2">/</span>
        <span className="text-slate-900 dark:text-white font-medium">{book.title}</span>
      </nav>

      <div className="grid grid-cols-12 gap-8">
        {/* Left & Center Content */}
        <div className="col-span-12 lg:col-span-9 space-y-8">
          <div className="bg-white dark:bg-surface-dark rounded-xl p-6 md:p-8 border border-slate-200 dark:border-border-dark shadow-sm">
            <div className="flex flex-col md:flex-row gap-8">
              {/* Cover */}
              <div className="w-full md:w-1/3 flex-shrink-0">
                <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-2xl group">
                  <img className="object-cover w-full h-full transform transition-transform duration-500 group-hover:scale-105" src={book.coverUrl} alt="Cover" />
                </div>
              </div>
              {/* Info */}
              <div className="flex-grow space-y-6">
                <div>
                  <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full uppercase tracking-wider">{book.category}</span>
                  <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mt-3">{book.title}</h1>
                  <p className="text-lg text-slate-600 dark:text-slate-400 mt-2">By <a className="text-primary hover:underline" href="#">{book.author}</a></p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex items-center">
                    <div className="flex text-amber-400">
                      {[1,2,3,4,5].map(i => <span key={i} className="material-icons-round text-sm">{i <= book.rating ? 'star' : 'star_half'}</span>)}
                    </div>
                    <span className="ml-2 font-bold text-slate-900 dark:text-white text-lg">{book.rating}</span>
                    <span className="ml-2 text-slate-500 text-sm">({book.reviewsCount} Reviews)</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                    Synopsis 
                    <span className="text-[10px] bg-primary/20 text-primary px-2 py-0.5 rounded-full uppercase tracking-tighter">AI Enhanced</span>
                  </h3>
                  {loadingAi ? (
                    <div className="animate-pulse space-y-2">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full"></div>
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-5/6"></div>
                    </div>
                  ) : (
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed italic border-l-4 border-primary/20 pl-4 py-2">
                      {aiSummary || book.description}
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap gap-4 pt-4">
                  <Link to={`/reader/${book.id}`} className="flex-1 min-w-[160px] bg-primary hover:bg-primary/90 text-white py-3 px-6 rounded-lg font-bold flex items-center justify-center gap-2 transition-all">
                    <span className="material-icons-round">auto_stories</span>
                    Read Now
                  </Link>
                  <button className="flex-1 min-w-[160px] border border-slate-200 dark:border-border-dark dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 py-3 px-6 rounded-lg font-bold flex items-center justify-center gap-2 transition-all">
                    <span className="material-icons-round">file_download</span>
                    Download
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Reviews */}
          <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-border-dark overflow-hidden">
            <div className="p-6 border-b border-slate-200 dark:border-border-dark flex justify-between items-center">
              <h2 className="text-xl font-bold dark:text-white">Comments & Reviews</h2>
              <button className="text-primary font-semibold text-sm hover:underline">Write a Review</button>
            </div>
            <div className="p-6 space-y-6">
              {REVIEWS.map(review => (
                <div key={review.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-border-dark">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">{review.userInitials}</div>
                      <div>
                        <h4 className="font-bold dark:text-white text-sm">{review.userName}</h4>
                        <div className="flex text-amber-400 text-[10px] items-center gap-2">
                          <span className="text-slate-500 font-normal">{review.date}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="mt-4 text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="col-span-12 lg:col-span-3 space-y-6">
          <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-border-dark p-6">
            <h2 className="text-lg font-bold dark:text-white mb-6">Related Books</h2>
            <div className="space-y-6">
              {FEATURED_BOOKS.map(b => (
                <Link to={`/book/${b.id}`} key={b.id} className="group cursor-pointer flex gap-4">
                  <img className="w-16 h-20 rounded shadow-md object-cover" src={b.coverUrl} alt="B" />
                  <div className="flex-grow">
                    <h4 className="text-sm font-bold dark:text-white group-hover:text-primary transition-colors line-clamp-1">{b.title}</h4>
                    <p className="text-xs text-slate-500">{b.author}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
          <div className="rounded-xl bg-gradient-to-br from-primary to-blue-700 p-6 text-white text-center">
            <h3 className="font-bold text-lg mb-4">Join Premium</h3>
            <button className="w-full py-2 bg-white text-primary rounded-lg font-bold text-sm hover:shadow-lg transition-shadow">Upgrade Now</button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default BookDetails;
