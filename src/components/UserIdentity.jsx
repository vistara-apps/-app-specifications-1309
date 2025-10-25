import React from 'react';
import { User } from 'lucide-react';

export function UserIdentity({ 
  fid, 
  username, 
  displayName, 
  pfpUrl, 
  variant = 'avatar-name',
  className = '' 
}) {
  const renderAvatar = (size) => {
    if (pfpUrl) {
      return (
        <img 
          src={pfpUrl} 
          alt={displayName || username}
          className={`${size} rounded-full object-cover`}
        />
      );
    }
    
    return (
      <div className={`${size} rounded-full bg-surface flex items-center justify-center`}>
        <User className="w-1/2 h-1/2 text-text-secondary" />
      </div>
    );
  };

  const formatUsername = (username) => {
    return username?.startsWith('@') ? username : `@${username || 'user'}`;
  };

  switch (variant) {
    case 'avatar-only':
      return (
        <div className={className}>
          {renderAvatar('w-8 h-8')}
        </div>
      );

    case 'small':
      return (
        <div className={`flex items-center gap-2 ${className}`}>
          {renderAvatar('w-6 h-6')}
          <div className="min-w-0">
            <p className="text-xs font-medium text-text-secondary truncate">
              {formatUsername(username)}
            </p>
          </div>
        </div>
      );

    case 'medium':
      return (
        <div className={`flex items-center gap-3 ${className}`}>
          {renderAvatar('w-10 h-10')}
          <div className="min-w-0">
            <p className="text-sm font-medium text-text-primary truncate">
              {displayName || username}
            </p>
            <p className="text-xs text-text-secondary truncate">
              {formatUsername(username)}
            </p>
          </div>
        </div>
      );

    case 'large':
      return (
        <div className={`flex items-center gap-4 ${className}`}>
          {renderAvatar('w-16 h-16')}
          <div className="min-w-0">
            <p className="text-lg font-semibold text-text-primary truncate">
              {displayName || username}
            </p>
            <p className="text-sm text-text-secondary truncate">
              {formatUsername(username)}
            </p>
            <p className="text-xs text-text-secondary">
              FID: {fid}
            </p>
          </div>
        </div>
      );

    case 'avatar-name':
    default:
      return (
        <div className={`flex items-center gap-3 ${className}`}>
          {renderAvatar('w-8 h-8')}
          <div className="min-w-0">
            <p className="text-sm font-medium text-text-primary truncate">
              {displayName || username}
            </p>
            <p className="text-xs text-text-secondary truncate">
              {formatUsername(username)}
            </p>
          </div>
        </div>
      );
  }
}