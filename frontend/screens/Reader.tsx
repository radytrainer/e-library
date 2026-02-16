
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const Reader: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [page, setPage] = useState(45);

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-background-light dark:bg-background-dark">
      {/* Toolbar */}
      <header className="h-16 border-b border-slate-200 dark:border-border-dark bg-white/50 dark:bg-background-dark/50 backdrop-blur-md flex items-center justify-between px-6 z-50">
        <div className="flex items-center gap-4">
          <Link to="/" className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <span className="material-icons-round">menu_book</span>
          </Link>
          <div className="hidden sm:block">
            <h1 className="text-sm font-semibold truncate max-w-[200px] dark:text-white">Advanced Digital Systems</h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">Chapter 4: Logic Gates</p>
          </div>
        </div>
        
        <div className="flex items-center bg-slate-100 dark:bg-slate-800/50 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
          <button onClick={() => setPage(p => Math.max(1, p - 1))} className="p-2 hover:bg-white dark:hover:bg-slate-700 rounded-lg transition-all dark:text-white">
            <span className="material-icons-round text-sm">navigate_before</span>
          </button>
          <div className="px-4 flex items-center gap-2">
            <span className="text-sm font-semibold dark:text-white">{page}</span>
            <span className="text-slate-400 text-xs">/ 312</span>
          </div>
          <button onClick={() => setPage(p => Math.min(312, p + 1))} className="p-2 hover:bg-white dark:hover:bg-slate-700 rounded-lg transition-all dark:text-white">
            <span className="material-icons-round text-sm">navigate_next</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2 text-slate-500 hover:text-primary transition-colors">
            <span className="material-icons-round">dark_mode</span>
          </button>
          <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-primary">
            <img src="https://picsum.photos/100/100?random=11" alt="U" />
          </div>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {/* Main Reader Pane */}
        <div className="flex-1 overflow-y-auto custom-scrollbar bg-slate-200 dark:bg-slate-900/50 p-4 sm:p-8 flex flex-col items-center gap-8">
          <div className="relative w-full max-w-4xl bg-white dark:bg-white/5 shadow-2xl rounded-sm aspect-[1/1.414] overflow-hidden group">
             {/* Simulating PDF Page */}
             <div className="p-16 space-y-8 select-none dark:text-slate-300">
                <h2 className="text-3xl font-bold border-b pb-4">4.2 Fundamental Logic Gates</h2>
                <p className="text-lg leading-relaxed">
                  Logic gates are the basic building blocks of any digital system. It is an electronic circuit having one or more than one input and only one output. The relationship between the input and the output is based on a certain logic.
                </p>
                <div className="grid grid-cols-2 gap-8 py-8">
                  <div className="aspect-video bg-slate-100 dark:bg-slate-800 rounded flex items-center justify-center font-mono">[AND GATE DIAGRAM]</div>
                  <div className="aspect-video bg-slate-100 dark:bg-slate-800 rounded flex items-center justify-center font-mono">[OR GATE DIAGRAM]</div>
                </div>
                <p>The operation of logic gates can be analyzed using truth tables or boolean expressions.</p>
             </div>
             <div className="absolute bottom-4 right-8 text-slate-400 font-bold">{page}</div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="hidden lg:flex w-80 border-l border-slate-200 dark:border-border-dark bg-white dark:bg-background-dark p-6 flex-col gap-6 overflow-y-auto custom-scrollbar">
          <section>
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Reading Progress</h3>
            <div className="bg-slate-50 dark:bg-slate-800/40 p-5 rounded-2xl border border-slate-100 dark:border-border-dark">
              <div className="flex items-end justify-between mb-3">
                <span className="text-3xl font-bold dark:text-white">45<span className="text-slate-400 text-sm">%</span></span>
                <div className="text-right">
                  <p className="text-[10px] text-slate-500 font-medium">TIME SPENT</p>
                  <p className="text-sm font-semibold dark:text-white">2h 15m</p>
                </div>
              </div>
              <div className="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>
          </section>

          <section className="flex-1 flex flex-col">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Community Feed</h3>
            <div className="mb-6 p-4 bg-primary/5 dark:bg-primary/10 border border-primary/20 rounded-xl">
              <textarea className="w-full bg-transparent border-none p-0 focus:ring-0 text-sm resize-none placeholder-slate-400 dark:text-white mb-2 h-16" placeholder="Thoughts on page 45?"></textarea>
              <div className="flex justify-end">
                <button className="bg-primary text-white px-4 py-1.5 rounded-lg text-xs font-bold">Post</button>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex gap-3">
                <img className="w-8 h-8 rounded-full" src="https://picsum.photos/100/100?random=12" alt="S" />
                <div>
                  <p className="text-xs font-bold dark:text-white">Sarah Chen <span className="font-normal text-slate-500 ml-1">2m ago</span></p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">This explanation of NAND gates is gold!</p>
                </div>
              </div>
            </div>
          </section>

          <button className="w-full flex items-center justify-center gap-2 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold text-sm">
            <span className="material-icons-round text-sm">bookmark</span>
            Save to My Library
          </button>
        </aside>
      </main>

      {/* Floating Tools */}
      <div className="fixed bottom-8 left-8 flex flex-col gap-3">
        <button className="w-12 h-12 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-full shadow-xl border border-slate-200 dark:border-border-dark flex items-center justify-center hover:text-primary transition-colors">
          <span className="material-icons-round">edit</span>
        </button>
        <button className="w-14 h-14 bg-primary text-white rounded-full shadow-2xl shadow-primary/40 flex items-center justify-center hover:scale-110 transition-transform">
          <span className="material-icons-round">translate</span>
        </button>
      </div>
    </div>
  );
};

export default Reader;
