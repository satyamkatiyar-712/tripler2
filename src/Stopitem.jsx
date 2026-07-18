import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function StopItem({ stop, isFirst, isLast, onMoveUp, onMoveDown, onRemove }) {
  const [expanded, setExpanded] = useState(false);

  return (
    
    <motion.div 
      layout 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3, type: "spring", stiffness: 250, damping: 25 }}
      className="relative z-10 bg-slate-800/80 backdrop-blur border border-slate-700 hover:border-indigo-500/50 rounded-2xl overflow-hidden shadow-lg transition-colors ml-10 md:ml-0"
    >
     
      <div className="flex items-center justify-between p-4 md:p-5">
        
        <div 
          className="flex-1 cursor-pointer flex items-center gap-4"
          onClick={() => setExpanded(!expanded)}
        >
          <span className="text-xs font-bold px-3 py-1.5 bg-indigo-500/10 text-indigo-400 rounded-lg border border-indigo-500/20 shadow-inner">
            {stop.time}
          </span>
          <span className="font-semibold text-lg text-slate-100">{stop.location}</span>
        </div>

        
        <div className="flex items-center gap-2">
          <button 
            onClick={onMoveUp} 
            disabled={isFirst}
            className="p-2 text-slate-400 hover:bg-slate-700 hover:text-white rounded-lg disabled:opacity-20 disabled:cursor-not-allowed transition-all"
            title="Move Up"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7"></path></svg>
          </button>
          <button 
            onClick={onMoveDown} 
            disabled={isLast}
            className="p-2 text-slate-400 hover:bg-slate-700 hover:text-white rounded-lg disabled:opacity-20 disabled:cursor-not-allowed transition-all"
            title="Move Down"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
          </button>
          <div className="w-px h-6 bg-slate-700 mx-1"></div>
          <button 
            onClick={onRemove} 
            className="p-2 text-rose-500 hover:bg-rose-500/10 rounded-lg transition-all"
            title="Remove Stop"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
          </button>
        </div>
      </div>

    
      <AnimatePresence>
        {expanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-4 md:p-5 pt-0 text-slate-300 bg-slate-800/30 border-t border-slate-700/50">
              <p className="mt-2 leading-relaxed">{stop.description}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
    </motion.div>
  );
}