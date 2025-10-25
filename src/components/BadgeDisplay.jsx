import React from 'react';
import { Award, Trophy, Target, TrendingUp } from 'lucide-react';

export function BadgeDisplay({ badge, variant = 'small' }) {
  const getBadgeIcon = (badgeId) => {
    switch (badgeId) {
      case 'first_bet':
        return Target;
      case 'accurate_predictor':
        return Trophy;
      case 'market_creator':
        return TrendingUp;
      default:
        return Award;
    }
  };

  const getBadgeColor = (badgeId) => {
    switch (badgeId) {
      case 'first_bet':
        return 'text-base-light bg-base/10';
      case 'accurate_predictor':
        return 'text-success bg-success/10';
      case 'market_creator':
        return 'text-warning bg-warning/10';
      default:
        return 'text-accent bg-accent/10';
    }
  };

  const Icon = getBadgeIcon(badge.badge_id);
  const colorClass = getBadgeColor(badge.badge_id);

  if (variant === 'small') {
    return (
      <div 
        className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${colorClass}`}
        title={badge.description}
      >
        <Icon className="w-3 h-3" />
        <span>{badge.name}</span>
      </div>
    );
  }

  if (variant === 'large') {
    return (
      <div className={`flex items-center gap-3 p-4 rounded-lg ${colorClass}`}>
        <Icon className="w-8 h-8" />
        <div>
          <h4 className="font-medium">{badge.name}</h4>
          <p className="text-sm opacity-80">{badge.description}</p>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`inline-flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium ${colorClass}`}
      title={badge.description}
    >
      <Icon className="w-4 h-4" />
      <span>{badge.name}</span>
    </div>
  );
}