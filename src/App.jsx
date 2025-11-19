import React, { useState } from 'react';
import AvailableMints from './components/AvailableMints';
import Dashboard from './components/Dashboard';
import { Menu } from 'lucide-react';

function App() {
  const [activeView, setActiveView] = useState('mints');

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100">
      {/* Mobile Navigation */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="flex items-center justify-between p-4">
          <h1 className="text-lg font-bold text-gray-800">NFT Dashboard</h1>
          <div className="flex gap-2">
            <button
              onClick={() => setActiveView('mints')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeView === 'mints'
                  ? 'bg-purple-500 text-white'
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              Mints
            </button>
            <button
              onClick={() => setActiveView('dashboard')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeView === 'dashboard'
                  ? 'bg-purple-500 text-white'
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              Dashboard
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Layout */}
      <div className="container mx-auto px-4 py-8 lg:py-12 pt-20 lg:pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 max-w-7xl mx-auto">
          {/* Mobile: Show based on active view */}
          <div className={`${activeView === 'mints' ? 'block' : 'hidden'} lg:block`}>
            <AvailableMints />
          </div>
          <div className={`${activeView === 'dashboard' ? 'block' : 'hidden'} lg:block`}>
            <Dashboard />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;