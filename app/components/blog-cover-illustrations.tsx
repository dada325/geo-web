"use client";

// Google Material Design style illustration components for blog covers
// Each illustration uses geometric shapes and Google's color palette

export function GEOIllustration() {
  return (
    <svg viewBox="0 0 800 600" className="w-full h-full">
      <defs>
        <linearGradient id="geo-grad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: "#4285F4", stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: "#34A853", stopOpacity: 1 }} />
        </linearGradient>
        <linearGradient id="geo-grad2" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{ stopColor: "#FBBC04", stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: "#EA4335", stopOpacity: 1 }} />
        </linearGradient>
      </defs>

      {/* Background */}
      <rect width="800" height="600" fill="#F8F9FA" />

      {/* AI Brain concept */}
      <circle cx="400" cy="250" r="120" fill="url(#geo-grad1)" opacity="0.2" />
      <circle cx="400" cy="250" r="90" fill="url(#geo-grad1)" opacity="0.3" />
      <circle cx="400" cy="250" r="60" fill="#4285F4" />

      {/* Connected nodes */}
      <circle cx="280" cy="200" r="30" fill="#34A853" />
      <circle cx="520" cy="200" r="30" fill="#FBBC04" />
      <circle cx="280" cy="300" r="30" fill="#EA4335" />
      <circle cx="520" cy="300" r="30" fill="#4285F4" />

      {/* Connection lines */}
      <line x1="400" y1="250" x2="280" y2="200" stroke="#4285F4" strokeWidth="3" opacity="0.5" />
      <line x1="400" y1="250" x2="520" y2="200" stroke="#4285F4" strokeWidth="3" opacity="0.5" />
      <line x1="400" y1="250" x2="280" y2="300" stroke="#4285F4" strokeWidth="3" opacity="0.5" />
      <line x1="400" y1="250" x2="520" y2="300" stroke="#4285F4" strokeWidth="3" opacity="0.5" />

      {/* Search icon elements */}
      <circle cx="400" cy="450" r="40" fill="none" stroke="#34A853" strokeWidth="6" />
      <line x1="430" y1="480" x2="470" y2="520" stroke="#34A853" strokeWidth="6" strokeLinecap="round" />

      {/* Floating shapes */}
      <rect x="150" y="100" width="60" height="60" rx="10" fill="#FBBC04" opacity="0.6" />
      <circle cx="650" cy="150" r="35" fill="#EA4335" opacity="0.6" />
      <polygon points="200,500 250,450 300,500" fill="#4285F4" opacity="0.6" />
    </svg>
  );
}

export function GEOvsSEOIllustration() {
  return (
    <svg viewBox="0 0 800 600" className="w-full h-full">
      <rect width="800" height="600" fill="#F1F3F4" />

      {/* Two columns comparison */}
      <g>
        {/* SEO side (left) - traditional */}
        <rect x="100" y="150" width="250" height="350" rx="20" fill="#E8F0FE" />
        <text x="225" y="200" fontSize="28" fontWeight="bold" fill="#1A73E8" textAnchor="middle">SEO</text>

        {/* Traditional elements */}
        <circle cx="150" cy="280" r="25" fill="#34A853" />
        <rect x="190" y="255" width="120" height="50" rx="10" fill="#34A853" opacity="0.3" />

        <circle cx="150" cy="360" r="25" fill="#FBBC04" />
        <rect x="190" y="335" width="120" height="50" rx="10" fill="#FBBC04" opacity="0.3" />

        {/* GEO side (right) - modern */}
        <rect x="450" y="150" width="250" height="350" rx="20" fill="#FEF7E0" />
        <text x="575" y="200" fontSize="28" fontWeight="bold" fill="#F9AB00" textAnchor="middle">GEO</text>

        {/* AI elements */}
        <circle cx="500" cy="280" r="25" fill="#EA4335" />
        <circle cx="540" cy="280" r="25" fill="#4285F4" />
        <circle cx="580" cy="280" r="25" fill="#34A853" />
        <path d="M 500 310 Q 540 330 580 310" stroke="#4285F4" strokeWidth="3" fill="none" />

        <circle cx="500" cy="380" r="30" fill="#4285F4" opacity="0.2" />
        <circle cx="500" cy="380" r="20" fill="#4285F4" />
        <text x="550" y="390" fontSize="20" fill="#5F6368">AI</text>
      </g>

      {/* Arrow between */}
      <path d="M 360 325 L 440 325" stroke="#5F6368" strokeWidth="4" strokeDasharray="10,5" />
      <polygon points="440,325 425,315 425,335" fill="#5F6368" />
    </svg>
  );
}

export function ChatGPTIllustration() {
  return (
    <svg viewBox="0 0 800 600" className="w-full h-full">
      <rect width="800" height="600" fill="#19C37D" opacity="0.05" />

      {/* Chat bubbles */}
      <g>
        {/* User bubble */}
        <rect x="450" y="150" width="280" height="80" rx="20" fill="#4285F4" />
        <rect x="460" y="160" width="260" height="20" rx="5" fill="white" opacity="0.3" />
        <rect x="460" y="190" width="200" height="20" rx="5" fill="white" opacity="0.3" />

        {/* AI response bubble */}
        <rect x="70" y="280" width="280" height="120" rx="20" fill="#34A853" />
        <rect x="80" y="290" width="260" height="15" rx="5" fill="white" opacity="0.3" />
        <rect x="80" y="315" width="240" height="15" rx="5" fill="white" opacity="0.3" />
        <rect x="80" y="340" width="220" height="15" rx="5" fill="white" opacity="0.3" />
        <rect x="80" y="365" width="180" height="15" rx="5" fill="white" opacity="0.3" />

        {/* Brand mention highlight */}
        <rect x="120" y="450" width="180" height="60" rx="15" fill="#FBBC04" />
        <circle cx="160" cy="480" r="15" fill="white" />
        <text x="185" y="490" fontSize="24" fontWeight="bold" fill="white">Brand</text>
      </g>

      {/* Sparkles */}
      <circle cx="380" cy="180" r="8" fill="#EA4335" />
      <circle cx="720" cy="320" r="10" fill="#4285F4" />
      <circle cx="150" cy="500" r="6" fill="#34A853" />
    </svg>
  );
}

export function ChinaAIIllustration() {
  return (
    <svg viewBox="0 0 800 600" className="w-full h-full">
      <rect width="800" height="600" fill="#FFF4E5" />

      {/* China map outline (simplified) */}
      <g transform="translate(200, 150)">
        <path d="M 150 50 L 200 80 L 250 100 L 300 120 L 320 180 L 300 240 L 250 260 L 200 250 L 150 230 L 120 200 L 100 150 L 120 100 Z"
              fill="#EA4335" opacity="0.1" stroke="#EA4335" strokeWidth="3" />
      </g>

      {/* AI platform icons in circular arrangement */}
      <g>
        <circle cx="350" cy="200" r="50" fill="#4285F4" />
        <text x="350" y="215" fontSize="20" fontWeight="bold" fill="white" textAnchor="middle">混元</text>

        <circle cx="480" cy="250" r="50" fill="#34A853" />
        <text x="480" y="265" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">豆包</text>

        <circle cx="420" cy="380" r="50" fill="#FBBC04" />
        <text x="420" y="395" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">文心一言</text>

        <circle cx="280" cy="350" r="50" fill="#EA4335" />
        <text x="280" y="365" fontSize="18" fontWeight="bold" fill="white" textAnchor="middle">通义</text>
      </g>

      {/* Connection network */}
      <line x1="350" y1="200" x2="480" y2="250" stroke="#5F6368" strokeWidth="2" opacity="0.3" />
      <line x1="480" y1="250" x2="420" y2="380" stroke="#5F6368" strokeWidth="2" opacity="0.3" />
      <line x1="420" y1="380" x2="280" y2="350" stroke="#5F6368" strokeWidth="2" opacity="0.3" />
      <line x1="280" y1="350" x2="350" y2="200" stroke="#5F6368" strokeWidth="2" opacity="0.3" />

      {/* Flag element */}
      <rect x="600" y="400" width="120" height="80" rx="5" fill="#EA4335" />
      <circle cx="640" cy="430" r="15" fill="#FBBC04" />
      <circle cx="680" cy="420" r="8" fill="#FBBC04" />
      <circle cx="690" cy="445" r="8" fill="#FBBC04" />
      <circle cx="680" cy="460" r="8" fill="#FBBC04" />
      <circle cx="660" cy="455" r="8" fill="#FBBC04" />
    </svg>
  );
}

export function DouyinIllustration() {
  return (
    <svg viewBox="0 0 800 600" className="w-full h-full">
      <rect width="800" height="600" fill="#000000" />

      {/* TikTok/Douyin style */}
      <g>
        {/* Music note */}
        <circle cx="400" cy="200" r="40" fill="#00F2EA" />
        <rect x="440" y="150" width="15" height="100" rx="7" fill="#00F2EA" />
        <circle cx="455" cy="150" r="25" fill="#00F2EA" />

        {/* Glitch effect layers */}
        <circle cx="395" cy="205" r="40" fill="#FE2C55" opacity="0.7" />
        <circle cx="405" cy="195" r="40" fill="#00F2EA" opacity="0.7" />

        {/* Video play symbol */}
        <g transform="translate(300, 350)">
          <rect width="200" height="150" rx="15" fill="#1F1F1F" />
          <polygon points="80,50 80,100 130,75" fill="white" />

          {/* Like heart */}
          <circle cx="170" cy="130" r="15" fill="#FE2C55" />
          <path d="M 170 120 L 175 115 L 180 120 L 170 135 Z M 170 120 L 165 115 L 160 120 L 170 135 Z"
                fill="#FE2C55" />
        </g>

        {/* AI stars/sparkles */}
        <circle cx="200" cy="150" r="10" fill="#00F2EA" opacity="0.8" />
        <circle cx="600" cy="200" r="8" fill="#FE2C55" opacity="0.8" />
        <circle cx="650" cy="400" r="12" fill="#00F2EA" opacity="0.6" />
        <circle cx="150" cy="450" r="6" fill="#FE2C55" opacity="0.8" />
      </g>

      {/* Algorithm waves */}
      <path d="M 0 500 Q 200 480 400 500 T 800 500 L 800 600 L 0 600 Z" fill="#FE2C55" opacity="0.2" />
      <path d="M 0 520 Q 200 500 400 520 T 800 520 L 800 600 L 0 600 Z" fill="#00F2EA" opacity="0.2" />
    </svg>
  );
}

export function ContentStrategyIllustration() {
  return (
    <svg viewBox="0 0 800 600" className="w-full h-full">
      <rect width="800" height="600" fill="#F8F9FA" />

      {/* Document/Content */}
      <g>
        <rect x="200" y="100" width="400" height="450" rx="20" fill="white" stroke="#DADCE0" strokeWidth="2" />

        {/* Title */}
        <rect x="250" y="150" width="200" height="30" rx="5" fill="#4285F4" opacity="0.3" />

        {/* Content lines */}
        <rect x="250" y="210" width="300" height="15" rx="3" fill="#5F6368" opacity="0.2" />
        <rect x="250" y="240" width="280" height="15" rx="3" fill="#5F6368" opacity="0.2" />
        <rect x="250" y="270" width="250" height="15" rx="3" fill="#5F6368" opacity="0.2" />

        {/* AI optimization badges */}
        <circle cx="280" cy="350" r="30" fill="#34A853" />
        <text x="280" y="360" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">AI</text>

        <rect x="340" y="320" width="180" height="60" rx="10" fill="#E8F0FE" />
        <rect x="350" y="335" width="160" height="10" rx="2" fill="#4285F4" opacity="0.4" />
        <rect x="350" y="355" width="140" height="10" rx="2" fill="#34A853" opacity="0.4" />

        {/* Check marks */}
        <circle cx="520" cy="450" r="25" fill="#34A853" />
        <path d="M 510 450 L 517 457 L 530 442" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>

      {/* Floating optimization icons */}
      <circle cx="120" cy="200" r="35" fill="#FBBC04" opacity="0.3" />
      <circle cx="680" cy="250" r="40" fill="#EA4335" opacity="0.3" />
      <polygon points="150,450 180,500 120,500" fill="#4285F4" opacity="0.3" />
    </svg>
  );
}

export function CaseStudyIllustration() {
  return (
    <svg viewBox="0 0 800 600" className="w-full h-full">
      <rect width="800" height="600" fill="#E8F5E9" />

      {/* Growth chart */}
      <g>
        {/* Chart background */}
        <rect x="150" y="150" width="500" height="300" rx="10" fill="white" stroke="#DADCE0" strokeWidth="2" />

        {/* Grid lines */}
        <line x1="150" y1="250" x2="650" y2="250" stroke="#E0E0E0" strokeWidth="1" />
        <line x1="150" y1="350" x2="650" y2="350" stroke="#E0E0E0" strokeWidth="1" />

        {/* Growth line */}
        <path d="M 200 400 L 300 350 L 400 280 L 500 220 L 600 180"
              stroke="#34A853" strokeWidth="6" fill="none" strokeLinecap="round" />

        {/* Area under curve */}
        <path d="M 200 400 L 300 350 L 400 280 L 500 220 L 600 180 L 600 450 L 200 450 Z"
              fill="#34A853" opacity="0.2" />

        {/* Data points */}
        <circle cx="200" cy="400" r="8" fill="#EA4335" />
        <circle cx="300" cy="350" r="8" fill="#FBBC04" />
        <circle cx="400" cy="280" r="8" fill="#4285F4" />
        <circle cx="500" cy="220" r="8" fill="#34A853" />
        <circle cx="600" cy="180" r="12" fill="#34A853" />

        {/* Success indicator */}
        <text x="600" y="150" fontSize="48" fontWeight="bold" fill="#34A853" textAnchor="middle">+300%</text>

        {/* Timeline labels */}
        <text x="200" y="480" fontSize="14" fill="#5F6368" textAnchor="middle">月1</text>
        <text x="400" y="480" fontSize="14" fill="#5F6368" textAnchor="middle">月2</text>
        <text x="600" y="480" fontSize="14" fill="#5F6368" textAnchor="middle">月3</text>
      </g>

      {/* Trophy/success icon */}
      <g transform="translate(650, 50)">
        <circle cx="50" cy="50" r="45" fill="#FBBC04" opacity="0.2" />
        <path d="M 50 30 L 40 50 L 50 65 L 60 50 Z" fill="#FBBC04" />
        <rect x="45" y="65" width="10" height="15" fill="#FBBC04" />
        <rect x="38" y="80" width="24" height="5" rx="2" fill="#FBBC04" />
      </g>
    </svg>
  );
}

export function CompetitorAnalysisIllustration() {
  return (
    <svg viewBox="0 0 800 600" className="w-full h-full">
      <rect width="800" height="600" fill="#F3E5F5" />

      {/* Comparison bars */}
      <g>
        {/* Your brand */}
        <rect x="100" y="150" width="250" height="80" rx="10" fill="#4285F4" />
        <text x="225" y="200" fontSize="24" fontWeight="bold" fill="white" textAnchor="middle">您的品牌</text>

        {/* Bar value */}
        <rect x="100" y="250" width="180" height="40" rx="5" fill="#4285F4" />
        <text x="290" y="277" fontSize="20" fontWeight="bold" fill="#4285F4">75%</text>

        {/* Competitor 1 */}
        <rect x="450" y="150" width="250" height="80" rx="10" fill="#EA4335" opacity="0.7" />
        <text x="575" y="200" fontSize="24" fontWeight="bold" fill="white" textAnchor="middle">竞品 A</text>

        <rect x="450" y="250" width="150" height="40" rx="5" fill="#EA4335" opacity="0.7" />
        <text x="610" y="277" fontSize="20" fontWeight="bold" fill="#EA4335">62%</text>

        {/* Competitor 2 */}
        <rect x="100" y="350" width="250" height="80" rx="10" fill="#FBBC04" opacity="0.7" />
        <text x="225" y="400" fontSize="24" fontWeight="bold" fill="white" textAnchor="middle">竞品 B</text>

        <rect x="100" y="450" width="120" height="40" rx="5" fill="#FBBC04" opacity="0.7" />
        <text x="230" y="477" fontSize="20" fontWeight="bold" fill="#FBBC04">48%</text>

        {/* Competitor 3 */}
        <rect x="450" y="350" width="250" height="80" rx="10" fill="#34A853" opacity="0.7" />
        <text x="575" y="400" fontSize="24" fontWeight="bold" fill="white" textAnchor="middle">竞品 C</text>

        <rect x="450" y="450" width="90" height="40" rx="5" fill="#34A853" opacity="0.7" />
        <text x="550" y="477" fontSize="20" fontWeight="bold" fill="#34A853">35%</text>
      </g>

      {/* Analytics icon */}
      <circle cx="750" cy="50" r="35" fill="#7C4DFF" />
      <path d="M 740 50 L 745 55 L 755 40" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

// Component mapping for easy access
export const blogIllustrations = {
  geo: GEOIllustration,
  geoVsSeo: GEOvsSEOIllustration,
  chatgpt: ChatGPTIllustration,
  chinaAI: ChinaAIIllustration,
  douyin: DouyinIllustration,
  contentStrategy: ContentStrategyIllustration,
  caseStudy: CaseStudyIllustration,
  competitorAnalysis: CompetitorAnalysisIllustration,
};
