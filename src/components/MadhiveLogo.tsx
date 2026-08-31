import React from 'react';

interface MadhiveLogoProps {
  variant?: 'full' | 'mark' | 'connector';
  size?: 'sm' | 'md' | 'lg';
  theme?: 'pink-on-dark' | 'white-on-dark' | 'purple-on-light';
  className?: string;
  showSubtitle?: boolean;
}

export const MadhiveLogo: React.FC<MadhiveLogoProps> = ({
  variant = 'full',
  size = 'md',
  theme = 'pink-on-dark',
  className = '',
  showSubtitle = false,
}) => {
  const getColors = () => {
    switch (theme) {
      case 'white-on-dark':
        return { mark: '#FFFFFF', circle: '#FF9BD3', text: '#FFFFFF', sub: '#D7CEDA' };
      case 'purple-on-light':
        return { mark: '#291036', circle: '#FF9BD3', text: '#291036', sub: '#9C84A1' };
      case 'pink-on-dark':
      default:
        return { mark: '#FF9BD3', circle: '#FF9BD3', text: '#FFFFFF', sub: '#D7CEDA' };
    }
  };

  const colors = getColors();

  // Connector mark SVG (Official Madhive curved X connector shape)
  const renderConnectorMark = (w: number, h: number) => (
    <svg
      width={w}
      height={h}
      viewBox="0 0 72 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      {/* 4-corner pinched curved X connector */}
      <path
        d="M 3 3 C 14 11 14 25 3 33 C 15 22 27 22 39 33 C 28 25 28 11 39 3 C 27 14 15 14 3 3 Z"
        fill={colors.mark}
      />
      {/* Circle connector */}
      <circle cx="56" cy="18" r="15" fill={colors.circle} />
    </svg>
  );

  if (variant === 'connector') {
    return (
      <svg width="24" height="24" viewBox="0 0 36 36" fill="none" className={className}>
        <path
          d="M 3 3 C 12 11 12 25 3 33 C 14 24 22 24 33 33 C 24 25 24 11 33 3 C 22 12 14 12 3 3 Z"
          fill={colors.mark}
        />
      </svg>
    );
  }

  if (variant === 'mark') {
    const dims = size === 'sm' ? { w: 40, h: 20 } : size === 'lg' ? { w: 64, h: 32 } : { w: 52, h: 26 };
    return (
      <div className={`inline-flex items-center ${className}`}>
        {renderConnectorMark(dims.w, dims.h)}
      </div>
    );
  }

  const textSizes = {
    sm: 'text-base font-bold',
    md: 'text-xl font-extrabold',
    lg: 'text-2xl font-black',
  };

  const markDims = size === 'sm' ? { w: 36, h: 18 } : size === 'lg' ? { w: 56, h: 28 } : { w: 46, h: 23 };

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {renderConnectorMark(markDims.w, markDims.h)}
      <div className="flex flex-col">
        <span
          className={`tracking-tight font-['Inter_Tight',sans-serif] leading-none text-white`}
          style={{ color: colors.text }}
        >
          Madhive
        </span>
        {showSubtitle && (
          <span className="text-[10px] uppercase font-semibold tracking-wider text-[#FF9BD3] mt-0.5">
            Competitive Intelligence
          </span>
        )}
      </div>
    </div>
  );
};
