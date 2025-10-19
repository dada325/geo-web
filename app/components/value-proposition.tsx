"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Zap,
  Network,
  TrendingUp,
  Shield,
  Database,
  Lightbulb,
} from "lucide-react";

export function ValueProposition() {
  const valueCards = [
    {
      icon: Lightbulb,
      title: "品牌知识入口",
      description:
        "成为 AI 信任知识层建设入口，让品牌知识被 AI 系统理解、引用和信任",
      highlight: "AI 可理解的品牌知识结构化",
      color: "from-yellow-400 to-orange-500",
    },
    {
      icon: Network,
      title: "知识翻译层",
      description:
        "将 中小企业 品牌内容翻译成 AI 可用格式，实现从品牌知识到 AI 知识的无缝转换",
      highlight: "中间件角色 × 商业化通道",
      color: "from-blue-400 to-cyan-500",
    },
    {
      icon: Database,
      title: "知识上链机构",
      description:
        "帮助每个中小企业的品牌、产品与知识成为 AI 世界的知识节点，而非互联网尘埃",
      highlight: "从流量型到知识型的升级",
      color: "from-purple-400 to-pink-500",
    },
    {
      icon: TrendingUp,
      title: "AI 可见度循环",
      description:
        "建立追踪机制，监测品牌在 AI 系统中的引用，形成持续优化的反馈闭环",
      highlight: "数据驱动的知识迭代",
      color: "from-green-400 to-emerald-500",
    },
  ];

  const ecoSystemItems = [
    {
      layer: "AI 系统层",
      actor: "ChatGPT / Claude / 通义",
      role: "知识消费",
      value: "信息消费层",
    },
    {
      layer: "知识基础层",
      actor: "GEOFI",
      role: "存储结构化人类知识",
      value: "知识基础设施",
    },
    {
      layer: "品牌入口层",
      actor: "使用我们GEO.ai ",
      role: "上传管道",
      value: "数据供给 + 商业化",
      highlight: true,
    },
    {
      layer: "内容原料层",
      actor: "你的品牌",
      role: "提供品牌故事、FAQ、案例",
      value: "内容原始数据",
    },
  ];

  return (
    <section
      className="py-24 px-4"
      style={{
        backgroundColor: "var(--md-sys-color-surface-container-lowest)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div
            className="inline-block mb-4 px-4 py-2 rounded-full"
            style={{
              backgroundColor: "var(--md-sys-color-primary-container)",
              color: "var(--md-sys-color-on-primary-container)",
            }}
          >
            <span className="md-typescale-label-medium">🚀 战略升级</span>
          </div>

          <h2
            className="md-typescale-display-medium mb-6"
            style={{ color: "var(--md-sys-color-on-surface)" }}
          >
            我们在 GEOFI 的创新定位
          </h2>

          <p
            className="md-typescale-body-large max-w-3xl mx-auto mb-2"
            style={{ color: "var(--md-sys-color-on-surface-variant)" }}
          >
            <span
              style={{ color: "var(--md-sys-color-primary)", fontWeight: 500 }}
            >
              我们的产品 = 品牌知识入口层
            </span>
          </p>
          <p
            className="md-typescale-body-medium"
            style={{ color: "var(--md-sys-color-on-surface-variant)" }}
          >
            成为 你的品牌 进入 AI 知识层的通道，而不仅仅是 SEO 工具
          </p>
        </motion.div>

        {/* Core Value Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {valueCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="group relative overflow-hidden rounded-2xl md-elevation-2 hover:md-elevation-4 transition-all p-6 h-full"
                style={{
                  backgroundColor: "var(--md-sys-color-surface-container-high)",
                  borderRadius: "var(--md-sys-shape-corner-extra-large)",
                  border: "1px solid var(--md-sys-color-outline-variant)",
                }}
              >
                {/* Gradient Background */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity bg-gradient-to-br ${card.color}`}
                ></div>

                <div className="relative z-10 flex flex-col h-full">
                  {/* Icon */}
                  <div
                    className="mb-4 inline-flex w-12 h-12 items-center justify-center rounded-xl"
                    style={{
                      background: `linear-gradient(135deg, var(--md-sys-color-primary), var(--md-sys-color-tertiary))`,
                      opacity: 0.8,
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color: "white" }} />
                  </div>

                  {/* Title */}
                  <h3
                    className="md-typescale-title-medium mb-3 flex-grow"
                    style={{ color: "var(--md-sys-color-on-surface)" }}
                  >
                    {card.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="md-typescale-body-small mb-4"
                    style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                  >
                    {card.description}
                  </p>

                  {/* Highlight */}
                  <div
                    className="inline-block px-3 py-1 rounded-lg text-xs"
                    style={{
                      backgroundColor: "var(--md-sys-color-surface-container)",
                      color: "var(--md-sys-color-primary)",
                      fontWeight: 500,
                    }}
                  >
                    {card.highlight}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Ecosystem Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16"
        >
          <h3
            className="md-typescale-headline-small mb-6"
            style={{ color: "var(--md-sys-color-on-surface)" }}
          >
            🧩 我们在GEOFI的角色：GEO 与 GEOFI 的协同关系
          </h3>

          <div
            className="overflow-x-auto rounded-2xl md-elevation-2"
            style={{
              border: "1px solid var(--md-sys-color-outline-variant)",
            }}
          >
            <table
              className="w-full"
              style={{
                borderCollapse: "collapse",
                backgroundColor: "var(--md-sys-color-surface-container-high)",
              }}
            >
              <thead>
                <tr
                  style={{
                    borderBottom:
                      "2px solid var(--md-sys-color-outline-variant)",
                  }}
                >
                  <th
                    className="px-6 py-4 text-left md-typescale-body-medium"
                    style={{ color: "var(--md-sys-color-on-surface)" }}
                  >
                    生态层级
                  </th>
                  <th
                    className="px-6 py-4 text-left md-typescale-body-medium"
                    style={{ color: "var(--md-sys-color-on-surface)" }}
                  >
                    角色
                  </th>
                  <th
                    className="px-6 py-4 text-left md-typescale-body-medium"
                    style={{ color: "var(--md-sys-color-on-surface)" }}
                  >
                    职责
                  </th>
                  <th
                    className="px-6 py-4 text-left md-typescale-body-medium"
                    style={{ color: "var(--md-sys-color-on-surface)" }}
                  >
                    价值
                  </th>
                </tr>
              </thead>
              <tbody>
                {ecoSystemItems.map((item, index) => (
                  <tr
                    key={index}
                    style={{
                      backgroundColor: item.highlight
                        ? "var(--md-sys-color-surface-container-lowest)"
                        : "transparent",
                      borderBottom:
                        "1px solid var(--md-sys-color-outline-variant)",
                      opacity: item.highlight ? 1 : 0.8,
                    }}
                  >
                    <td
                      className="px-6 py-4 md-typescale-body-medium font-medium"
                      style={{ color: "var(--md-sys-color-on-surface)" }}
                    >
                      {item.layer}
                      {item.highlight && (
                        <span
                          className="ml-2 inline-block px-2 py-1 rounded text-xs font-bold"
                          style={{
                            backgroundColor: "var(--md-sys-color-primary)",
                            color: "var(--md-sys-color-on-primary)",
                          }}
                        >
                          品牌价值
                        </span>
                      )}
                    </td>
                    <td
                      className="px-6 py-4 md-typescale-body-small"
                      style={{
                        color: "var(--md-sys-color-on-surface-variant)",
                      }}
                    >
                      {item.actor}
                    </td>
                    <td
                      className="px-6 py-4 md-typescale-body-small"
                      style={{
                        color: "var(--md-sys-color-on-surface-variant)",
                      }}
                    >
                      {item.role}
                    </td>
                    <td
                      className="px-6 py-4 md-typescale-body-small font-medium"
                      style={{
                        color: item.highlight
                          ? "var(--md-sys-color-primary)"
                          : "var(--md-sys-color-on-surface-variant)",
                      }}
                    >
                      {item.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* One Liner Vision */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="rounded-2xl md-elevation-2 p-8 text-center"
          style={{
            background:
              "linear-gradient(135deg, var(--md-sys-color-primary-container), var(--md-sys-color-secondary-container))",
            border: "1px solid var(--md-sys-color-outline-variant)",
          }}
        >
          <p
            className="md-typescale-headline-small mb-4"
            style={{ color: "var(--md-sys-color-on-surface)" }}
          >
            🌍 我们的愿景
          </p>
          <h3
            className="md-typescale-display-small"
            style={{ color: "var(--md-sys-color-primary)" }}
          >
            新的GEOFI 创建知识宇宙；我们帮你打造品牌入口
          </h3>
          <p
            className="md-typescale-body-large mt-6 max-w-3xl mx-auto"
            style={{ color: "var(--md-sys-color-on-surface-variant)" }}
          >
            让中小企业的知识、品牌、产品不再是互联网的尘埃，而是 AI
            世界的知识节点
          </p>
        </motion.div>
      </div>
    </section>
  );
}
