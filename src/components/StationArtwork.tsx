import { useState } from 'react';
import type { ClusterId, Station } from '../types/station';

interface StationArtworkProps {
  station: Station;
  className?: string;
}

const CLUSTER_GRADIENTS: Record<ClusterId, { from: string; mid: string; to: string; accent: string }> = {
  'cum-1': {
    from: '#0B3D3A',
    mid: '#137A6F',
    to: '#1E5B53',
    accent: '#C9962E',
  },
  'cum-2': {
    from: '#3E2B0D',
    mid: '#8A6414',
    to: '#B07A1C',
    accent: '#F6EBCB',
  },
  'cum-3': {
    from: '#0E3547',
    mid: '#1F6F8B',
    to: '#164E63',
    accent: '#C9962E',
  },
};

function StationMotif({ code, accent }: { code: string; accent: string }) {
  switch (code) {
    case '01': // Núi Ngăm - Quartz SiO2 crystal & mountain ridge
      return (
        <g>
          <path d="M20 190 L95 95 L155 155 L220 75 L310 190 Z" fill="rgba(251,248,241,0.12)" />
          <path d="M55 190 L130 105 L205 190 Z" fill="rgba(251,248,241,0.18)" />
          {/* Hexagonal quartz prism */}
          <polygon points="215,34 240,48 240,78 215,92 190,78 190,48" fill="none" stroke={accent} strokeWidth="2.2" />
          <polygon points="215,44 231,53 231,73 215,82 199,73 199,53" fill="rgba(201,150,46,0.18)" />
          <circle cx="215" cy="63" r="4" fill="#FBF8F1" />
        </g>
      );
    case '02': // Tràng An - Karst arches & CaCO3 trigonal planar
      return (
        <g>
          <path d="M10 165 Q80 65 140 165 Q195 75 265 165 L310 165 L310 195 L10 195 Z" fill="rgba(251,248,241,0.15)" />
          <path d="M60 165 Q95 118 130 165" fill="rgba(11,61,58,0.55)" />
          <path d="M15 174 Q160 164 305 174" stroke={accent} strokeWidth="1.8" fill="none" opacity="0.85" />
          {/* Trigonal planar CO3 */}
          <circle cx="238" cy="62" r="6" fill={accent} />
          <circle cx="238" cy="34" r="4.5" fill="#FBF8F1" />
          <circle cx="213" cy="77" r="4.5" fill="#FBF8F1" />
          <circle cx="263" cy="77" r="4.5" fill="#FBF8F1" />
          <line x1="238" y1="62" x2="238" y2="34" stroke="#FBF8F1" strokeWidth="1.6" />
          <line x1="238" y1="62" x2="213" y2="77" stroke="#FBF8F1" strokeWidth="1.6" />
          <line x1="238" y1="62" x2="263" y2="77" stroke="#FBF8F1" strokeWidth="1.6" />
        </g>
      );
    case '03': // Tam Chúc - Pagoda roof, lake & H2O geometry
      return (
        <g>
          <path d="M70 150 L110 120 L150 150 Z" fill="rgba(251,248,241,0.2)" />
          <rect x="92" y="150" width="36" height="22" fill="rgba(251,248,241,0.14)" />
          <path d="M20 176 Q90 168 160 176 T300 176" stroke="rgba(251,248,241,0.45)" strokeWidth="1.8" fill="none" />
          {/* H2O bent molecule */}
          <circle cx="225" cy="56" r="10" fill={accent} />
          <circle cx="201" cy="78" r="6" fill="#FBF8F1" />
          <circle cx="249" cy="78" r="6" fill="#FBF8F1" />
          <line x1="225" y1="56" x2="201" y2="78" stroke="#FBF8F1" strokeWidth="2" />
          <line x1="225" y1="56" x2="249" y2="78" stroke="#FBF8F1" strokeWidth="2" />
        </g>
      );
    case '04': // Đúc đồng Tống Xá - Bronze drum motif & metallic lattice
      return (
        <g>
          <circle cx="160" cy="108" r="56" fill="none" stroke={accent} strokeWidth="2" opacity="0.7" />
          <circle cx="160" cy="108" r="38" fill="rgba(201,150,46,0.16)" stroke="#FBF8F1" strokeWidth="1.4" opacity="0.85" />
          <polygon points="160,82 167,101 187,101 171,113 177,132 160,120 143,132 149,113 133,101 153,101" fill={accent} opacity="0.9" />
          <circle cx="62" cy="58" r="5" fill="#FBF8F1" opacity="0.75" />
          <circle cx="84" cy="58" r="5" fill={accent} opacity="0.9" />
          <circle cx="73" cy="77" r="5" fill="#FBF8F1" opacity="0.75" />
        </g>
      );
    case '05': // Lụa Cổ Chất - Flowing silk & protein peptide wave
      return (
        <g>
          <path d="M10 135 Q90 80 160 128 T310 115" fill="none" stroke="#FBF8F1" strokeWidth="2.5" opacity="0.75" />
          <path d="M10 152 Q95 96 165 144 T310 132" fill="none" stroke={accent} strokeWidth="2" opacity="0.85" />
          <path d="M10 168 Q100 114 170 160 T310 150" fill="none" stroke="#FBF8F1" strokeWidth="1.4" opacity="0.45" />
          <circle cx="95" cy="104" r="5" fill={accent} />
          <circle cx="165" cy="136" r="5" fill="#FBF8F1" />
          <circle cx="238" cy="116" r="5" fill={accent} />
        </g>
      );
    case '06': // Cói Kim Sơn - Woven sedge & cellulose hexose ring
      return (
        <g>
          <line x1="40" y1="185" x2="88" y2="95" stroke="rgba(251,248,241,0.5)" strokeWidth="3" strokeLinecap="round" />
          <line x1="65" y1="185" x2="108" y2="85" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="90" y1="185" x2="128" y2="102" stroke="rgba(251,248,241,0.4)" strokeWidth="2.5" strokeLinecap="round" />
          {/* Cellulose linked hexoses */}
          <polygon points="182,56 198,46 214,56 214,74 198,84 182,74" fill="rgba(251,248,241,0.16)" stroke="#FBF8F1" strokeWidth="1.8" />
          <line x1="214" y1="65" x2="230" y2="65" stroke={accent} strokeWidth="2" />
          <polygon points="230,56 246,46 262,56 262,74 246,84 230,74" fill="rgba(251,248,241,0.16)" stroke="#FBF8F1" strokeWidth="1.8" />
        </g>
      );
    case '07': // Hạt gạo quê hương - Rice grains & amylose helix
      return (
        <g>
          <path d="M55 182 Q75 110 125 66" fill="none" stroke={accent} strokeWidth="2.4" />
          <ellipse cx="92" cy="102" rx="10" ry="4.5" transform="rotate(-35 92 102)" fill="#FBF8F1" opacity="0.85" />
          <ellipse cx="108" cy="84" rx="10" ry="4.5" transform="rotate(-40 108 84)" fill="#FBF8F1" opacity="0.85" />
          <ellipse cx="78" cy="122" rx="10" ry="4.5" transform="rotate(-30 78 122)" fill={accent} />
          {/* Starch spiral */}
          <path d="M175 68 C195 42, 215 94, 235 68 C255 42, 275 94, 288 68" fill="none" stroke="#FBF8F1" strokeWidth="2.2" />
        </g>
      );
    case '08': // Nghề muối vùng biển - Salt pans & cubic NaCl crystal
      return (
        <g>
          <polygon points="20,175 95,140 205,140 140,175" fill="rgba(251,248,241,0.14)" stroke="rgba(251,248,241,0.35)" strokeWidth="1.4" />
          <polygon points="150,175 215,140 300,140 250,175" fill="rgba(251,248,241,0.2)" stroke="rgba(251,248,241,0.35)" strokeWidth="1.4" />
          {/* Isometric NaCl cube */}
          <rect x="200" y="42" width="44" height="44" fill="rgba(251,248,241,0.14)" stroke="#FBF8F1" strokeWidth="1.8" />
          <rect x="216" y="56" width="44" height="44" fill="none" stroke={accent} strokeWidth="1.8" />
          <line x1="200" y1="42" x2="216" y2="56" stroke="#FBF8F1" strokeWidth="1.4" />
          <line x1="244" y1="42" x2="260" y2="56" stroke="#FBF8F1" strokeWidth="1.4" />
          <line x1="200" y1="86" x2="216" y2="100" stroke="#FBF8F1" strokeWidth="1.4" />
          <line x1="244" y1="86" x2="260" y2="100" stroke="#FBF8F1" strokeWidth="1.4" />
        </g>
      );
    case '09': // Nước mắm truyền thống - Fermentation jars & amino bond
      return (
        <g>
          <path d="M68 112 C52 126, 52 162, 68 176 L104 176 C120 162, 120 126, 104 112 Z" fill="rgba(251,248,241,0.2)" stroke="#FBF8F1" strokeWidth="1.8" />
          <rect x="74" y="102" width="24" height="10" rx="3" fill={accent} />
          {/* Amino acid nodes */}
          <circle cx="192" cy="70" r="7" fill={accent} />
          <circle cx="226" cy="52" r="6" fill="#FBF8F1" />
          <circle cx="256" cy="74" r="7" fill="#FBF8F1" />
          <line x1="192" y1="70" x2="226" y2="52" stroke="#FBF8F1" strokeWidth="2" />
          <line x1="226" y1="52" x2="256" y2="74" stroke="#FBF8F1" strokeWidth="2" />
        </g>
      );
    case '10': // Rừng ngập mặn Xuân Thủy - Mangrove roots & estuary filtration
      return (
        <g>
          <path d="M120 105 Q92 138 72 178" fill="none" stroke="#FBF8F1" strokeWidth="2.5" />
          <path d="M120 105 Q120 142 120 178" fill="none" stroke="#FBF8F1" strokeWidth="2.5" />
          <path d="M120 105 Q148 138 168 178" fill="none" stroke="#FBF8F1" strokeWidth="2.5" />
          <circle cx="120" cy="78" r="30" fill="rgba(251,248,241,0.16)" stroke={accent} strokeWidth="1.8" />
          <path d="M30 176 Q160 164 290 176" stroke={accent} strokeWidth="1.8" fill="none" />
          <circle cx="238" cy="64" r="5" fill={accent} />
          <circle cx="262" cy="82" r="4" fill="#FBF8F1" />
          <circle cx="222" cy="88" r="4" fill="#FBF8F1" />
        </g>
      );
    case '11': // Rừng Cúc Phương - Ancient canopy & photosynthesis cycle
      return (
        <g>
          <circle cx="95" cy="112" r="42" fill="rgba(251,248,241,0.14)" />
          <circle cx="145" cy="98" r="50" fill="rgba(251,248,241,0.18)" />
          <rect x="122" y="130" width="12" height="52" fill="rgba(251,248,241,0.35)" />
          {/* Photosynthesis ring */}
          <circle cx="242" cy="68" r="24" fill="none" stroke={accent} strokeWidth="2" strokeDasharray="5 4" />
          <circle cx="242" cy="68" r="8" fill="#FBF8F1" opacity="0.9" />
        </g>
      );
    default: // 12: Gốm Bồ Bát - Ceramic vessel & silicate tetrahedron
      return (
        <g>
          <path d="M88 88 L112 88 L118 110 C134 126, 132 162, 114 176 L86 176 C68 162, 66 126, 82 110 Z" fill="rgba(251,248,241,0.2)" stroke="#FBF8F1" strokeWidth="1.8" />
          <path d="M78 134 Q100 142 122 134" fill="none" stroke={accent} strokeWidth="2" />
          {/* Silicate tetrahedron */}
          <polygon points="236,36 206,86 266,86" fill="rgba(201,150,46,0.2)" stroke={accent} strokeWidth="2" />
          <circle cx="236" cy="68" r="5" fill="#FBF8F1" />
        </g>
      );
  }
}

export function StationArtwork({ station, className = '' }: StationArtworkProps) {
  const [imageError, setImageError] = useState(false);
  const palette = CLUSTER_GRADIENTS[station.clusterId];
  const hasExternalOrAssetImage =
    !imageError &&
    (station.coverImage.startsWith('/') || station.coverImage.startsWith('http'));

  if (hasExternalOrAssetImage) {
    return (
      <div className={`relative overflow-hidden bg-[var(--primary-900)] ${className}`}>
        <img
          src={station.coverImage}
          alt={`${station.title} - ${station.subtitle}`}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(135deg, ${palette.from} 0%, ${palette.mid} 58%, ${palette.to} 100%)`,
      }}
    >
      <svg
        viewBox="0 0 320 200"
        className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105"
        role="img"
        aria-label={`Minh họa trạm ${station.title} - ${station.subtitle}`}
      >
        <defs>
          <pattern id={`grid-${station.code}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(251,248,241,0.06)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="320" height="200" fill={`url(#grid-${station.code})`} />
        <StationMotif code={station.code} accent={palette.accent} />
      </svg>
    </div>
  );
}
