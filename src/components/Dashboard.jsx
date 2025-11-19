import React, { useState } from 'react';
import { TrendingUp, Users, Star, ChevronRight, Award, Zap } from 'lucide-react';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('followers');

  const userStats = {
    name: 'Carol Evo',
    subtitle: 'Most card collectors',
    followers: 1234,
    following: 567
  };

  const followers = [
    {
      id: 1,
      name: 'Alexis',
      action: 'Started following you',
      time: '2 hours ago',
      avatar: '👨',
      badges: ['🌟', '⚡', '🎯']
    },
    {
      id: 2,
      name: 'Park Configurator',
      action: 'Minted your collection',
      time: '5 hours ago',
      avatar: '👩',
      badges: ['🌟', '⚡']
    },
    {
      id: 3,
      name: 'Dub Creative Editor',
      action: 'Liked your Mythical collection pack',
      time: '1 day ago',
      avatar: '🎨',
      badges: ['🌟']
    }
  ];

  return (
    <div className="w-full max-w-md mx-auto bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl p-6 sm:p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-gray-800">Dashboard</h1>
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-bold">
          C
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab('followers')}
          className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
            activeTab === 'followers'
              ? 'bg-purple-500 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Followers
        </button>
        <button
          onClick={() => setActiveTab('following')}
          className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
            activeTab === 'following'
              ? 'bg-purple-500 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Open & Collect
        </button>
      </div>

      {/* User Stats Card */}
      <div className="bg-gradient-to-br from-purple-200 via-purple-100 to-pink-100 rounded-3xl p-6 mb-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="text-4xl">😊</div>
            <div>
              <h2 className="text-lg font-bold text-gray-800">{userStats.name}</h2>
              <p className="text-sm text-gray-600">{userStats.subtitle}</p>
            </div>
          </div>
          <button className="w-8 h-8 rounded-full bg-white/50 backdrop-blur-sm flex items-center justify-center hover:bg-white/70 transition-colors">
            <ChevronRight className="w-4 h-4 text-gray-600" />
          </button>
        </div>

        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-600">Wallet Connect Info</span>
            <Award className="w-5 h-5 text-purple-500" />
          </div>
          <div className="flex gap-4">
            <button className="flex-1 bg-gradient-to-r from-orange-400 to-pink-400 text-white rounded-xl py-2 px-4 font-semibold hover:shadow-lg transition-shadow">
              Connect
            </button>
            <button className="px-4 py-2 bg-white/80 rounded-xl font-semibold text-gray-700 hover:bg-white transition-colors">
              Learn
            </button>
          </div>
        </div>
      </div>

      {/* Followers Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-800">Followers</h2>
          <button className="text-sm text-purple-600 font-semibold hover:text-purple-700">
            See All
          </button>
        </div>

        <div className="space-y-3">
          {followers.map((follower) => (
            <div
              key={follower.id}
              className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-4 hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-white/70 backdrop-blur-sm flex items-center justify-center text-2xl">
                    {follower.avatar}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{follower.name}</h3>
                    <p className="text-sm text-gray-600">{follower.action}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex gap-1">
                  {follower.badges.map((badge, idx) => (
                    <span key={idx} className="text-lg">{badge}</span>
                  ))}
                </div>
                <span className="text-xs text-gray-500">{follower.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Footer */}
      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-4 text-center">
          <Users className="w-6 h-6 text-green-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-800">{userStats.followers}</p>
          <p className="text-sm text-gray-600">Followers</p>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-4 text-center">
          <TrendingUp className="w-6 h-6 text-blue-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-800">{userStats.following}</p>
          <p className="text-sm text-gray-600">Following</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;