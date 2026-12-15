import React from 'react';
import { SilhouetteType } from '../data/garments';

interface GarmentSketchProps {
  silhouette: SilhouetteType;
  weightGrams: number;
  fabricGsm: number;
  className?: string;
  compact?: boolean;
}

export const GarmentSketch: React.FC<GarmentSketchProps> = ({
  silhouette,
  weightGrams,
  fabricGsm,
  className = '',
  compact = false,
}) => {
  const renderSketch = () => {
    switch (silhouette) {
      case 'aodai-slim':
        return (
          <g stroke="#141413" strokeLinecap="round" strokeLinejoin="round">
            {/* Wide-leg trousers peeking at bottom */}
            <path
              d="M 102 152 L 92 222 L 116 222 L 120 170 L 124 222 L 148 222 L 138 152"
              fill="#ece7de"
              strokeWidth="1.4"
            />
            {/* Standing mandarin collar */}
            <path d="M 110 26 L 130 26 L 132 34 L 108 34 Z" fill="#faf8f5" strokeWidth="1.5" />
            {/* Raglan sleeves & slim tunic bodice + flowing front/back panels */}
            <path
              d="M 108 34 L 74 48 L 62 118 L 76 121 L 88 64 L 94 102 L 82 198 L 158 198 L 146 102 L 152 64 L 164 121 L 178 118 L 166 48 L 132 34 Z"
              fill="#faf8f5"
              strokeWidth="1.6"
            />
            {/* Raglan seam & diagonal side closure */}
            <path d="M 108 34 L 94 64" fill="none" strokeWidth="1" strokeDasharray="3 2" />
            <path d="M 132 34 L 146 64" fill="none" strokeWidth="1" strokeDasharray="3 2" />
            <path d="M 131 34 L 145 49 L 145 102" fill="none" strokeWidth="1.2" />
            {/* Side slit lines */}
            <line x1="94" y1="102" x2="90" y2="198" strokeWidth="0.9" stroke="#7f1d1d" />
            <line x1="146" y1="102" x2="150" y2="198" strokeWidth="0.9" stroke="#7f1d1d" />
          </g>
        );

      case 'tailored-blazer':
        return (
          <g stroke="#141413" strokeLinecap="round" strokeLinejoin="round">
            {/* Main double-breasted jacket body */}
            <path
              d="M 102 32 L 72 44 L 58 136 L 75 138 L 84 74 L 84 176 L 156 176 L 156 74 L 165 138 L 182 136 L 168 44 L 138 32 L 120 72 Z"
              fill="#faf8f5"
              strokeWidth="1.6"
            />
            {/* Peak lapels */}
            <path d="M 102 32 L 92 52 L 106 58 L 120 96 L 134 58 L 148 52 L 138 32" fill="#ece7de" strokeWidth="1.4" />
            {/* Double-breasted overlap & 6 buttons */}
            <line x1="126" y1="96" x2="126" y2="176" strokeWidth="1.2" />
            <circle cx="109" cy="108" r="2.2" fill="#141413" />
            <circle cx="132" cy="108" r="2.2" fill="#141413" />
            <circle cx="109" cy="128" r="2.2" fill="#141413" />
            <circle cx="132" cy="128" r="2.2" fill="#141413" />
            <circle cx="109" cy="148" r="2.2" fill="#141413" />
            <circle cx="132" cy="148" r="2.2" fill="#141413" />
            {/* Flap pockets & princess darts */}
            <rect x="89" y="136" width="16" height="5" fill="#ece7de" strokeWidth="1.1" />
            <rect x="135" y="136" width="16" height="5" fill="#ece7de" strokeWidth="1.1" />
            <line x1="97" y1="74" x2="97" y2="134" strokeWidth="0.8" strokeDasharray="2 2" />
            <line x1="143" y1="74" x2="143" y2="134" strokeWidth="0.8" strokeDasharray="2 2" />
          </g>
        );

      case 'haori-drape':
        return (
          <g stroke="#141413" strokeLinecap="round" strokeLinejoin="round">
            {/* Wide kimono sleeves & boxy body */}
            <path
              d="M 104 34 L 48 48 L 46 116 L 80 116 L 80 176 L 160 176 L 160 116 L 194 116 L 192 48 L 136 34 L 120 46 Z"
              fill="#faf8f5"
              strokeWidth="1.6"
            />
            {/* Flat collar band */}
            <path d="M 104 34 L 114 176 L 126 176 L 136 34" fill="#ece7de" strokeWidth="1.3" />
            {/* Center front tie cord */}
            <line x1="114" y1="96" x2="126" y2="96" stroke="#7f1d1d" strokeWidth="1.6" />
            <path d="M 120 96 L 115 118 M 120 96 L 125 118" stroke="#7f1d1d" strokeWidth="1.1" />
            {/* Architectural pleats on right side */}
            <line x1="134" y1="54" x2="131" y2="176" strokeWidth="1" />
            <line x1="143" y1="46" x2="141" y2="176" strokeWidth="1" />
            <line x1="152" y1="48" x2="151" y2="176" strokeWidth="1" />
            <line x1="168" y1="45" x2="168" y2="116" strokeWidth="0.9" strokeDasharray="2 2" />
          </g>
        );

      case 'long-overcoat':
        return (
          <g stroke="#141413" strokeLinecap="round" strokeLinejoin="round">
            {/* Full-length coat */}
            <path
              d="M 103 28 L 70 42 L 56 144 L 74 146 L 83 78 L 78 214 L 162 214 L 157 78 L 166 146 L 184 144 L 170 42 L 137 28 L 120 76 Z"
              fill="#faf8f5"
              strokeWidth="1.6"
            />
            {/* Notched lapels */}
            <path
              d="M 103 28 L 93 52 L 103 56 L 96 68 L 120 94 L 144 68 L 137 56 L 147 52 L 137 28"
              fill="#ece7de"
              strokeWidth="1.3"
            />
            {/* Single-breasted closure */}
            <line x1="120" y1="94" x2="120" y2="214" strokeWidth="1.2" />
            <circle cx="120" cy="108" r="2.2" fill="#141413" />
            <circle cx="120" cy="132" r="2.2" fill="#141413" />
            <circle cx="120" cy="156" r="2.2" fill="#141413" />
            {/* Patch/flap pockets */}
            <path d="M 86 144 L 108 144 L 108 168 L 86 168 Z" fill="#ece7de" strokeWidth="1.1" />
            <path d="M 132 144 L 154 144 L 154 168 L 132 168 Z" fill="#ece7de" strokeWidth="1.1" />
          </g>
        );

      case 'pleated-dress':
        return (
          <g stroke="#141413" strokeLinecap="round" strokeLinejoin="round">
            {/* Fitted bodice & sleeves */}
            <path
              d="M 104 34 L 78 44 L 68 98 L 82 100 L 90 66 L 94 98 L 146 98 L 150 66 L 158 100 L 172 98 L 162 44 L 136 34 L 120 48 Z"
              fill="#faf8f5"
              strokeWidth="1.5"
            />
            {/* High waist seam */}
            <line x1="94" y1="98" x2="146" y2="98" stroke="#7f1d1d" strokeWidth="1.4" />
            {/* Flowing pleated / tiered skirt */}
            <path
              d="M 94 98 L 68 208 Q 120 220 172 208 L 146 98 Z"
              fill="#faf8f5"
              strokeWidth="1.6"
            />
            {/* Tier & pleat drape lines */}
            <path d="M 80 154 Q 120 164 160 154" fill="none" strokeWidth="1.1" strokeDasharray="3 2" />
            <line x1="104" y1="98" x2="90" y2="211" strokeWidth="0.9" />
            <line x1="115" y1="98" x2="110" y2="213" strokeWidth="0.9" />
            <line x1="125" y1="98" x2="130" y2="213" strokeWidth="0.9" />
            <line x1="136" y1="98" x2="150" y2="211" strokeWidth="0.9" />
          </g>
        );

      case 'work-knit-jacket':
        return (
          <g stroke="#141413" strokeLinecap="round" strokeLinejoin="round">
            {/* Boxy jacket / textured knit */}
            <path
              d="M 102 34 L 72 44 L 58 134 L 74 136 L 84 74 L 84 156 L 156 156 L 156 74 L 166 136 L 182 134 L 168 44 L 138 34 Z"
              fill="#faf8f5"
              strokeWidth="1.6"
            />
            {/* Collar */}
            <path d="M 102 34 L 96 48 L 120 42 L 144 48 L 138 34" fill="#ece7de" strokeWidth="1.3" />
            {/* Center placket & vertical seam V-lines */}
            <line x1="120" y1="42" x2="120" y2="156" strokeWidth="1.2" />
            <line x1="92" y1="74" x2="98" y2="146" strokeWidth="1" />
            <line x1="148" y1="74" x2="142" y2="146" strokeWidth="1" />
            {/* Chest pockets */}
            <rect x="92" y="68" width="18" height="22" fill="#ece7de" strokeWidth="1.1" />
            <rect x="130" y="68" width="18" height="22" fill="#ece7de" strokeWidth="1.1" />
            {/* Hem waistband */}
            <rect x="84" y="146" width="72" height="10" fill="#ece7de" strokeWidth="1.2" />
          </g>
        );
    }
  };

  return (
    <svg
      viewBox={compact ? '35 20 170 210' : '20 16 200 218'}
      className={`w-full h-auto select-none ${className}`}
      role="img"
      aria-label={`Phác thảo kỹ thuật kiểu dáng ${silhouette}, trọng lượng ${weightGrams}g, định lượng vải ${fabricGsm} GSM`}
    >
      {/* Center symmetry axis */}
      {!compact && (
        <line
          x1="120"
          y1="20"
          x2="120"
          y2="228"
          stroke="#a8a29e"
          strokeWidth="0.7"
          strokeDasharray="3 3"
        />
      )}

      {renderSketch()}

      {/* Technical Fabric / Weight Callout */}
      {!compact && (
        <g>
          <line x1="186" y1="40" x2="186" y2="210" stroke="#7f1d1d" strokeWidth="0.9" />
          <circle cx="186" cy="40" r="1.8" fill="#7f1d1d" />
          <circle cx="186" cy="210" r="1.8" fill="#7f1d1d" />
          <text
            x="194"
            y="122"
            className="fill-[#7f1d1d] font-mono text-[8px] font-medium"
          >
            {weightGrams}g
          </text>
          <text
            x="194"
            y="133"
            className="fill-stone-500 font-mono text-[7px]"
          >
            {fabricGsm} GSM
          </text>
        </g>
      )}
    </svg>
  );
};
