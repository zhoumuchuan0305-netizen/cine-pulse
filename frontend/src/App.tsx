import React from 'react';
import { Sidebar } from './components/Sidebar';
import { TopHeader } from './components/TopHeader';
import { Plus } from 'lucide-react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

// Lazy load or import views
import DiscoveryView from './views/DiscoveryView';
import RelationshipLab from './views/RelationshipLab';
import MuseumView from './views/MuseumView';
import PersonalityLab from './views/PersonalityLab';
import WorksView from './views/WorksView';
import CollectionsView from './views/CollectionsView';

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      >
        <Routes location={location}>
          <Route path="/" element={<Navigate to="/discovery" replace />} />
          <Route path="/discovery" element={<DiscoveryView />} />
          <Route path="/collections" element={<CollectionsView />} />
          <Route path="/relationships" element={<RelationshipLab />} />
          <Route path="/museum" element={<MuseumView />} />
          <Route path="/personality" element={<PersonalityLab />} />
          <Route path="/works/:id" element={<WorksView />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50/50 flex">
        <Sidebar />
        
        <main className="flex-1 pl-64 transition-all duration-500">
          <TopHeader />
          
          <div className="p-12 max-w-7xl mx-auto">
            <AnimatedRoutes />
          </div>

          {/* Global Action Button */}
          <button id="floating-action" className="fixed bottom-12 right-12 w-14 h-14 bg-brand text-white rounded-2xl shadow-2xl flex items-center justify-center group hover:scale-110 active:scale-95 transition-all z-50">
            <Plus className="w-6 h-6 transition-transform group-hover:rotate-90" />
          </button>
        </main>
      </div>
    </Router>
  );
}
