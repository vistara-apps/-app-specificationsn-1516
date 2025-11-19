import React, { useState } from 'react';
import { Sparkles, ChevronRight, Package } from 'lucide-react';

const AvailableMints = () => {
  const [selectedPack, setSelectedPack] = useState(null);

  const openPacks = [
    {
      id: 1,
      name: 'Loot Pass',
      rarity: '0.51%',
      image: '👨',
      bgColor: 'from-orange-200 to-yellow-200',
      coins: 3
    }
  ];

  const closedPacks = [
    {
      id: 2,
      name: 'Mythmaker',
      subtitle: 'Legendary Pack',
      icon: '🏔️',
      bgColor: 'from-red-100 to-orange-100'
    },
    {
      id: 3,
      name: 'Elven Packs',
      subtitle: 'Rare Collection',
      icon: '🧝',
      bgColor: 'from-purple-100 to-pink-100'
    },
    {
      id: 4,
      name: 'Dungeon Loot',
      subtitle: 'Common Pack',
      icon: '⚔️',
      bgColor: 'from-blue-100 to-cyan-100'
    }
  ];

  return (
    <div className="w-full max-w-md mx-auto bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl p-6 sm:p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-pink-400 flex items-center justify-center text-white font-bold">
            A
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">Available Mints</h1>
          </div>
        </div>
        <button className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
          <Sparkles className="w-4 h-4 text-gray-600" />
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-4">
          <div className="flex items-center gap-2 text-gray-600 text-sm mb-1">
            <Package className="w-4 h-4" />
            <span>Numbers</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">12</p>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-4">
          <div className="flex items-center gap-2 text-gray-600 text-sm mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Rarest Packs</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">3</p>
        </div>
      </div>

      {/* Open Packs Section */}
      <div className="mb-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Open Packs</h2>
        {openPacks.map((pack) => (
          <div
            key={pack.id}
            className={`bg-gradient-to-br ${pack.bgColor} rounded-2xl p-6 mb-4 cursor-pointer transform hover:scale-105 transition-transform`}
            onClick={() => setSelectedPack(pack.id)}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-800">{pack.name}</h3>
                <p className="text-sm text-gray-600">{pack.rarity}</p>
              </div>
              <div className="flex gap-1">
                {[...Array(pack.coins)].map((_, i) => (
                  <div key={i} className="w-6 h-6 rounded-full bg-yellow-400 border-2 border-yellow-500"></div>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="text-6xl">{pack.image}</div>
              <button className="px-6 py-2 bg-white/80 backdrop-blur-sm rounded-full text-sm font-semibold text-gray-800 hover:bg-white transition-colors">
                Open
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Closed Packs Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-800">Closed Packs</h2>
          <button className="text-sm text-purple-600 font-semibold hover:text-purple-700">
            See All
          </button>
        </div>
        <div className="space-y-3">
          {closedPacks.map((pack) => (
            <div
              key={pack.id}
              className={`bg-gradient-to-r ${pack.bgColor} rounded-2xl p-4 flex items-center justify-between cursor-pointer hover:shadow-lg transition-shadow`}
              onClick={() => setSelectedPack(pack.id)}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white/50 backdrop-blur-sm flex items-center justify-center text-2xl">
                  {pack.icon}
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">{pack.name}</h3>
                  <p className="text-sm text-gray-600">{pack.subtitle}</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="mt-8 flex items-center justify-around border-t border-gray-200 pt-4">
        <button className="flex flex-col items-center gap-1 text-purple-600">
          <Package className="w-6 h-6" />
          <span className="text-xs font-medium">Packs</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-600">
          <Sparkles className="w-6 h-6" />
          <span className="text-xs font-medium">Explore</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-400 hover:text-gray-600">
          <div className="w-6 h-6 rounded-full bg-gray-300"></div>
          <span className="text-xs font-medium">Profile</span>
        </button>
      </div>
    </div>
  );
};

export default AvailableMints;