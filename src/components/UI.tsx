import React, { ReactNode } from 'react';

// --- Types ---
interface BaseProps {
  children?: ReactNode;
  className?: string;
}

interface ButtonProps extends BaseProps {
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
}

interface CardProps extends BaseProps {
  title?: string;
}

// --- Components ---

// Primary Typography
export const Headline: React.FC<BaseProps> = ({ children, className = '' }) => (
  <h2 className={`font-serif font-bold tracking-widest text-marble uppercase text-carved ${className}`}>
    {children}
  </h2>
);

export const Subheadline: React.FC<BaseProps> = ({ children, className = '' }) => (
  <h3 className={`font-serif font-medium tracking-wide text-gold uppercase ${className}`}>
    {children}
  </h3>
);

// Stone Button
export const Button: React.FC<ButtonProps> = ({ children, onClick, variant = 'primary', className = '' }) => {
  const baseStyles = "px-8 py-3 font-serif font-bold tracking-widest uppercase transition-all duration-300 border backdrop-blur-sm relative overflow-hidden group shadow-md";
  
  let variantStyles = "";
  if (variant === 'primary') {
    // Note: We use hardcoded light color for text here because 'text-marble' is now dark charcoal
    variantStyles = "bg-tyrian text-[#F2F0E9] border-tyrian hover:bg-[#4a012b] hover:border-gold hover:shadow-[0_0_20px_rgba(102,2,60,0.3)]";
  } else if (variant === 'secondary') {
    variantStyles = "bg-stone/50 text-gold border-gold/60 hover:bg-gold hover:text-[#F2F0E9]";
  } else if (variant === 'danger') {
    variantStyles = "bg-oxide/10 text-oxide border-oxide hover:bg-oxide hover:text-[#F2F0E9]";
  }

  return (
    <button onClick={onClick} className={`${baseStyles} ${variantStyles} ${className}`}>
      <span className="relative z-10">{children}</span>
      {/* Sheen effect on hover */}
      <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-in-out" />
    </button>
  );
};

// Marble Card
export const Card: React.FC<CardProps> = ({ children, title, className = '' }) => (
  <div className={`relative bg-stone/80 border border-gold/40 p-8 shadow-lg ${className}`}>
    {/* Corner Accents */}
    <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-gold" />
    <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-gold" />
    <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-gold" />
    <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-gold" />
    
    {title && <h4 className="font-serif text-gold text-lg mb-4 tracking-wider border-b border-gold/20 pb-2 font-bold">{title}</h4>}
    <div className="font-mono text-marble/90 text-sm leading-relaxed">
      {children}
    </div>
  </div>
);

// Section Wrapper
export const Section: React.FC<BaseProps & { id?: string, noPadding?: boolean }> = ({ children, className = '', id, noPadding = false }) => (
  <section id={id} className={`relative w-full ${noPadding ? '' : 'py-24 px-6 md:px-12'} border-b border-gold/20 last:border-0 ${className}`}>
    <div className="max-w-7xl mx-auto relative z-10">
      {children}
    </div>
    {/* Background Texture */}
    <div className="absolute inset-0 bg-marble-texture opacity-60 pointer-events-none" />
  </section>
);

// Separator Line
export const Separator: React.FC = () => (
  <div className="w-full flex items-center justify-center py-8 opacity-50">
    <div className="h-px bg-gradient-to-r from-transparent via-gold to-transparent w-full max-w-lg" />
    <div className="mx-4 text-gold text-xl font-serif">❖</div>
    <div className="h-px bg-gradient-to-r from-transparent via-gold to-transparent w-full max-w-lg" />
  </div>
);
