import React, { useState } from 'react';
import { X, TrendingUp, Users, Clock } from 'lucide-react';

export function BettingModal({ market, onClose, onPlaceBet }) {
  const [selectedOutcome, setSelectedOutcome] = useState(null);
  const [betAmount, setBetAmount] = useState('');
  const [errors, setErrors] = useState({});

  const validateBet = () => {
    const newErrors = {};

    if (!selectedOutcome) {
      newErrors.outcome = 'Please select an outcome';
    }

    if (!betAmount || parseFloat(betAmount) <= 0) {
      newErrors.amount = 'Please enter a valid bet amount';
    }

    if (parseFloat(betAmount) > 10) {
      newErrors.amount = 'Maximum bet amount is 10 ETH';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateBet()) {
      onPlaceBet(market.market_id, selectedOutcome, parseFloat(betAmount));
    }
  };

  const calculatePotentialPayout = () => {
    if (!betAmount || !selectedOutcome) return 0;
    
    const totalPool = market.total_liquidity || 100;
    const outcomePool = market.outcome_pools?.[selectedOutcome] || 50;
    const otherPool = totalPool - outcomePool;
    
    if (outcomePool === 0) return parseFloat(betAmount) * 2;
    
    const odds = (otherPool + parseFloat(betAmount)) / (outcomePool + parseFloat(betAmount));
    return parseFloat(betAmount) * odds;
  };

  const timeLeft = new Date(market.end_time) - new Date();
  const daysLeft = Math.max(0, Math.ceil(timeLeft / (1000 * 60 * 60 * 24)));

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg shadow-card max-w-lg w-full">
        <div className="flex items-center justify-between p-6 border-b border-bg">
          <h2 className="text-h2 font-semibold">Place Bet</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-bg rounded-md transition-colors duration-150"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {/* Market Info */}
          <div className="mb-6">
            <h3 className="text-lg font-medium text-text-primary mb-3 line-clamp-2">
              {market.topic}
            </h3>
            
            <div className="flex items-center gap-4 text-sm text-text-secondary">
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{daysLeft}d left</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>{market.bets?.length || 0} bets</span>
              </div>
              <div className="flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                <span>{market.volume} ETH</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Outcome Selection */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-3">
                Select Outcome *
              </label>
              <div className="space-y-2">
                {market.outcomes.map((outcome) => {
                  const percentage = market.total_liquidity > 0 
                    ? ((market.outcome_pools?.[outcome] || 0) / market.total_liquidity * 100)
                    : 50;
                  
                  return (
                    <button
                      key={outcome}
                      type="button"
                      onClick={() => setSelectedOutcome(outcome)}
                      className={`w-full p-4 rounded-lg border transition-all duration-150 text-left ${
                        selectedOutcome === outcome
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-surface hover:border-base/50 bg-bg text-text-primary'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{outcome}</span>
                        <span className="text-sm opacity-75">{percentage.toFixed(1)}%</span>
                      </div>
                      <div className="w-full bg-surface rounded-full h-1">
                        <div 
                          className={`h-1 rounded-full transition-all duration-250 ${
                            selectedOutcome === outcome ? 'bg-primary' : 'bg-text-secondary/30'
                          }`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
              {errors.outcome && (
                <p className="text-danger text-sm mt-1">{errors.outcome}</p>
              )}
            </div>

            {/* Bet Amount */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Bet Amount (ETH) *
              </label>
              <input
                type="number"
                step="0.01"
                min="0.01"
                max="10"
                value={betAmount}
                onChange={(e) => setBetAmount(e.target.value)}
                placeholder="0.1"
                className="w-full px-3 py-2 bg-bg border border-surface rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              {errors.amount && (
                <p className="text-danger text-sm mt-1">{errors.amount}</p>
              )}
            </div>

            {/* Potential Payout */}
            {betAmount && selectedOutcome && (
              <div className="bg-bg rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">Potential Payout:</span>
                  <span className="text-lg font-semibold text-success">
                    {calculatePotentialPayout().toFixed(3)} ETH
                  </span>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-sm text-text-secondary">Potential Profit:</span>
                  <span className="text-sm font-medium text-text-primary">
                    +{(calculatePotentialPayout() - parseFloat(betAmount)).toFixed(3)} ETH
                  </span>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={!selectedOutcome || !betAmount}
                className="flex-1 bg-primary hover:bg-base disabled:bg-surface disabled:text-text-secondary text-white py-3 px-4 rounded-md font-medium transition-all duration-150 hover:shadow-glow disabled:cursor-not-allowed"
              >
                Place Bet
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 border border-surface hover:bg-bg text-text-secondary hover:text-text-primary rounded-md font-medium transition-colors duration-150"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}