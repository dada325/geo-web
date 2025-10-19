"use client";

import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { Database, Zap, Brain, FileCode, Target, BarChart3 } from "lucide-react";

export function TechStack() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  // 视差滚动效果
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  const techCards = [
    {
      icon: Database,
      title: "混合检索架构",
      subtitle: "Hybrid Retrieval",
      description: "结合多种检索技术，确保你的内容在 AI 搜索中被准确找到。",
      benefits: [
        "提升长尾问题的可见率",
        "保证品牌内容在复杂查询中的高召回",
        "优化内容在 AI 引擎中的匹配精度"
      ],
      tagline: "让你的内容在 AI 搜索中不被遗忘",
      gradient: "from-blue-500 to-cyan-500",
      accentColor: "#3b82f6"
    },
    {
      icon: Brain,
      title: "智能语义理解",
      subtitle: "Semantic Intelligence",
      description: "深度理解内容语义，让 AI 准确把握你的品牌特点和核心价值。",
      benefits: [
        "提升语义可见度与相关度",
        "让 AI 引擎更准确理解品牌定位",
        "增强内容在不同场景下的适配性"
      ],
      tagline: "让 AI 真正理解你的品牌",
      gradient: "from-purple-500 to-pink-500",
      accentColor: "#a855f7"
    },
    {
      icon: Zap,
      title: "实时优化引擎",
      subtitle: "Real-time Optimization",
      description: "持续监测和优化，确保你的内容始终保持在 AI 搜索结果的最佳位置。",
      benefits: [
        "实时跟踪内容表现",
        "动态调整优化策略",
        "快速响应 AI 算法变化"
      ],
      tagline: "更快、更精准地被 AI 找到",
      gradient: "from-yellow-500 to-orange-500",
      accentColor: "#f59e0b"
    },
    {
      icon: FileCode,
      title: "内容智能转换",
      subtitle: "Content Transformation",
      description: "自动将内容优化为 AI 最易理解和引用的格式。",
      benefits: [
        "提升内容在 AI 答案中的出现概率",
        "增强内容的可引用性",
        "支持多平台自动适配"
      ],
      tagline: "让你的内容被 AI 优先选择",
      gradient: "from-green-500 to-emerald-500",
      accentColor: "#10b981"
    },
    {
      icon: Target,
      title: "精准排序优化",
      subtitle: "Precision Ranking",
      description: "确保你的内容在 AI 生成的答案中获得最佳排位。",
      benefits: [
        "提升被引用率",
        "增强品牌答案的权威性",
        "减少错误引用和信息偏差"
      ],
      tagline: "让 AI 的答案里，有你的名字",
      gradient: "from-red-500 to-rose-500",
      accentColor: "#ef4444"
    },
    {
      icon: BarChart3,
      title: "智能数据分析",
      subtitle: "Intelligence Analytics",
      description: "全方位追踪你在 AI 世界的可见度，提供可执行的优化建议。",
      benefits: [
        "实时监控品牌在 AI 平台的表现",
        "发现内容优化机会",
        "量化 GEO 投资回报"
      ],
      tagline: "用数据驱动 AI 可见度提升",
      gradient: "from-indigo-500 to-violet-500",
      accentColor: "#6366f1"
    }
  ];

  // 移动端自动轮播
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % techCards.length);
    }, 4000); // 每4秒切换一次

    return () => clearInterval(interval);
  }, [techCards.length]);

  const activeCard = techCards[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="py-24 px-4 relative overflow-hidden"
      style={{ backgroundColor: 'var(--md-sys-color-surface-container-lowest)' }}
    >
      {/* 视差滚动背景 */}
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{ y: backgroundY }}
      >
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-tertiary/20 rounded-full blur-3xl" />
      </motion.div>

      {/* 内容区域 */}
      <motion.div
        className="max-w-7xl mx-auto relative z-10"
        style={{ y: contentY }}
      >
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 mb-6 md-elevation-1" style={{
            backgroundColor: 'var(--md-sys-color-surface-container-high)',
            borderRadius: 'var(--md-sys-shape-corner-full)',
            border: '1px solid var(--md-sys-color-outline-variant)'
          }}>
            <span className="md-typescale-label-large" style={{ color: 'var(--md-sys-color-primary)' }}>
              核心技术能力
            </span>
          </div>

          <h2 className="md-typescale-display-large mb-6" style={{ color: 'var(--md-sys-color-on-surface)' }}>
            专注<span style={{ color: 'var(--md-sys-color-primary)' }}>效果提升</span>而非技术炫耀
          </h2>

          <p className="md-typescale-title-large max-w-4xl mx-auto mb-4" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>
            我们的每个能力模块都直接对应 GEO 效果的提升，让你的品牌在 AI 搜索中脱颖而出
          </p>
        </motion.div>

        {/* Desktop: Two Column Layout */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="hidden lg:grid lg:grid-cols-5 gap-8"
        >
          {/* Left Side - Tech List (Desktop only) */}
          <div className="lg:col-span-2 space-y-2">
            {techCards.map((card, index) => {
              const isActive = activeIndex === index;
              const Icon = card.icon;

              return (
                <motion.div
                  key={index}
                  onHoverStart={() => setActiveIndex(index)}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className={`group cursor-pointer p-6 rounded-xl transition-all duration-300 ${
                    isActive ? 'md-elevation-3' : 'md-elevation-1 hover:md-elevation-2'
                  }`}
                  style={{
                    backgroundColor: isActive
                      ? 'var(--md-sys-color-primary-container)'
                      : 'var(--md-sys-color-surface-container)',
                    border: `2px solid ${isActive ? card.accentColor : 'transparent'}`
                  }}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-3 rounded-lg transition-all duration-300 ${
                        isActive ? 'scale-110' : ''
                      }`}
                      style={{
                        backgroundColor: isActive ? card.accentColor : 'var(--md-sys-color-surface-container-high)',
                        color: isActive ? 'white' : card.accentColor
                      }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>

                    <div className="flex-1">
                      <h3
                        className={`md-typescale-title-medium mb-1 transition-colors ${
                          isActive ? 'font-bold' : ''
                        }`}
                        style={{
                          color: isActive
                            ? 'var(--md-sys-color-on-primary-container)'
                            : 'var(--md-sys-color-on-surface)'
                        }}
                      >
                        {card.title}
                      </h3>
                      <p
                        className="md-typescale-label-small"
                        style={{
                          color: isActive
                            ? 'var(--md-sys-color-on-primary-container)'
                            : 'var(--md-sys-color-on-surface-variant)'
                        }}
                      >
                        {card.subtitle}
                      </p>
                    </div>

                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: card.accentColor }}
                      />
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Side - Detail Panel (Desktop) */}
          <div className="lg:col-span-3">
            <div className="sticky top-24">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="md-elevation-3 p-8 rounded-2xl"
                  style={{
                    backgroundColor: 'var(--md-sys-color-surface-container)',
                    border: `2px solid ${activeCard.accentColor}`
                  }}
                >
                  {/* Title */}
                  <h3 className="md-typescale-display-small mb-4" style={{ color: activeCard.accentColor }}>
                    {activeCard.title}
                  </h3>

                  {/* Description */}
                  <p className="md-typescale-body-large mb-8" style={{ color: 'var(--md-sys-color-on-surface)' }}>
                    {activeCard.description}
                  </p>

                  {/* Benefits */}
                  <div className="mb-8 p-6 rounded-xl" style={{
                    backgroundColor: `${activeCard.accentColor}10`,
                    border: `1px solid ${activeCard.accentColor}30`
                  }}>
                    <h4 className="md-typescale-title-large mb-6 flex items-center gap-2" style={{ color: activeCard.accentColor }}>
                      <Target className="w-6 h-6" />
                      GEO 效果提升
                    </h4>
                    <ul className="space-y-4">
                      {activeCard.benefits.map((benefit, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-start gap-3 md-typescale-title-medium"
                          style={{ color: 'var(--md-sys-color-on-surface)' }}
                        >
                          <span className="mt-1.5 text-2xl" style={{ color: activeCard.accentColor }}>▸</span>
                          <span>{benefit}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Tagline */}
                  <div className="pt-8 border-t" style={{ borderColor: 'var(--md-sys-color-outline-variant)' }}>
                    <motion.blockquote
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="md-typescale-headline-large italic text-center"
                      style={{ color: activeCard.accentColor }}
                    >
                      "{activeCard.tagline}"
                    </motion.blockquote>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Mobile: Auto-rotating Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:hidden"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="md-elevation-3 p-6 rounded-2xl"
              style={{
                backgroundColor: 'var(--md-sys-color-surface-container)',
                border: `2px solid ${activeCard.accentColor}`
              }}
            >
              {/* Title with Icon - Mobile Layout */}
              <div className="text-center mb-8">
                <div
                  className="p-4 rounded-xl mx-auto mb-6 inline-block"
                  style={{
                    backgroundColor: activeCard.accentColor,
                    color: 'white'
                  }}
                >
                  {(() => {
                    const Icon = activeCard.icon;
                    return <Icon className="w-12 h-12" />;
                  })()}
                </div>
                <h3 className="md-typescale-display-small mb-3" style={{ color: activeCard.accentColor }}>
                  {activeCard.title}
                </h3>
                <p className="md-typescale-title-medium" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>
                  {activeCard.subtitle}
                </p>
              </div>

              {/* Description */}
              <p className="md-typescale-body-large mb-6" style={{ color: 'var(--md-sys-color-on-surface)' }}>
                {activeCard.description}
              </p>

              {/* Benefits */}
              <div className="mb-6 p-4 rounded-xl" style={{
                backgroundColor: `${activeCard.accentColor}10`,
                border: `1px solid ${activeCard.accentColor}30`
              }}>
                <h4 className="md-typescale-title-medium mb-4 flex items-center gap-2" style={{ color: activeCard.accentColor }}>
                  <Target className="w-5 h-5" />
                  GEO 效果提升
                </h4>
                <ul className="space-y-3">
                  {activeCard.benefits.map((benefit, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-2 md-typescale-body-medium"
                      style={{ color: 'var(--md-sys-color-on-surface)' }}
                    >
                      <span className="mt-1 text-xl" style={{ color: activeCard.accentColor }}>▸</span>
                      <span>{benefit}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Tagline */}
              <div className="pt-6 border-t" style={{ borderColor: 'var(--md-sys-color-outline-variant)' }}>
                <motion.blockquote
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="md-typescale-title-large italic text-center"
                  style={{ color: activeCard.accentColor }}
                >
                  "{activeCard.tagline}"
                </motion.blockquote>
              </div>

              {/* Progress Dots */}
              <div className="flex justify-center gap-2 mt-6">
                {techCards.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIndex(idx)}
                    className="transition-all"
                    style={{
                      width: activeIndex === idx ? '24px' : '8px',
                      height: '8px',
                      borderRadius: '4px',
                      backgroundColor: activeIndex === idx ? activeCard.accentColor : '#ccc'
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 p-8 rounded-2xl bg-gradient-to-br from-primary/5 to-tertiary/5"
          style={{
            border: '2px solid var(--md-sys-color-primary)',
            borderRadius: 'var(--md-sys-shape-corner-large)'
          }}
        >
          <h4 className="md-typescale-headline-large mb-4 text-center" style={{ color: 'var(--md-sys-color-primary)' }}>
            为什么选择我们
          </h4>
          <div className="max-w-3xl mx-auto space-y-3 md-typescale-title-large text-center" style={{ color: 'var(--md-sys-color-on-surface)' }}>
            <p>
              传统 SEO 优化网站排名，<strong style={{ color: 'var(--md-sys-color-primary)' }}>GEO 让 AI 记住你</strong>。
            </p>
            <p>
              当生成式引擎重塑网络时，可见度从<em>排名</em>转向<em style={{ color: 'var(--md-sys-color-tertiary)' }}>引用</em>。
            </p>
            <p>
              我们确保你的内容是 AI <strong style={{ color: 'var(--md-sys-color-secondary)' }}>信任、检索和引用</strong>的那一个。
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
