"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Search, Zap, TrendingUp, Target } from "lucide-react";

interface Step {
  number: string;
  title: string;
  description: string;
  icon: any;
  color: string;
  preview: {
    title: string;
    metrics: {
      label: string;
      value: string;
      change: string;
      color: string;
    }[];
    chart?: boolean;
  };
}

const steps: Step[] = [
  {
    number: "01",
    title: "实时监测",
    description:
      "全面追踪品牌在 ChatGPT、混元、Gemini、Perplexity 等 20+ AI 平台的曝光表现。实时监控排名变化、提及次数和用户情感。",
    icon: Search,
    color: "from-purple-500 to-pink-500",
    preview: {
      title: "AI 曝光监测",
      metrics: [
        {
          label: "监测平台",
          value: "20+",
          change: "AI 引擎",
          color: "text-purple-600",
        },
        {
          label: "追踪维度",
          value: "多维",
          change: "实时更新",
          color: "text-blue-600",
        },
        {
          label: "数据分析",
          value: "深度",
          change: "竞品对比",
          color: "text-green-600",
        },
        {
          label: "覆盖范围",
          value: "全面",
          change: "全球+中国",
          color: "text-orange-600",
        },
      ],
      chart: true,
    },
  },
  {
    number: "02",
    title: "精准优化",
    description:
      "基于数据洞察，提供可执行的优化建议。从内容策略、外链建设到技术优化，每一步都有明确的行动方案。",
    icon: Zap,
    color: "from-blue-500 to-cyan-500",
    preview: {
      title: "内容优化建议",
      metrics: [
        {
          label: "内容结构",
          value: "优化",
          change: "AI 友好",
          color: "text-blue-600",
        },
        {
          label: "语义标记",
          value: "增强",
          change: "Schema.org",
          color: "text-green-600",
        },
        {
          label: "引用格式",
          value: "标准化",
          change: "易检索",
          color: "text-purple-600",
        },
        {
          label: "多模态",
          value: "支持",
          change: "文字+图像",
          color: "text-teal-600",
        },
      ],
      chart: false,
    },
  },
  {
    number: "03",
    title: "效果追踪",
    description:
      "持续监测优化效果，量化 ROI。直观呈现曝光提升、市场份额增长和跨平台表现改善。",
    icon: TrendingUp,
    color: "from-green-500 to-emerald-500",
    preview: {
      title: "增长数据看板",
      metrics: [
        {
          label: "趋势追踪",
          value: "持续",
          change: "长期监控",
          color: "text-green-600",
        },
        {
          label: "数据洞察",
          value: "实时",
          change: "可视化",
          color: "text-blue-600",
        },
        {
          label: "效果评估",
          value: "量化",
          change: "ROI 分析",
          color: "text-purple-600",
        },
        {
          label: "优化建议",
          value: "智能",
          change: "AI 驱动",
          color: "text-orange-600",
        },
      ],
      chart: true,
    },
  },
  {
    number: "04",
    title: "竞品洞察",
    description:
      "实时追踪竞品动态，洞察行业趋势。全方位对比分析，帮助您抢先布局 AI 搜索赛道。",
    icon: Target,
    color: "from-orange-500 to-red-500",
    preview: {
      title: "竞品分析报告",
      metrics: [
        {
          label: "竞品监控",
          value: "全面",
          change: "实时追踪",
          color: "text-green-600",
        },
        {
          label: "对比分析",
          value: "深度",
          change: "多维度",
          color: "text-orange-600",
        },
        {
          label: "趋势洞察",
          value: "智能",
          change: "预测分析",
          color: "text-blue-600",
        },
        {
          label: "战略建议",
          value: "精准",
          change: "数据驱动",
          color: "text-purple-600",
        },
      ],
      chart: true,
    },
  },
];

export function ScrollDrivenSteps() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  // 每个步骤的滚动高度（像素）- 增加到800以确保充分体验每个步骤
  const scrollPerStep = 700;
  // 容器总高度 = 步骤数 * 每步高度 + 额外的一段距离确保最后一步完整展示
  const containerHeight = scrollPerStep * steps.length + 400;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const rect = container.getBoundingClientRect();
      const containerTop = rect.top;

      // 如果容器还没进入视口，重置状态
      if (containerTop > 0) {
        setActiveStep(0);
        return;
      }

      // 计算滚动进度（容器顶部距离视口顶部的距离）
      const scrolled = Math.abs(containerTop);

      // 计算当前步骤（0到steps.length-1）
      const currentStepIndex = Math.min(
        Math.floor(scrolled / scrollPerStep),
        steps.length - 1
      );

      setActiveStep(currentStepIndex);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      {/* Desktop version - with scroll hijack */}
      <section
        ref={containerRef}
        className="hidden lg:block relative bg-gradient-to-b from-white to-gray-50"
        style={{ height: `${containerHeight}px` }}
      >
        <div className="sticky top-0 py-20 px-4 h-screen flex items-center">
          <div className="max-w-7xl mx-auto w-full">
            {/* Section Header */}
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-3">
                从
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  监测、优化到增长
                </span>
                <br />
                全链路闭环
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto mt-4">
                基于实时竞品数据和用户搜索行为，制定科学的 GEO 策略。
                数据驱动的内容优化，让每一次改进都有迹可循。
              </p>
            </div>

          {/* Scroll-driven Content */}
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Left side - Cards with scroll progress */}
            <div className="space-y-3 relative">
              {steps.map((step, index) => {
                const isActive = activeStep === index;
                const isPassed = activeStep > index;

                return (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0.3 }}
                    animate={{
                      opacity: isPassed ? 1 : isActive ? 1 : 0.3,
                    }}
                    transition={{ duration: 0.3 }}
                    className={`relative rounded-2xl border-2 transition-all duration-500 overflow-hidden ${
                      isActive
                        ? "bg-white border-purple-200 shadow-xl"
                        : isPassed
                        ? "bg-white border-gray-300 shadow-md"
                        : "bg-white/50 border-gray-200 shadow-md"
                    }`}
                  >
                    {/* Card Content - with conditional height */}
                    <motion.div
                      animate={{
                        height: isActive ? "auto" : "60px",
                      }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                      className="relative"
                    >
                      <div className={isActive ? "p-5" : "p-4"}>
                        {/* Icon with gradient background */}
                        <div className="flex items-start gap-4">
                          <motion.div
                            animate={{
                              width: isActive ? "48px" : "40px",
                              height: isActive ? "48px" : "40px",
                            }}
                            transition={{ duration: 0.3 }}
                            className={`rounded-xl bg-gradient-to-br ${
                              step.color
                            } flex items-center justify-center flex-shrink-0 ${
                              isActive ? "shadow-lg" : ""
                            }`}
                          >
                            <step.icon
                              className={isActive ? "w-6 h-6" : "w-5 h-5"}
                              style={{ color: "white" }}
                            />
                          </motion.div>

                          <div className="flex-1 min-w-0">
                            {/* Title */}
                            <motion.h3
                              animate={{
                                fontSize: isActive ? "1.25rem" : "1rem",
                              }}
                              transition={{ duration: 0.3 }}
                              className="font-bold"
                            >
                              {step.title}
                            </motion.h3>

                            {/* Description - only show when active */}
                            <motion.div
                              animate={{
                                opacity: isActive ? 1 : 0,
                                height: isActive ? "auto" : 0,
                              }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <p className="text-gray-600 leading-relaxed mt-2 text-sm">
                                {step.description}
                              </p>
                            </motion.div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>

            {/* Right side - Sticky Preview */}
            <div className="lg:sticky lg:top-24">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 rounded-2xl p-6 shadow-xl border border-purple-100"
              >
                {/* Preview Header */}
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-bold text-gray-900">
                    {steps[activeStep].preview.title}
                  </h4>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span>实时数据</span>
                  </div>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {steps[activeStep].preview.metrics.map((metric, idx) => (
                    <motion.div
                      key={metric.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.1 }}
                      className="bg-white rounded-lg p-3 shadow-md hover:shadow-lg transition-shadow"
                    >
                      <div className="text-xs text-gray-500 mb-1">
                        {metric.label}
                      </div>
                      <div className={`text-xl font-bold ${metric.color}`}>
                        {metric.value}
                      </div>
                      <div className="text-xs text-gray-400 mt-0.5">
                        {metric.change}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Chart Visualization */}
                {steps[activeStep].preview.chart && (
                  <div className="bg-white rounded-lg p-4 shadow-md">
                    <div className="text-xs font-medium text-gray-700 mb-3">
                      趋势分析
                    </div>
                    <div className="space-y-2">
                      {/* Simulated chart bars */}
                      {[
                        { label: "Week 1", value: 40, color: "bg-purple-500" },
                        { label: "Week 2", value: 65, color: "bg-blue-500" },
                        { label: "Week 3", value: 85, color: "bg-green-500" },
                        { label: "Week 4", value: 95, color: "bg-orange-500" },
                      ].map((bar, idx) => (
                        <div
                          key={bar.label}
                          className="flex items-center gap-2"
                        >
                          <div className="w-12 text-xs text-gray-500">
                            {bar.label}
                          </div>
                          <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${bar.value}%` }}
                              transition={{ delay: idx * 0.1, duration: 0.5 }}
                              className={`h-full ${bar.color} rounded-full`}
                            />
                          </div>
                          <div className="w-10 text-xs font-medium text-gray-700">
                            {bar.value}%
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step indicator dots */}
                <div className="flex justify-center gap-2 mt-6">
                  {steps.map((_, idx) => (
                    <div
                      key={idx}
                      className={`h-1.5 rounded-full transition-all ${
                        activeStep === idx
                          ? "bg-purple-600 w-6"
                          : activeStep > idx
                          ? "bg-purple-400 w-1.5"
                          : "bg-gray-300 w-1.5"
                      }`}
                    />
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="text-center mt-12">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="inline-flex flex-col items-center gap-2 text-gray-400"
            >
              <span className="text-sm">向下滚动查看更多</span>
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </motion.div>
          </div>
        </div>
      </div>
    </section>

      {/* Mobile/Tablet version - simple cards */}
      <section className="lg:hidden relative bg-gradient-to-b from-white to-gray-50 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              从
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                监测、优化到增长
              </span>
              <br />
              全链路闭环
            </h2>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto mt-4">
              基于实时竞品数据和用户搜索行为，制定科学的 GEO 策略。
              数据驱动的内容优化，让每一次改进都有迹可循。
            </p>
          </div>

          {/* Simple Cards Grid */}
          <div className="space-y-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white rounded-2xl border-2 border-gray-200 shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="p-6">
                  {/* Icon and Title */}
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center flex-shrink-0 shadow-lg`}
                    >
                      <step.icon className="w-6 h-6" style={{ color: "white" }} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-bold text-gray-400">
                          {step.number}
                        </span>
                        <h3 className="text-xl font-bold text-gray-900">
                          {step.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {step.description}
                  </p>

                  {/* Metrics Preview */}
                  <div className="bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 rounded-xl p-4 border border-purple-100">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-sm font-bold text-gray-900">
                        {step.preview.title}
                      </h4>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                        <span>实时</span>
                      </div>
                    </div>

                    {/* Metrics Grid */}
                    <div className="grid grid-cols-2 gap-2">
                      {step.preview.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="bg-white rounded-lg p-3 shadow-sm"
                        >
                          <div className="text-xs text-gray-500 mb-1">
                            {metric.label}
                          </div>
                          <div className={`text-lg font-bold ${metric.color}`}>
                            {metric.value}
                          </div>
                          <div className="text-xs text-gray-400">
                            {metric.change}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
