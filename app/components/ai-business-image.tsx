"use client";

import { useState } from "react";

interface AIBusinessImageProps {
  category: string;
  title: string;
  size?: "small" | "medium" | "large";
  className?: string;
}

export function AIBusinessImage({
  category,
  title,
  size = "medium",
  className = ""
}: AIBusinessImageProps) {
  const [imageError, setImageError] = useState(false);

  // 根据分类获取相关的AI/商业/技术图片配置
  const getImageConfig = (category: string) => {
    switch (category) {
      case "GEO":
        return {
          searchTerms: ["search engine optimization", "AI ranking", "digital marketing", "SEO analytics"],
          backupColors: ["#3B82F6", "#8B5CF6", "#06B6D4", "#10B981"]
        };
      case "AI SEO":
        return {
          searchTerms: ["artificial intelligence algorithm", "machine learning data", "neural network", "AI technology"],
          backupColors: ["#8B5CF6", "#6366F1", "#3B82F6", "#14B8A6"]
        };
      case "社交媒体AI":
        return {
          searchTerms: ["social media analytics", "digital marketing strategy", "social network analysis", "influencer marketing"],
          backupColors: ["#EC4899", "#F59E0B", "#EF4444", "#FB923C"]
        };
      case "案例研究":
        return {
          searchTerms: ["business analytics dashboard", "data visualization", "business growth chart", "ROI analysis"],
          backupColors: ["#6366F1", "#8B5CF6", "#EC4899", "#3B82F6"]
        };
      case "竞争分析":
        return {
          searchTerms: ["market analysis chart", "business competition", "competitive intelligence", "market research"],
          backupColors: ["#06B6D4", "#3B82F6", "#6366F1", "#10B981"]
        };
      default:
        return {
          searchTerms: ["artificial intelligence technology", "digital transformation", "business innovation", "tech startup"],
          backupColors: ["#8B5CF6", "#EC4899", "#3B82F6", "#F59E0B"]
        };
    }
  };

  const config = getImageConfig(category);
  const sizeClasses = {
    small: "w-full h-32",
    medium: "w-full h-48",
    large: "w-full h-64 md:h-auto"
  };

  // 生成基于标题的种子值，确保相同标题生成相同的SVG图案
  const generateSeed = (title: string) => {
    // 提供默认值以防止 undefined 错误
    const safeTitle = title || category || 'default';
    let hash = 0;
    for (let i = 0; i < safeTitle.length; i++) {
      hash = safeTitle.charCodeAt(i) + ((hash << 5) - hash);
    }
    return Math.abs(hash);
  };

  // 根据分类生成更具体的图片URL
  const generateImageUrl = (title: string, category: string) => {
    // 使用更可靠的图片源和更通用的搜索关键词
    const categoryKeywords: Record<string, string> = {
      "GEO": "search-optimization,marketing,digital,technology",
      "AI SEO": "artificial-intelligence,machine-learning,algorithm,technology",
      "社交媒体AI": "social-media,digital-marketing,network,analytics",
      "案例研究": "business-analytics,data-visualization,growth,success",
      "竞争分析": "market-analysis,business-intelligence,competition,research"
    };

    const keywords = categoryKeywords[category] || categoryKeywords["GEO"];
    const safeTitle = title || category || 'default';
    const selectedKeyword = keywords.split(',')[generateSeed(safeTitle) % keywords.length];

    // 使用Picsum Photos API，更稳定可靠
    const width = 800;
    const height = 600;

    return `https://picsum.photos/seed/${encodeURIComponent(selectedKeyword)}-${generateSeed(safeTitle)}/${width}/${height}.jpg`;
  };

  // 根据分类获取背景渐变
  const getBackgroundGradient = (category: string) => {
    switch (category) {
      case "GEO":
        return "from-blue-100 via-purple-50 to-pink-100";
      case "AI SEO":
        return "from-purple-100 via-indigo-50 to-blue-100";
      case "社交媒体AI":
        return "from-pink-100 via-orange-50 to-yellow-100";
      case "案例研究":
        return "from-indigo-100 via-purple-50 to-pink-100";
      case "竞争分析":
        return "from-cyan-100 via-blue-50 to-indigo-100";
      default:
        return "from-gray-100 via-purple-50 to-blue-100";
    }
  };

  const imageUrl = generateImageUrl(title, category);
  const seed = generateSeed(title);

  if (imageError) {
    // 备用的SVG技术图案
    return (
      <div className={`${sizeClasses[size]} ${className} bg-gradient-to-br ${getBackgroundGradient(category)} relative overflow-hidden`}>
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300">
          {/* 技术相关的SVG图案 */}
          <defs>
            <linearGradient id={`tech-gradient-${seed}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={config.backupColors[0]} stopOpacity="0.8" />
              <stop offset="50%" stopColor={config.backupColors[1]} stopOpacity="0.6" />
              <stop offset="100%" stopColor={config.backupColors[2]} stopOpacity="0.4" />
            </linearGradient>
            <pattern id={`tech-pattern-${seed}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="2" fill={config.backupColors[3]} opacity="0.3" />
            </pattern>
          </defs>

          {/* 背景图案 */}
          <rect width="400" height="300" fill={`url(#tech-pattern-${seed})`} opacity="0.1" />

          {/* 根据分类生成不同的专业技术图案 */}
          {category === "GEO" && (
            <>
              {/* 搜索引擎优化图表 */}
              {/* 搜索框 */}
              <rect x="150" y="40" width="100" height="40" rx="20" fill="none" stroke={config.backupColors[0]} strokeWidth="3" />
              <circle cx="230" cy="60" r="8" fill={config.backupColors[0]} />
              <line x1="236" y1="66" x2="248" y2="78" stroke={config.backupColors[0]} strokeWidth="3" />

              {/* 排名条形图 */}
              <text x="200" y="120" textAnchor="middle" fill={config.backupColors[1]} fontSize="14" fontWeight="bold">AI 排名分析</text>
              {[1, 2, 3, 4, 5].map((i) => (
                <g key={`rank-${i}`}>
                  <rect
                    x={80 + i * 50}
                    y={200 - (i * 25 + (seed % 20))}
                    width="35"
                    height={i * 25 + (seed % 20)}
                    fill={config.backupColors[i % config.backupColors.length]}
                    opacity="0.8"
                    rx="2"
                  />
                  <text x={97 + i * 50} y={210 - (i * 25 + (seed % 20))} textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">
                    #{i}
                  </text>
                </g>
              ))}

              {/* 增长箭头 */}
              <path d="M 100 250 L 300 250" stroke={config.backupColors[3]} strokeWidth="2" markerEnd="url(#arrowhead-geo)" />
              <defs>
                <marker id="arrowhead-geo" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill={config.backupColors[3]} />
                </marker>
              </defs>
              <text x="200" y="270" textAnchor="middle" fill={config.backupColors[3]} fontSize="12">品牌可见性增长</text>
            </>
          )}

          {category === "AI SEO" && (
            <>
              {/* AI神经网络架构 */}
              <text x="200" y="30" textAnchor="middle" fill={config.backupColors[0]} fontSize="14" fontWeight="bold">AI 算法优化</text>

              {/* 输入层 */}
              {Array.from({ length: 3 }, (_, i) => (
                <circle
                  key={`input-${i}`}
                  cx={80}
                  cy={80 + i * 40}
                  r="12"
                  fill={config.backupColors[0]}
                  opacity="0.9"
                />
              ))}

              {/* 隐藏层 */}
              {Array.from({ length: 4 }, (_, i) => (
                <circle
                  key={`hidden-${i}`}
                  cx={200}
                  cy={60 + i * 35}
                  r="14"
                  fill={config.backupColors[1]}
                  opacity="0.8"
                />
              ))}

              {/* 输出层 */}
              {Array.from({ length: 2 }, (_, i) => (
                <circle
                  key={`output-${i}`}
                  cx={320}
                  cy={90 + i * 40}
                  r="12"
                  fill={config.backupColors[2]}
                  opacity="0.9"
                />
              ))}

              {/* 连接线 */}
              {[
                ...[0, 1, 2].flatMap((i) => [0, 1, 2, 3].map((j) => ({
                  key: `line-${i}-${j}`,
                  x1: 92,
                  y1: 80 + i * 40,
                  x2: 186,
                  y2: 60 + j * 35,
                  stroke: config.backupColors[3],
                  strokeWidth: "1",
                  opacity: "0.3"
                }))),
                ...[0, 1, 2, 3].flatMap((i) => [0, 1].map((j) => ({
                  key: `line-hidden-${i}-${j}`,
                  x1: 214,
                  y1: 60 + i * 35,
                  x2: 308,
                  y2: 90 + j * 40,
                  stroke: config.backupColors[3],
                  strokeWidth: "1",
                  opacity: "0.3"
                })))
              ].map((line) => (
                <line
                  key={line.key}
                  x1={line.x1}
                  y1={line.y1}
                  x2={line.x2}
                  y2={line.y2}
                  stroke={line.stroke}
                  strokeWidth={line.strokeWidth}
                  opacity={line.opacity}
                />
              ))}

              <text x="80" y="200" textAnchor="middle" fill={config.backupColors[0]} fontSize="10">输入</text>
              <text x="200" y="200" textAnchor="middle" fill={config.backupColors[1]} fontSize="10">处理</text>
              <text x="320" y="200" textAnchor="middle" fill={config.backupColors[2]} fontSize="10">输出</text>
            </>
          )}

          {category === "社交媒体AI" && (
            <>
              {/* 社交网络分析图 */}
              <text x="200" y="30" textAnchor="middle" fill={config.backupColors[0]} fontSize="14" fontWeight="bold">社交媒体 AI 分析</text>

              {/* 中心节点 */}
              <circle cx="200" cy="150" r="25" fill={config.backupColors[0]} opacity="0.9" />
              <text x="200" y="155" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">品牌</text>

              {/* 周围的社交媒体节点 */}
              {["抖音", "小红书", "微信", "知乎"].map((platform, i) => {
                const angle = (i * Math.PI * 2) / 4;
                const x = 200 + Math.cos(angle) * 100;
                const y = 150 + Math.sin(angle) * 100;
                return (
                  <g key={`platform-${i}`}>
                    <circle cx={x} cy={y} r="18" fill={config.backupColors[(i + 1) % config.backupColors.length]} opacity="0.8" />
                    <text x={x} y={y + 5} textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">
                      {platform}
                    </text>
                    <line x1="200" y1="150" x2={x} y2={y} stroke={config.backupColors[3]} strokeWidth="2" opacity="0.4" />
                    {/* 影响力指示器 */}
                    <circle cx={x + Math.cos(angle) * 30} cy={y + Math.sin(angle) * 30} r="8" fill={config.backupColors[3]} opacity="0.6" />
                  </g>
                );
              })}

              {/* 数据流动效果 */}
              {Array.from({ length: 8 }, (_, i) => {
                const angle = (i * Math.PI * 2) / 8 + (seed % 360) * Math.PI / 180;
                const radius = 60 + (seed % 40);
                const x = 200 + Math.cos(angle) * radius;
                const y = 150 + Math.sin(angle) * radius;
                return (
                  <circle key={`data-${i}`} cx={x} cy={y} r="3" fill={config.backupColors[3]} opacity="0.6" />
                );
              })}
            </>
          )}

          {category === "案例研究" && (
            <>
              {/* 商业案例分析图表 */}
              <text x="200" y="30" textAnchor="middle" fill={config.backupColors[0]} fontSize="14" fontWeight="bold">成功案例数据分析</text>

              {/* 坐标轴 */}
              <line x1="60" y1="220" x2="340" y2="220" stroke={config.backupColors[0]} strokeWidth="2" />
              <line x1="60" y1="60" x2="60" y2="220" stroke={config.backupColors[0]} strokeWidth="2" />

              {/* Y轴标签 */}
              <text x="45" y="65" textAnchor="end" fill={config.backupColors[0]} fontSize="10">300%</text>
              <text x="45" y="115" textAnchor="end" fill={config.backupColors[0]} fontSize="10">200%</text>
              <text x="45" y="165" textAnchor="end" fill={config.backupColors[0]} fontSize="10">100%</text>
              <text x="45" y="215" textAnchor="end" fill={config.backupColors[0]} fontSize="10">0%</text>

              {/* 柱状图 - 优化前后对比 */}
              {[
                { before: 30, after: 120, label: "流量" },
                { before: 45, after: 180, label: "转化" },
                { before: 25, after: 150, label: "曝光" },
                { before: 60, after: 200, label: "ROI" }
              ].map((data, i) => (
                <g key={`metric-${i}`}>
                  {/* 优化前 */}
                  <rect
                    x={90 + i * 70}
                    y={220 - data.before}
                    width="25"
                    height={data.before}
                    fill={config.backupColors[2]}
                    opacity="0.6"
                    rx="2"
                  />
                  {/* 优化后 */}
                  <rect
                    x={120 + i * 70}
                    y={220 - data.after}
                    width="25"
                    height={data.after}
                    fill={config.backupColors[1]}
                    opacity="0.8"
                    rx="2"
                  />
                  {/* 标签 */}
                  <text x={117 + i * 70} y="240" textAnchor="middle" fill={config.backupColors[0]} fontSize="10">
                    {data.label}
                  </text>
                </g>
              ))}

              {/* 增长趋势线 */}
              <polyline
                points="102,190 172,140 242,90 312,70"
                fill="none"
                stroke={config.backupColors[3]}
                strokeWidth="3"
                opacity="0.9"
              />

              {/* 图例 */}
              <rect x="250" y="80" width="15" height="10" fill={config.backupColors[2]} opacity="0.6" />
              <text x="270" y="88" fill={config.backupColors[0]} fontSize="10">优化前</text>
              <rect x="250" y="95" width="15" height="10" fill={config.backupColors[1]} opacity="0.8" />
              <text x="270" y="103" fill={config.backupColors[0]} fontSize="10">优化后</text>
            </>
          )}

          {category === "竞争分析" && (
            <>
              {/* 竞争分析雷达图 */}
              <text x="200" y="30" textAnchor="middle" fill={config.backupColors[0]} fontSize="14" fontWeight="bold">市场竞争分析</text>

              {/* 雷达图网格 */}
              {[30, 60, 90].map((radius, i) => {
                const topPoint = `200,${200-radius}`;
                const topRightPoint = `${200+radius*0.866},${200-radius*0.5}`;
                const bottomRightPoint = `${200+radius*0.866},${200+radius*0.5}`;
                const bottomPoint = `200,${200+radius}`;
                const bottomLeftPoint = `${200-radius*0.866},${200+radius*0.5}`;
                const topLeftPoint = `${200-radius*0.866},${200-radius*0.5}`;

                return (
                  <polygon
                    key={`grid-${i}`}
                    points={`${topPoint} ${topRightPoint} ${bottomRightPoint} ${bottomPoint} ${bottomLeftPoint} ${topLeftPoint}`}
                    fill="none"
                    stroke={config.backupColors[0]}
                    strokeWidth="1"
                    opacity={0.3 - i * 0.1}
                  />
                );
              })}

              {/* 维度轴线 */}
              {(() => {
                const points = [
                  { x: 200, y: 110 }, // 可见性
                  { x: 278, y: 155 }, // 内容质量
                  { x: 278, y: 245 }, // 技术优化
                  { x: 200, y: 290 }, // 用户体验
                  { x: 122, y: 245 }, // 社交影响
                  { x: 122, y: 155 }  // 品牌权威
                ];
                return points.map((point, i) => (
                  <line
                    key={`axis-${i}`}
                    x1={200}
                    y1={200}
                    x2={point.x}
                    y2={point.y}
                    stroke={config.backupColors[0]}
                    strokeWidth="1"
                    opacity="0.5"
                  />
                ));
              })()}

              {/* 您的品牌数据 */}
              <polygon
                points="200,130 268,165 268,235 200,270 132,235 132,165"
                fill={config.backupColors[1]}
                opacity="0.4"
                stroke={config.backupColors[1]}
                strokeWidth="2"
              />

              {/* 竞品数据 */}
              <polygon
                points="200,150 258,175 258,225 200,250 142,225 142,175"
                fill={config.backupColors[2]}
                opacity="0.3"
                stroke={config.backupColors[2]}
                strokeWidth="2"
              />

              {/* 维度标签 */}
              {(() => {
                const labels = [
                  { x: 200, y: 95, label: "可见性" },
                  { x: 295, y: 155, label: "内容质量" },
                  { x: 295, y: 245, label: "技术优化" },
                  { x: 200, y: 305, label: "用户体验" },
                  { x: 105, y: 245, label: "社交影响" },
                  { x: 105, y: 155, label: "品牌权威" }
                ];
                return labels.map((item, i) => (
                  <text
                    key={`label-${i}`}
                    x={item.x}
                    y={item.y}
                    textAnchor="middle"
                    fill={config.backupColors[0]}
                    fontSize="10"
                    fontWeight="bold"
                  >
                    {item.label}
                  </text>
                ));
              })()}

              {/* 图例 */}
              <rect x="80" y="70" width="12" height="12" fill={config.backupColors[1]} opacity="0.6" />
              <text x="96" y="80" fill={config.backupColors[0]} fontSize="10">您的品牌</text>
              <rect x="80" y="85" width="12" height="12" fill={config.backupColors[2]} opacity="0.6" />
              <text x="96" y="95" fill={config.backupColors[0]} fontSize="10">竞争对手</text>
            </>
          )}

          {/* 默认技术图案 */}
          {(!["GEO", "AI SEO", "社交媒体AI", "案例研究", "竞争分析"].includes(category)) && (
            <>
              {/* 技术线条 */}
              <path d="M 50 150 Q 150 50 250 150 T 350 150" stroke={config.backupColors[0]} strokeWidth="3" fill="none" />
              <circle cx="100" cy="100" r="8" fill={config.backupColors[1]} />
              <circle cx="200" cy="150" r="8" fill={config.backupColors[2]} />
              <circle cx="300" cy="150" r="8" fill={config.backupColors[3]} />
            </>
          )}

          {/* 数据点装饰 */}
          {Array.from({ length: 5 }, (_, i) => (
            <circle
              key={`dot-${i}`}
              cx={50 + (i * 70) + (seed % 20)}
              cy={50 + (seed % 200)}
              r="3"
              fill={config.backupColors[i % config.backupColors.length]}
              opacity="0.6"
            />
          ))}
        </svg>

        {/* 分类标签 */}
        <div className="absolute top-4 right-4">
          <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-purple-600">
            {category}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`${sizeClasses[size]} ${className} relative overflow-hidden`}>
      <img
        src={imageUrl}
        alt={`${category} - ${title}`}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        onError={() => setImageError(true)}
      />

      {/* 如果图像加载成功，添加渐变遮罩 */}
      {!imageError && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      )}

      {/* 分类标签 */}
      <div className="absolute top-4 right-4">
        <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-purple-600 shadow-lg">
          {category}
        </span>
      </div>

      {/* 悬停时显示的技术图标装饰 */}
      <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="flex gap-2">
          {category === "GEO" && (
            <>
              <div className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                  <path fillRule="evenodd" d="M4 5a2 2 0 012-2 1 1 0 000 2H6a2 2 0 100 4h2a2 2 0 100 4h2a1 1 0 100 2 2 2 0 01-2 2H6a2 2 0 01-2-2V5z" clipRule="evenodd" />
                </svg>
              </div>
            </>
          )}
          {category === "AI SEO" && (
            <>
              <div className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm3.293 1.293a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 01-1.414-1.414L7.586 10 5.293 7.707a1 1 0 010-1.414zM11 12a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                </svg>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}