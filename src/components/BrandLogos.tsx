import React from 'react';

export const BrandLogoSVG: React.FC<{ type: string; className?: string }> = ({ type, className = 'w-auto h-7' }) => {
  switch (type) {
    case 'fender':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 29C22 25 46 24 72 26" stroke="#D52B1E" strokeWidth="2.5" strokeLinecap="round" />
          <text x="12" y="25" fontFamily="Georgia, serif" fontWeight="900" fontStyle="italic" fontSize="26" fill="#D52B1E" letterSpacing="0.5">
            Fender
          </text>
        </svg>
      );

    case 'gibson':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 10H150" stroke="#0F172A" strokeWidth="1.5" />
          <text x="80" y="27" fontFamily="Georgia, serif" fontWeight="900" fontStyle="italic" fontSize="24" fill="#0F172A" textAnchor="middle" letterSpacing="1">
            Gibson
          </text>
          <path d="M10 33H150" stroke="#B45309" strokeWidth="1.5" />
        </svg>
      );

    case 'yamaha':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="20" r="14" stroke="#4B1D8F" strokeWidth="2.5" />
          <path d="M20 9V31M11 25L29 15M11 15L29 25" stroke="#4B1D8F" strokeWidth="2" strokeLinecap="round" />
          <text x="42" y="27" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="900" fontSize="21" fill="#4B1D8F" letterSpacing="1.5">
            YAMAHA
          </text>
        </svg>
      );

    case 'roland':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="6" y="7" width="26" height="26" rx="5" fill="#FF6B00" />
          <text x="19" y="26" fontFamily="'Arial Black', sans-serif" fontWeight="900" fontSize="18" fill="#FFFFFF" textAnchor="middle">
            R
          </text>
          <text x="38" y="27" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="900" fontSize="23" fill="#FF6B00" letterSpacing="0.5">
            Roland
          </text>
        </svg>
      );

    case 'ibanez':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="8,30 22,10 26,10 12,30" fill="#DC2626" />
          <text x="32" y="27" fontFamily="'Arial Black', sans-serif" fontWeight="900" fontStyle="italic" fontSize="24" fill="#0F172A" letterSpacing="1">
            Ibanez
          </text>
        </svg>
      );

    case 'pearl':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="18" cy="20" r="12" fill="#0F172A" />
          <circle cx="18" cy="20" r="5" fill="#F8FAFC" />
          <text x="38" y="28" fontFamily="Georgia, serif" fontWeight="900" fontStyle="italic" fontSize="25" fill="#0F172A" letterSpacing="1">
            Pearl
          </text>
        </svg>
      );

    case 'shure':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="6" width="152" height="28" rx="4" fill="#1E293B" />
          <circle cx="20" cy="20" r="7" fill="#76B900" />
          <text x="36" y="27" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="900" fontSize="21" fill="#76B900" letterSpacing="2">
            SHURE
          </text>
        </svg>
      );

    case 'marshall':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="5" width="152" height="30" rx="5" fill="#18181B" stroke="#D97706" strokeWidth="1.5" />
          <text x="80" y="27" fontFamily="Georgia, serif" fontWeight="900" fontStyle="italic" fontSize="22" fill="#F8FAFC" textAnchor="middle" letterSpacing="1">
            Marshall
          </text>
        </svg>
      );

    case 'korg':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="6" y="8" width="24" height="24" rx="4" fill="#0284C7" />
          <path d="M12 14V26M12 20L22 14M15 20L22 26" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <text x="38" y="28" fontFamily="'Arial Black', sans-serif" fontWeight="900" fontSize="24" fill="#0F172A" letterSpacing="2">
            KORG
          </text>
        </svg>
      );

    case 'taylor':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <text x="80" y="27" fontFamily="Georgia, serif" fontWeight="700" fontStyle="italic" fontSize="26" fill="#451A03" textAnchor="middle" letterSpacing="1">
            Taylor
          </text>
          <path d="M26 32H134" stroke="#B45309" strokeWidth="1.5" />
        </svg>
      );

    case 'zildjian':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="4" width="156" height="32" rx="4" fill="#FACC15" />
          <text x="80" y="27" fontFamily="Georgia, serif" fontWeight="900" fontStyle="italic" fontSize="22" fill="#000000" textAnchor="middle" letterSpacing="1">
            Zildjian
          </text>
        </svg>
      );

    case 'tagima':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="18" cy="20" r="12" fill="#0369A1" />
          <path d="M12 16H24M18 16V26" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <text x="36" y="27" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="900" fontSize="22" fill="#0369A1" letterSpacing="1">
            TAGIMA
          </text>
        </svg>
      );

    case 'boss':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="6" width="152" height="28" rx="4" fill="#0F172A" />
          <text x="80" y="27" fontFamily="'Arial Black', sans-serif" fontWeight="900" fontSize="23" fill="#3B82F6" textAnchor="middle" letterSpacing="3">
            BOSS
          </text>
        </svg>
      );

    case 'sennheiser':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="8" width="24" height="24" rx="3" fill="#0284C7" />
          <path d="M8 22C12 18 20 22 24 18" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <text x="34" y="26" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="900" fontSize="16" fill="#0369A1" letterSpacing="1">
            SENNHEISER
          </text>
        </svg>
      );

    case 'casio':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <text x="80" y="27" fontFamily="'Arial Black', sans-serif" fontWeight="900" fontSize="24" fill="#003B95" textAnchor="middle" letterSpacing="3">
            CASIO
          </text>
        </svg>
      );

    case 'epiphone':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="18" cy="20" r="12" stroke="#0F172A" strokeWidth="2.5" />
          <text x="18" y="25" fontFamily="Georgia, serif" fontWeight="900" fontSize="16" fill="#0F172A" textAnchor="middle">
            E
          </text>
          <text x="36" y="27" fontFamily="Georgia, serif" fontWeight="800" fontStyle="italic" fontSize="21" fill="#0F172A">
            Epiphone
          </text>
        </svg>
      );

    case 'martin':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <text x="80" y="23" fontFamily="Georgia, serif" fontWeight="900" fontSize="18" fill="#78350F" textAnchor="middle" letterSpacing="1">
            C.F. MARTIN & CO.
          </text>
          <text x="80" y="34" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="700" fontSize="9" fill="#B45309" textAnchor="middle" letterSpacing="2">
            EST. 1833
          </text>
        </svg>
      );

    case 'audiotechnica':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="18" cy="20" r="12" fill="#0284C7" />
          <polygon points="18,12 24,26 12,26" fill="#FFFFFF" />
          <text x="35" y="25" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="14" fill="#0F172A">
            audio-technica
          </text>
        </svg>
      );

    case 'focusrite':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="8" width="24" height="24" rx="4" fill="#DC2626" />
          <circle cx="16" cy="20" r="6" stroke="#FFFFFF" strokeWidth="2.5" />
          <text x="34" y="26" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="900" fontSize="19" fill="#DC2626" letterSpacing="0.5">
            Focusrite
          </text>
        </svg>
      );

    case 'jbl':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="6" width="44" height="28" rx="4" fill="#EA580C" />
          <text x="30" y="27" fontFamily="'Arial Black', sans-serif" fontWeight="900" fontSize="19" fill="#FFFFFF" textAnchor="middle">
            JBL
          </text>
          <text x="60" y="25" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="13" fill="#0F172A" letterSpacing="1">
            PRO SOUND
          </text>
        </svg>
      );

    case 'tama':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="18,6 28,20 18,34 8,20" fill="#B91C1C" />
          <text x="36" y="27" fontFamily="'Arial Black', sans-serif" fontWeight="900" fontSize="23" fill="#0F172A" letterSpacing="2">
            TAMA
          </text>
        </svg>
      );

    case 'mapex':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 28L16 10L24 22L32 10L40 28" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="48" y="27" fontFamily="'Arial Black', sans-serif" fontWeight="900" fontSize="21" fill="#0F172A" letterSpacing="1.5">
            MAPEX
          </text>
        </svg>
      );

    case 'behringer':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="18,6 30,30 6,30" fill="#F59E0B" />
          <circle cx="18" cy="22" r="4" fill="#0F172A" />
          <text x="36" y="26" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="900" fontSize="18" fill="#0F172A">
            behringer
          </text>
        </svg>
      );

    case 'nord':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="6" y="7" width="148" height="26" rx="4" fill="#DC2626" />
          <text x="80" y="27" fontFamily="'Arial Black', sans-serif" fontWeight="900" fontSize="22" fill="#FFFFFF" textAnchor="middle" letterSpacing="3">
            nord
          </text>
        </svg>
      );

    case 'daddario':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="16" cy="20" r="11" fill="#0F172A" />
          <text x="16" y="25" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="900" fontSize="14" fill="#38BDF8" textAnchor="middle">
            D
          </text>
          <text x="34" y="26" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="900" fontSize="19" fill="#0F172A">
            D'Addario
          </text>
        </svg>
      );

    case 'ernieball':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="18" cy="20" r="12" fill="#EA580C" />
          <text x="18" y="24" fontFamily="'Arial Black', sans-serif" fontWeight="900" fontSize="11" fill="#FFFFFF" textAnchor="middle">
            EB
          </text>
          <text x="36" y="26" fontFamily="'Arial Black', sans-serif" fontWeight="900" fontSize="17" fill="#0F172A">
            ERNIE BALL
          </text>
        </svg>
      );

    case 'selmer':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="18" cy="20" r="12" stroke="#1E3A8A" strokeWidth="2.5" />
          <text x="18" y="25" fontFamily="Georgia, serif" fontWeight="900" fontSize="15" fill="#1E3A8A" textAnchor="middle">
            S
          </text>
          <text x="36" y="26" fontFamily="Georgia, serif" fontWeight="800" fontSize="18" fill="#1E3A8A" letterSpacing="1">
            SELMER PARIS
          </text>
        </svg>
      );

    case 'giannini':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="18" cy="20" r="12" fill="#047857" />
          <text x="18" y="25" fontFamily="Georgia, serif" fontWeight="900" fontSize="15" fill="#FFFFFF" textAnchor="middle">
            G
          </text>
          <text x="36" y="27" fontFamily="Georgia, serif" fontWeight="800" fontSize="20" fill="#047857" letterSpacing="0.5">
            Giannini
          </text>
        </svg>
      );

    case 'uniquemusic':
    case 'lmstore':
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="6" width="28" height="28" rx="6" fill="#0F172A" />
          <circle cx="18" cy="20" r="9" fill="#0284C7" />
          <text x="18" y="24" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="900" fontSize="12" fill="#FFFFFF" textAnchor="middle">
            U
          </text>
          <text x="38" y="26" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="900" fontSize="15" fill="#0F172A" letterSpacing="0.5">
            UNIQUE MUSIC
          </text>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 160 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="6" width="28" height="28" rx="6" fill="#1E293B" />
          <text x="18" y="25" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="900" fontSize="14" fill="#38BDF8" textAnchor="middle">
            {type.slice(0, 2).toUpperCase()}
          </text>
          <text x="38" y="26" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="16" fill="#0F172A">
            {type.toUpperCase()}
          </text>
        </svg>
      );
  }
};
