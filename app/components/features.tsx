"use client";

import { motion } from "framer-motion";
import { AnalyticsDashboardDemo } from "./analytics-dashboard-demo";

export function Features() {
  return (
    <section className="py-20 px-4" style={{ backgroundColor: 'var(--md-sys-color-surface-container-lowest)' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="md-typescale-display-medium mb-6" style={{ color: 'var(--md-sys-color-on-surface)' }}>
            市场上最深入的
            <span style={{ color: 'var(--md-sys-color-tertiary)' }}> AI 搜索分析</span>
          </h2>
          <p className="md-typescale-body-large max-w-4xl mx-auto" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>
            突破表层数据局限，按平台、情感、话题或具体提示词精准筛选。深入每个数据节点，
            精确洞悉 AI 为何推荐竞品而非你。
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 md-elevation-3 overflow-hidden relative"
          style={{
            borderRadius: 'var(--md-sys-shape-corner-extra-large)',
            border: '1px solid var(--md-sys-color-outline-variant)'
          }}
        >
          <AnalyticsDashboardDemo />
        </motion.div>
      </div>
    </section>
  );
}
