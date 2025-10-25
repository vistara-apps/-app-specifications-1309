import React from 'react';
import { Clock, Users, TrendingUp, Target, ExternalLink } from 'lucide-react';
import { UserIdentity } from './UserIdentity';

export function MarketCard({ market, onBet, variant = 'default' }) {
  const isResolved = market.status === 'Resolved';
  const timeLeft = new Date(market.end_time) - new Date();
  const daysLeft = Math.max(0, Math.ceil(timeLeft / (1000 * 60 * 60 * 24)));
  
  const getStatusColor = (status) => {
    switch (status) {
      case 'Open': return 'text-success';
      case 'Closed': return 'text-warning';
      case 'Resolved': return 'text-base-light';
      default: return 'text-text-secondary';
    }
  };

  const formatVolume = (volume) => {
    if (volume >= 1000) {
      return `${(volume / 1000).toFixed(1)}k`;
    }
    return volume.toString();
  };

  return (
    <div className={`bg-surface rounded-lg p-6 shadow-card hover:shadow-glow transition-all duration-250 animate-fade-in ${
      variant === 'trending' ? 'border border-primary/20' : ''
    }`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className={`text-sm font-medium ${getStatusColor(market.status)}`}>
              {market.status}
            </span>
            {variant === 'trending' && (
              <div className="flex items-center gap-1 text-xs text-primary bg-primary/10 px-2 py-1 rounded-full">
                <TrendingUp className="w-3 h-3" />
                Trending
              </div>
            )}
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-2 line-clamp-2">
            {market.topic}
          </h3>
          <UserIdentity 
            fid={market.creator_fid}
            variant="small"
            className="mb-3"
          />
        </div>
      </div>

      {/* Outcomes */}
      <div className="space-y-2 mb-4">
        {market.outcomes.map((outcome, index) => {
          const percentage = market.total_liquidity > 0 
            ? ((market.outcome_pools?.[outcome] || 0) / market.total_liquidity * 100)
            : 50;
          
          return (
            <div key={outcome} className="relative">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-text-primary">{outcome}</span>
                <span className="text-sm text-text-secondary">{percentage.toFixed(1)}%</span>
              </div>
              <div className="w-full bg-bg rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-250 ${
                    index === 0 ? 'bg-success' : 'bg-danger'
                  }`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Stats */}
      <div className="flex items-center justify-between text-sm text-text-secondary mb-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{isResolved ? 'Resolved' : `${daysLeft}d left`}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{market.bets?.length || 0} bets</span>
          </div>
          <div className="flex items-center gap-1">
            <Target className="w-4 h-4" />
            <span>{formatVolume(market.volume)} ETH</span>
          </div>
        </div>
        {market.resolution_source && (
          <button className="flex items-center gap-1 text-base-light hover:text-base transition-colors duration-150">
            <ExternalLink className="w-3 h-3" />
            <span className="text-xs">Source</span>
          </button>
        )}
      </div>

      {/* Action Button */}
      {!isResolved && (
        <button
          onClick={() => onBet(market)}
          className="w-full bg-primary hover:bg-base text-white py-3 px-4 rounded-md font-medium transition-all duration-150 hover:shadow-glow"
        >
          Place Bet
        </button>
      )}

      {isResolved && market.winning_outcome && (
        <div className="bg-success/10 border border-success/20 rounded-md p-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-success">
              Resolved: {market.winning_outcome}
            </span>
            <span className="text-sm text-text-secondary">
              {formatVolume(market.volume)} ETH total
            </span>
          </div>
        </div>
      )}
    </div>
  );
}