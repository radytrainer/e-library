
import React, { useState } from 'react';

const AuthorStudio: React.FC = () => {
  const [step, setStep] = useState(1);

  return (
    <div className="max-w-[1600px] mx-auto px-6 py-8">
      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2 dark:text-white">Publish a New Book</h1>
            <p className="text-slate-500">Share your wisdom with the world. Complete the details below.</p>
          </div>

          <div className="flex items-center mb-10 overflow-x-auto hide-scrollbar">
            {[1, 2, 3].map(i => (
              <React.Fragment key={i}>
                <div className={`flex items-center ${step >= i ? 'text-primary' : 'text-slate-400'}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= i ? 'bg-primary text-white' : 'border-2 border-slate-300 dark:border-slate-700'}`}>
                    {i}
                  </div>
                  <span className="ml-3 font-semibold whitespace-nowrap">{['Book Info', 'Upload Assets', 'Review & Launch'][i-1]}</span>
                </div>
                {i < 3 && <div className="w-16 h-px bg-primary/20 mx-4"></div>}
              </React.Fragment>
            ))}
          </div>

          <div className="space-y-8 bg-white dark:bg-surface-dark p-8 rounded-2xl border border-primary/10">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2 dark:text-white">Book Title</label>
                    <input className="w-full bg-background-light dark:bg-background-dark border-primary/10 rounded-xl px-4 py-3 dark:text-white outline-none" placeholder="e.g. The Art of Architecture" type="text" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2 dark:text-white">Category</label>
                    <select className="w-full bg-background-light dark:bg-background-dark border-primary/10 rounded-xl px-4 py-3 dark:text-white outline-none">
                      <option>Select Category</option>
                      <option>Technology</option>
                      <option>Arts</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2 dark:text-white">Description</label>
                    <textarea className="w-full bg-background-light dark:bg-background-dark border-primary/10 rounded-xl px-4 py-3 dark:text-white outline-none resize-none" rows={6}></textarea>
                  </div>
                </div>
                <div>
                   <label className="block text-sm font-semibold mb-2 dark:text-white">Cover Image</label>
                   <div className="relative aspect-[3/4] rounded-xl border-2 border-dashed border-primary/20 bg-background-light dark:bg-background-dark flex flex-col items-center justify-center p-6 text-center hover:border-primary transition-all cursor-pointer">
                      <span className="material-icons-round text-4xl text-primary/40 mb-2">add_photo_alternate</span>
                      <p className="text-sm font-medium dark:text-slate-400">Click to upload cover</p>
                   </div>
                </div>
             </div>
             <div className="flex justify-end gap-4 pt-4 border-t border-primary/10">
                <button className="px-6 py-3 rounded-xl font-semibold text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800">Save Draft</button>
                <button onClick={() => setStep(s => Math.min(3, s + 1))} className="px-10 py-3 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold flex items-center gap-2">
                  Continue <span className="material-icons-round">arrow_forward</span>
                </button>
             </div>
          </div>
        </div>

        <aside className="col-span-12 lg:col-span-4">
          <div className="bg-white dark:bg-surface-dark rounded-2xl border border-primary/10 sticky top-24">
            <div className="p-6 border-b border-primary/10 flex items-center justify-between">
              <h2 className="text-xl font-bold dark:text-white">My Published Books</h2>
              <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded">12 Total</span>
            </div>
            <div className="p-4 space-y-4 max-h-[600px] overflow-y-auto hide-scrollbar">
               {[1,2,3].map(i => (
                 <div key={i} className="p-4 rounded-xl bg-background-light dark:bg-background-dark border border-primary/5 group hover:border-primary/30 transition-all flex gap-4">
                    <div className="w-16 h-24 bg-slate-200 dark:bg-slate-800 rounded flex-shrink-0"></div>
                    <div className="flex-1 min-w-0">
                       <span className="text-[10px] font-bold uppercase text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded">Live</span>
                       <h4 className="font-bold text-sm truncate dark:text-white mt-1">Book Project {i}</h4>
                       <p className="text-xs text-slate-500 mt-1">Uploaded {i} days ago</p>
                    </div>
                 </div>
               ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default AuthorStudio;
