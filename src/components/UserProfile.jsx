import React from 'react';
import { Trophy, Target, TrendingUp, Award } from 'lucide-react';
import { UserIdentity } from './UserIdentity';
import { BadgeDisplay } from './BadgeDisplay';

export function UserProfile({ user, variant = 'header' }) {
  if (variant === 'header') {
    return (
      <div className="flex items-center gap-4 bg-surface rounded-lg p-4 shadow-card">
        <UserIdentity 
          fid={user.fid}
          username={user.username}
          displayName={user.display_name}
          pfpUrl={user.pfp_url}
          variant="avatar-name"
        />
        <div className="hidden sm:flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1 text-success">
            <Trophy className="w-4 h-4" />
            <span className="font-medium">{user.reputation_score?.score || 0}</span>
          </div>
          <div className="flex items-center gap-1 text-text-secondary">
            <Target className="w-4 h-4" />
            <span>{user.reputation_score?.successful_predictions_count || 0}/{user.reputation_score?.total_predictions_count || 0}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card">
      <div className="flex items-center gap-4 mb-6">
        <UserIdentity 
          fid={user.fid}
          username={user.username}
          displayName={user.display_name}
          pfpUrl={user.pfp_url}
          variant="large"
        />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-bg rounded-md p-3">
          <div className="flex items-center gap-2 mb-1">
            <Trophy className="w-4 h-4 text-success" />
            <span className="text-sm font-medium text-text-secondary">Reputation</span>
          </div>
          <p className="text-lg font-semibold text-text-primary">
            {user.reputation_score?.score || 0}
          </p>
        </div>
        <div className="bg-bg rounded-md p-3">
          <div className="flex items-center gap-2 mb-1">
            <Target className="w-4 h-4 text-base-light" />
            <span className="text-sm font-medium text-text-secondary">Accuracy</span>
          </div>
          <p className="text-lg font-semibold text-text-primary">
            {user.reputation_score?.total_predictions_count > 0 
              ? Math.round((user.reputation_score.successful_predictions_count / user.reputation_score.total_predictions_count) * 100)
              : 0}%
          </p>
        </div>
        <div className="bg-bg rounded-md p-3">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="w-4 h-4 text-warning" />
            <span className="text-sm font-medium text-text-secondary">Total Bets</span>
          </div>
          <p className="text-lg font-semibold text-text-primary">
            {user.reputation_score?.total_predictions_count || 0}
          </p>
        </div>
        <div className="bg-bg rounded-md p-3">
          <div className="flex items-center gap-2 mb-1">
            <Award className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-text-secondary">Badges</span>
          </div>
          <p className="text-lg font-semibold text-text-primary">
            {user.badges?.length || 0}
          </p>
        </div>
      </div>

      {/* Badges */}
      {user.badges && user.badges.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-text-secondary mb-3">Achievements</h4>
          <div className="flex flex-wrap gap-2">
            {user.badges.map((badge) => (
              <BadgeDisplay key={badge.badge_id} badge={badge} variant="small" />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}