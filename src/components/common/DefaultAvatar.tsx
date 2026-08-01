import React from 'react';

interface AvatarProps {
  className?: string;
  size?: number;
}

export const DefaultAvatar: React.FC<AvatarProps> = ({ className = 'w-8 h-8' }) => {
  return (
    <div className={`relative overflow-hidden rounded-full bg-[#3e3e3e] border border-slate-600/30 flex items-center justify-center shrink-0 shadow-sm ${className}`}>
      <svg viewBox="0 0 100 100" className="w-full h-full text-[#121212]" fill="currentColor">
        <circle cx="50" cy="36" r="22" />
        <path d="M 50 63 C 24 63 10 82 10 100 L 90 100 C 90 82 76 63 50 63 Z" />
      </svg>
    </div>
  );
};
