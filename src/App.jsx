import React, { useState, useEffect } from 'react';
import { AppShell } from './components/AppShell';
import { MarketCard } from './components/MarketCard';
import { UserProfile } from './components/UserProfile';
import { CreateMarketModal } from './components/CreateMarketModal';
import { BettingModal } from './components/BettingModal';
import { TrendingChart } from './components/TrendingChart';
import { NotificationToast } from './components/NotificationToast';
import { useMockData } from './hooks/useMockData';
import { TrendingUp, Plus, Trophy, Users } from 'lucide-react';

function App() {
  const { markets, user, trendingData, updateMarket, createMarket, placeBet } = useMockData();
  const [activeTab, setActiveTab] = useState('trending');
  const [selectedMarket, setSelectedMarket] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showBettingModal, setShowBettingModal] = useState(false);
  const [notification, setNotification] = useState(null);

  const handlePlaceBet = (marketId, outcome, amount) => {
    const success = placeBet(marketId, outcome, amount, user.fid);
    if (success) {
      setNotification({
        type: 'success',
        message: `Bet placed successfully! ${amount} ETH on "${outcome}"`
      });
      setShowBettingModal(false);
    } else {
      setNotification({
        type: 'error',
        message: 'Failed to place bet. Please try again.'
      });
    }
  };

  const handleCreateMarket = (marketData) => {
    const newMarket = createMarket(marketData, user.fid);
    setNotification({
      type: 'success',
      message: `Market "${marketData.topic}" created successfully!`
    });
    setShowCreateModal(false);
    setActiveTab('my-markets');
  };

  const filteredMarkets = markets.filter(market => {
    switch (activeTab) {
      case 'trending':
        return market.volume > 50;
      case 'my-bets':
        return market.bets?.some(bet => bet.bettor_fid === user.fid);
      case 'my-markets':
        return market.creator_fid === user.fid;
      default:
        return true;
    }
  });

  const stats = [
    {
      label: 'Active Markets',
      value: markets.filter(m => m.status === 'Open').length,
      icon: TrendingUp,
      color: 'text-base-light'
    },
    {
      label: 'Total Volume',
      value: `${markets.reduce((sum, m) => sum + m.volume, 0)} ETH`,
      icon: Trophy,
      color: 'text-success'
    },
    {
      label: 'Active Users',
      value: '2.4k',
      icon: Users,
      color: 'text-warning'
    }
  ];

  return (
    <AppShell>
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-display font-semibold mb-2">
                Farcaster Predict
              </h1>
              <p className="text-text-secondary text-base">
                Name the Day to survey our predictions of the prediction markets on Farcaster for future-oriented topics.
              </p>
            </div>
            <UserProfile user={user} />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-surface rounded-lg p-6 shadow-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-text-secondary text-sm font-medium">{stat.label}</p>
                  <p className="text-h2 font-semibold mt-1">{stat.value}</p>
                </div>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Markets Section */}
          <div className="xl:col-span-2">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'trending', label: 'Trending', icon: TrendingUp },
                  { id: 'my-bets', label: 'My Bets', icon: Trophy },
                  { id: 'my-markets', label: 'Created', icon: Users },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-150 ${
                      activeTab === tab.id
                        ? 'bg-primary text-white shadow-glow'
                        : 'bg-surface text-text-secondary hover:bg-base/10 hover:text-base-light'
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setShowCreateModal(true)}
                className="flex items-center gap-2 bg-success hover:bg-success/80 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-150"
              >
                <Plus className="w-4 h-4" />
                Create Market
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {filteredMarkets.map((market) => (
                <MarketCard
                  key={market.market_id}
                  market={market}
                  onBet={(market) => {
                    setSelectedMarket(market);
                    setShowBettingModal(true);
                  }}
                  variant={activeTab === 'trending' ? 'trending' : 'default'}
                />
              ))}
            </div>
          </div>

          {/* Trending Chart Section */}
          <div className="xl:col-span-1">
            <div className="bg-surface rounded-lg p-6 shadow-card">
              <h3 className="text-h2 font-semibold mb-4">Market Activity</h3>
              <TrendingChart data={trendingData} />
              
              <div className="mt-6 space-y-3">
                <h4 className="text-base font-medium text-text-secondary">Top Performers</h4>
                {markets
                  .filter(m => m.status === 'Resolved')
                  .slice(0, 3)
                  .map((market, index) => (
                    <div key={market.market_id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${
                          index === 0 ? 'bg-success' : index === 1 ? 'bg-warning' : 'bg-base-light'
                        }`} />
                        <span className="text-sm text-text-primary">{market.topic}</span>
                      </div>
                      <span className="text-sm text-success font-medium">
                        +{market.volume} ETH
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>

        {/* Modals */}
        {showCreateModal && (
          <CreateMarketModal
            onClose={() => setShowCreateModal(false)}
            onSubmit={handleCreateMarket}
          />
        )}

        {showBettingModal && selectedMarket && (
          <BettingModal
            market={selectedMarket}
            onClose={() => setShowBettingModal(false)}
            onPlaceBet={handlePlaceBet}
          />
        )}

        {/* Notifications */}
        {notification && (
          <NotificationToast
            type={notification.type}
            message={notification.message}
            onClose={() => setNotification(null)}
          />
        )}
      </div>
    </AppShell>
  );
}

export default App;