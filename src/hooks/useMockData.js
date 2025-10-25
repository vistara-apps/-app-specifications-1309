import { useState } from 'react';

export function useMockData() {
  const [user] = useState({
    fid: 12345,
    username: 'cryptotrader',
    display_name: 'Crypto Trader',
    pfp_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=cryptotrader',
    custody_address: '0x1234...5678',
    reputation_score: {
      score: 1250,
      successful_predictions_count: 23,
      total_predictions_count: 35,
      badges_unlocked: 3
    },
    badges: [
      {
        badge_id: 'first_bet',
        name: 'First Bet',
        description: 'Placed your first prediction',
        image_url: '',
        criteria: 'Place first bet'
      },
      {
        badge_id: 'accurate_predictor',
        name: 'Accurate Predictor',
        description: 'Achieved 70% accuracy',
        image_url: '',
        criteria: '70% accuracy with 10+ bets'
      },
      {
        badge_id: 'market_creator',
        name: 'Market Creator',
        description: 'Created your first market',
        image_url: '',
        criteria: 'Create first market'
      }
    ]
  });

  const [markets, setMarkets] = useState([
    {
      market_id: 1,
      creator_fid: 98765,
      topic: 'Will Bitcoin reach $100,000 by end of 2024?',
      outcomes: ['Yes', 'No'],
      start_time: new Date().toISOString(),
      end_time: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
      resolution_source: 'https://coinmarketcap.com',
      status: 'Open',
      total_liquidity: 125.5,
      volume: 89.2,
      outcome_pools: { 'Yes': 75.3, 'No': 50.2 },
      bets: [
        {
          bet_id: 1,
          bettor_fid: 12345,
          selected_outcome: 'Yes',
          amount_staked: 2.5,
          potential_payout: 4.2,
          timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'Pending'
        }
      ]
    },
    {
      market_id: 2,
      creator_fid: 54321,
      topic: 'Will Farcaster reach 1M daily active users by Q2 2024?',
      outcomes: ['Yes', 'No'],
      start_time: new Date().toISOString(),
      end_time: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
      resolution_source: 'https://dune.com/farcaster',
      status: 'Open',
      total_liquidity: 67.8,
      volume: 45.3,
      outcome_pools: { 'Yes': 40.1, 'No': 27.7 },
      bets: []
    },
    {
      market_id: 3,
      creator_fid: 12345,
      topic: 'Will Ethereum ETF be approved in 2024?',
      outcomes: ['Yes', 'No'],
      start_time: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      end_time: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      resolution_source: 'https://sec.gov',
      status: 'Resolved',
      total_liquidity: 234.7,
      volume: 156.8,
      outcome_pools: { 'Yes': 180.2, 'No': 54.5 },
      winning_outcome: 'Yes',
      bets: [
        {
          bet_id: 2,
          bettor_fid: 12345,
          selected_outcome: 'Yes',
          amount_staked: 5.0,
          potential_payout: 7.5,
          timestamp: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'Won'
        }
      ]
    },
    {
      market_id: 4,
      creator_fid: 11111,
      topic: 'Will Trump win the 2024 US Presidential Election?',
      outcomes: ['Yes', 'No'],
      start_time: new Date().toISOString(),
      end_time: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString(),
      resolution_source: 'https://ap.news',
      status: 'Open',
      total_liquidity: 456.2,
      volume: 298.7,
      outcome_pools: { 'Yes': 267.1, 'No': 189.1 },
      bets: []
    },
    {
      market_id: 5,
      creator_fid: 22222,
      topic: 'Will Base TVL exceed $10B by end of 2024?',
      outcomes: ['Yes', 'No'],
      start_time: new Date().toISOString(),
      end_time: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000).toISOString(),
      resolution_source: 'https://defillama.com',
      status: 'Open',
      total_liquidity: 78.4,
      volume: 52.1,
      outcome_pools: { 'Yes': 45.2, 'No': 33.2 },
      bets: []
    }
  ]);

  const [trendingData] = useState([
    { day: 'Mon', volume: 24 },
    { day: 'Tue', volume: 38 },
    { day: 'Wed', volume: 29 },
    { day: 'Thu', volume: 45 },
    { day: 'Fri', volume: 62 },
    { day: 'Sat', volume: 38 },
    { day: 'Sun', volume: 52 },
  ]);

  const updateMarket = (marketId, updates) => {
    setMarkets(prev => 
      prev.map(market => 
        market.market_id === marketId 
          ? { ...market, ...updates }
          : market
      )
    );
  };

  const createMarket = (marketData, creatorFid) => {
    const newMarket = {
      market_id: Math.max(...markets.map(m => m.market_id)) + 1,
      creator_fid: creatorFid,
      topic: marketData.topic,
      outcomes: marketData.outcomes,
      start_time: new Date().toISOString(),
      end_time: marketData.end_time,
      resolution_source: marketData.resolution_source,
      status: 'Open',
      total_liquidity: 0,
      volume: 0,
      outcome_pools: marketData.outcomes.reduce((acc, outcome) => {
        acc[outcome] = 0;
        return acc;
      }, {}),
      bets: []
    };

    setMarkets(prev => [newMarket, ...prev]);
    return newMarket;
  };

  const placeBet = (marketId, outcome, amount, bettorFid) => {
    const market = markets.find(m => m.market_id === marketId);
    if (!market || market.status !== 'Open') {
      return false;
    }

    const newBet = {
      bet_id: Math.random().toString(36).substr(2, 9),
      bettor_fid: bettorFid,
      selected_outcome: outcome,
      amount_staked: amount,
      potential_payout: amount * 1.8, // Simplified calculation
      timestamp: new Date().toISOString(),
      status: 'Pending'
    };

    setMarkets(prev => 
      prev.map(m => 
        m.market_id === marketId
          ? {
              ...m,
              bets: [...(m.bets || []), newBet],
              total_liquidity: m.total_liquidity + amount,
              volume: m.volume + amount,
              outcome_pools: {
                ...m.outcome_pools,
                [outcome]: (m.outcome_pools[outcome] || 0) + amount
              }
            }
          : m
      )
    );

    return true;
  };

  return {
    user,
    markets,
    trendingData,
    updateMarket,
    createMarket,
    placeBet
  };
}