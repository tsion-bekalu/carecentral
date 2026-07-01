import React from 'react';

interface LogoProps {
  className?: string;
  iconSize?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  lightMode?: boolean;
}

export const CareCentralLogoIcon: React.FC<{ className?: string; size?: 'sm' | 'md' | 'lg' | 'xl' }> = ({ className = '', size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-7 h-7',
    md: 'w-11 h-11',
    lg: 'w-18 h-18',
    xl: 'w-28 h-28'
  };

  return (
    <div className={`relative shrink-0 select-none ${sizeClasses[size]} ${className}`}>
      {/* Exact CareCentral Medical Cross Icon with stylized center 'C' */}
      <svg 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg" 
        className="w-full h-full filter transition-all hover:scale-105 duration-300"
      >
        <defs>
          {/* Top capsule gradient: deep blue at bottom to cyan at top */}
          <linearGradient id="logo-grad-top" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#0b4c8c" />
            <stop offset="100%" stopColor="#00b5ec" />
          </linearGradient>

          {/* Bottom capsule gradient: deep blue at top to cyan at bottom */}
          <linearGradient id="logo-grad-bottom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0b4c8c" />
            <stop offset="100%" stopColor="#00b5ec" />
          </linearGradient>

          {/* Left capsule gradient: deep blue on right to cyan on left */}
          <linearGradient id="logo-grad-left" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0%" stopColor="#0b4c8c" />
            <stop offset="100%" stopColor="#00b5ec" />
          </linearGradient>
        </defs>

        {/* 1. Top Vertical Capsule */}
        <rect 
          x="39" 
          y="10" 
          width="14" 
          height="18" 
          rx="7" 
          fill="url(#logo-grad-top)" 
        />

        {/* 2. Left Horizontal Capsule */}
        <rect 
          x="10" 
          y="43" 
          width="18" 
          height="14" 
          rx="7" 
          fill="url(#logo-grad-left)" 
        />

        {/* 3. Bottom Vertical Capsule */}
        <rect 
          x="39" 
          y="72" 
          width="14" 
          height="18" 
          rx="7" 
          fill="url(#logo-grad-bottom)" 
        />

        {/* 4. Center Stylized 'C' with precise rounded terminals */}
        <path 
          d="M 58,40 H 46 A 10,10 0 0,0 46,60 H 58" 
          stroke="#0f67b1" 
          strokeWidth="9" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
      </svg>
    </div>
  );
};

export const CareCentralLogo: React.FC<LogoProps> = ({ 
  className = '', 
  iconSize = 'md', 
  showText = true, 
  lightMode = false 
}) => {
  return (
    <div className={`flex items-center space-x-3 select-none ${className}`}>
      <CareCentralLogoIcon size={iconSize} />
      
      {showText && (
        <div className="flex flex-col justify-center">
          <div className="text-2xl font-black tracking-tight flex items-baseline leading-none">
            <span className={lightMode ? 'text-white' : 'text-[#0f67b1] font-extrabold'}>Care</span>
            <span className={lightMode ? 'text-white' : 'text-[#0f67b1] font-extrabold'}>Central</span>
          </div>
          <div className={`text-[8px] font-bold tracking-[0.18em] uppercase font-mono mt-1 ${
            lightMode ? 'text-blue-100 opacity-90' : 'text-blue-600/90'
          }`}>
            HEALTHCARE MANAGEMENT SYSTEM
          </div>
        </div>
      )}
    </div>
  );
};
