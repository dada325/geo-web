"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Search, Zap, TrendingUp } from "lucide-react";

interface ThreeStepProcessProps {
  onOpenModal?: () => void;
}

export function ThreeStepProcess({ onOpenModal }: ThreeStepProcessProps) {
  const steps = [
    {
      number: "01",
      title: "实时监测",
      description: "全面追踪品牌在 ChatGPT、混元、Gemini、Perplexity 等 20+ AI 平台的曝光表现。实时监控排名变化、提及次数和用户情感。",
      icon: Search,
      color: "from-purple-500 to-pink-500",
    },
    {
      number: "02",
      title: "精准优化",
      description: "基于数据洞察，提供可执行的优化建议。从内容策略、外链建设到技术优化，每一步都有明确的行动方案。",
      icon: Zap,
      color: "from-blue-500 to-cyan-500",
    },
    {
      number: "03",
      title: "效果追踪",
      description: "持续监测优化效果，量化 ROI。直观呈现曝光提升、市场份额增长和跨平台表现改善。",
      icon: TrendingUp,
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            从
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              监测、优化到增长
            </span>
            <br />
            全链路闭环
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto mt-6">
            基于实时竞品数据和用户搜索行为，制定科学的 GEO 策略。
            数据驱动的内容优化，让每一次改进都有迹可循。
          </p>
        </motion.div>

        {/* Three Steps Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <Card className="p-8 h-full hover:shadow-xl transition-shadow border-2 border-gray-100">
                {/* Icon with gradient background */}
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6`}
                >
                  <step.icon className="w-8 h-8 text-white" />
                </div>

                {/* Step number */}
                <div className="text-sm font-semibold text-gray-400 mb-2">{step.number}</div>

                {/* Title */}
                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button
            onClick={onOpenModal}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-4 rounded-full text-lg shadow-lg hover:shadow-xl transition-all"
          >
            生成 AI 可见性报告 →
          </button>
        </motion.div>
      </div>
    </section>
  );
}
