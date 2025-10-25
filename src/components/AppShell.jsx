import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { TrendingUp, Home, Trophy, Settings } from 'lucide-react';

export function AppShell({ children, variant = 'default' }) {
  if (variant === 'frame' || variant === 'minimal') {
    return (
      <div className="min-h-screen bg-bg">
        {children}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-surface shadow-card">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-md flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <span className="text-h2 font-semibold">TrendBet</span>
              </div>
              
              <nav className="hidden md:flex items-center gap-6">
                {[
                  { icon: Home, label: 'Markets', active: true },
                  { icon: Trophy, label: 'Leaderboard', active: false },
                  { icon: Settings, label: 'Settings', active: false },
                ].map((item) => (
                  <button
                    key={item.label}
                    className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150 ${
                      item.active
                        ? 'text-primary bg-primary/10'
                        : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>

            <div className="flex items-center gap-4">
              <ConnectButton />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-surface shadow-card">
        <div className="flex items-center justify-around py-2">
          {[
            { icon: Home, label: 'Markets' },
            { icon: TrendingUp, label: 'Trending' },
            { icon: Trophy, label: 'Profile' },
            { icon: Settings, label: 'Settings' },
          ].map((item, index) => (
            <button
              key={item.label}
              className={`flex flex-col items-center gap-1 p-2 rounded-md transition-colors duration-150 ${
                index === 0
                  ? 'text-primary'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}