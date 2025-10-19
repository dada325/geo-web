"use client";

import { motion } from "framer-motion";

export function PlatformShowcase() {
  const globalPlatforms = [
    { name: "ChatGPT", logo: "/logos/chatgpt.svg" },
    { name: "Gemini", logo: "/logos/gemini.png" },
    { name: "Perplexity", logo: "/logos/perplexity.png" },
    { name: "Claude", logo: "/logos/claude.png" },
    { name: "Copilot", logo: "/logos/copilot.png" },
    { name: "Meta AI", logo: "/logos/meta-ai.png" },
  ];

  const chinaPlatforms = [
    { name: "腾讯混元", logo: "/logos/hunyuan.png" },
    { name: "DeepSeek", logo: "/logos/deepseek.png" },
    { name: "豆包", logo: "/logos/doubao.png" },
    { name: "文心一言", logo: "/logos/wenxin.png" },
    { name: "通义千问", logo: "/logos/qwen.png" },
    { name: "Kimi", logo: "/logos/kimi.png" },
  ];


  return (
    <section className="py-20 px-4" style={{ backgroundColor: 'var(--md-sys-color-surface)' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="md-typescale-headline-large mb-3" style={{ color: 'var(--md-sys-color-on-surface)' }}>覆盖全球与中国主流 AI 平台</h2>
          <p className="md-typescale-body-large mb-12" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>12+ AI 搜索引擎，全渠道追踪品牌曝光</p>

          {/* Global AI Platforms */}
          <div className="mb-10">
            <h3 className="md-typescale-label-medium uppercase mb-6" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>全球 AI 平台</h3>
            <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
              {globalPlatforms.map((platform, index) => (
                <motion.div
                  key={platform.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex flex-col items-center gap-2 group cursor-pointer"
                >
                  <div className="w-16 h-16 md-elevation-1 hover:md-elevation-3 transition-all flex items-center justify-center p-3 group-hover:scale-110 transform duration-300" style={{
                    backgroundColor: 'var(--md-sys-color-surface-container-high)',
                    borderRadius: 'var(--md-sys-shape-corner-large)'
                  }}>
                    <img
                      src={platform.logo}
                      alt={platform.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="md-typescale-label-medium" style={{ color: 'var(--md-sys-color-on-surface)' }}>{platform.name}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* China AI Platforms */}
          <div className="mb-10">
            <h3 className="md-typescale-label-medium uppercase mb-6" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>中国 AI 大模型</h3>
            <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
              {chinaPlatforms.map((platform, index) => (
                <motion.div
                  key={platform.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex flex-col items-center gap-2 group cursor-pointer"
                >
                  <div className="w-16 h-16 md-elevation-1 hover:md-elevation-3 transition-all flex items-center justify-center p-3 group-hover:scale-110 transform duration-300" style={{
                    backgroundColor: 'var(--md-sys-color-surface-container-high)',
                    borderRadius: 'var(--md-sys-shape-corner-large)',
                    border: '1px solid var(--md-sys-color-outline-variant)'
                  }}>
                    <img
                      src={platform.logo}
                      alt={platform.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="md-typescale-label-medium" style={{ color: 'var(--md-sys-color-on-surface)' }}>{platform.name}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Platform Coverage Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-12 pt-8"
            style={{ borderTop: '1px solid var(--md-sys-color-outline-variant)' }}
          >
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              <div>
                <div className="md-typescale-display-small" style={{ color: 'var(--md-sys-color-primary)' }}>12+</div>
                <div className="md-typescale-body-medium mt-1" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>AI 平台覆盖</div>
              </div>
              <div>
                <div className="md-typescale-display-small" style={{ color: 'var(--md-sys-color-tertiary)' }}>实时</div>
                <div className="md-typescale-body-medium mt-1" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>监控更新</div>
              </div>
              <div>
                <div className="md-typescale-display-small" style={{ color: 'var(--md-sys-color-secondary)' }}>全方位</div>
                <div className="md-typescale-body-medium mt-1" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>品牌追踪</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
